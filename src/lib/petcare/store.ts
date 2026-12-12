import { useSyncExternalStore } from "react";
import { SEED, SEED_VERSION } from "./seed";
import { DEFAULT_AVAILABILITY } from "./availability";
import type {
  CategoryId,
  PetCareState,
  Pet,
  Provider,
  RequestStatus,
  Review,
  Role,
  Service,
  ServiceRequest,
  UsabilityEntry,
  User,
} from "./types";

/**
 * Prototype store: data lives in the browser (localStorage) so the full
 * owner ↔ provider flow can be tested without a backend.
 */

const STORAGE_KEY = "petcare-prototipo";

let state: PetCareState = SEED;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const migrated = migrateState(JSON.parse(raw) as PetCareState);
      if (migrated) state = migrated;
    }
  } catch {
    state = SEED;
  }
}

/**
 * Brings data saved by an older version up to SEED_VERSION so users keep
 * their requests. Returns null when the saved data can't be migrated.
 */
export function migrateState(saved: PetCareState): PetCareState | null {
  if (saved.version === SEED_VERSION) return saved;
  // v1 → v2: se agregan las reseñas.
  if (saved.version === 1) {
    return migrateState({ ...saved, version: 2, reviews: SEED.reviews });
  }
  // v2 → v3: proveedores antiguos reciben disponibilidad 24/7 por defecto.
  if (saved.version === 2) {
    return {
      ...saved,
      version: SEED_VERSION,
      providers: saved.providers.map((provider) => ({
        ...provider,
        availability: provider.availability ?? DEFAULT_AVAILABILITY,
      })),
    };
  }
  return null;
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* almacenamiento no disponible */
  }
}

function setState(updater: (s: PetCareState) => PetCareState) {
  load();
  state = updater(state);
  persist();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return SEED;
}

export function usePetCare(): PetCareState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const noopSubscribe = () => () => {};
/** true once the browser has hydrated and local data is available */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useSession(): User | null {
  const s = usePetCare();
  return s.users.find((u) => u.id === s.sessionUserId) ?? null;
}

const uid = (prefix: string) =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// ---------- Auth ----------

export function login(
  email: string,
  password: string,
): { ok: true; user: User } | { ok: false; field: "email" | "password"; error: string } {
  load();
  const user = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user)
    return { ok: false, field: "email", error: "No encontramos una cuenta con este correo." };
  if (user.password !== password)
    return { ok: false, field: "password", error: "La contraseña no es correcta." };
  setState((s) => ({ ...s, sessionUserId: user.id }));
  return { ok: true, user };
}

export function loginAs(role: Role): User {
  load();
  const user =
    state.users.find(
      (u) => u.role === role && (role === "propietario" ? u.id === "u1" : u.id === "u2"),
    ) ?? state.users.find((u) => u.role === role)!;
  setState((s) => ({ ...s, sessionUserId: user.id }));
  return user;
}

export function logout() {
  setState((s) => ({ ...s, sessionUserId: null }));
}

export interface RegisterInput {
  role: Role;
  name: string;
  email: string;
  password: string;
  business?:
    | { name: string; category: CategoryId; city: string; neighborhood: string; phone: string }
    | undefined;
}

export function emailExists(email: string) {
  load();
  return state.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

export function register(input: RegisterInput): User {
  const userId = uid("u");
  let providerId: string | undefined;
  let provider: Provider | undefined;
  if (input.role === "proveedor" && input.business) {
    providerId = uid("p");
    provider = {
      id: providerId,
      name: input.business.name,
      category: input.business.category,
      tagline: "",
      description: "",
      city: input.business.city,
      neighborhood: input.business.neighborhood,
      address: "",
      phone: input.business.phone,
      email: input.email,
      schedule: "",
      availability: DEFAULT_AVAILABILITY,
      image: input.business.category,
    };
  }
  const user: User = {
    id: userId,
    role: input.role,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    phone: input.business?.phone,
    city: input.business?.city,
    providerId,
    pets: [],
  };
  setState((s) => ({
    ...s,
    users: [...s.users, user],
    providers: provider ? [...s.providers, provider] : s.providers,
    sessionUserId: userId,
  }));
  return user;
}

export function updateUser(id: string, patch: Partial<Pick<User, "name" | "phone" | "city">>) {
  setState((s) => ({ ...s, users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
}

export function addPet(userId: string, pet: Omit<Pet, "id">) {
  setState((s) => ({
    ...s,
    users: s.users.map((u) =>
      u.id === userId ? { ...u, pets: [...u.pets, { ...pet, id: uid("pet") }] } : u,
    ),
  }));
}

export function updatePet(userId: string, petId: string, patch: Omit<Pet, "id">) {
  setState((s) => ({
    ...s,
    users: s.users.map((u) =>
      u.id === userId
        ? { ...u, pets: u.pets.map((p) => (p.id === petId ? { ...patch, id: petId } : p)) }
        : u,
    ),
  }));
}

export function removePet(userId: string, petId: string) {
  setState((s) => ({
    ...s,
    users: s.users.map((u) =>
      u.id === userId ? { ...u, pets: u.pets.filter((p) => p.id !== petId) } : u,
    ),
  }));
}

// ---------- Requests ----------

export function createRequest(
  input: Omit<ServiceRequest, "id" | "status" | "createdAt" | "history">,
): ServiceRequest {
  const now = new Date().toISOString();
  const request: ServiceRequest = {
    ...input,
    id: uid("r"),
    status: "pendiente",
    createdAt: now,
    history: [{ status: "pendiente", at: now }],
  };
  setState((s) => ({ ...s, requests: [request, ...s.requests] }));
  return request;
}

/** Allowed transitions: pendiente → aceptada|rechazada, aceptada → finalizada */
export function canTransition(from: RequestStatus, to: RequestStatus): boolean {
  if (from === "pendiente") return to === "aceptada" || to === "rechazada";
  if (from === "aceptada") return to === "finalizada";
  return false;
}

export function updateRequestStatus(id: string, status: RequestStatus, note?: string) {
  setState((s) => ({
    ...s,
    requests: s.requests.map((r) =>
      r.id === id && canTransition(r.status, status)
        ? {
            ...r,
            status,
            history: [
              ...r.history,
              { status, at: new Date().toISOString(), note: note?.trim() || undefined },
            ],
          }
        : r,
    ),
  }));
}

// ---------- Reviews ----------

/** An owner can rate a request only once, only their own, and only after it is finished. */
export function canReview(request: ServiceRequest, userId: string, reviews: Review[]): boolean {
  return (
    request.status === "finalizada" &&
    request.ownerId === userId &&
    !reviews.some((r) => r.requestId === request.id)
  );
}

export interface ReviewInput {
  requestId: string;
  ownerId: string;
  rating: number;
  comment: string;
}

export function addReview(
  input: ReviewInput,
): { ok: true; review: Review } | { ok: false; error: string } {
  load();
  const request = state.requests.find((r) => r.id === input.requestId);
  if (!request) return { ok: false, error: "No encontramos la solicitud." };
  if (!canReview(request, input.ownerId, state.reviews)) {
    return { ok: false, error: "Solo puedes calificar una vez tus solicitudes finalizadas." };
  }
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    return { ok: false, error: "Elige una calificación de 1 a 5 estrellas." };
  }
  const owner = state.users.find((u) => u.id === input.ownerId);
  const review: Review = {
    id: uid("rv"),
    requestId: request.id,
    providerId: request.providerId,
    ownerId: input.ownerId,
    ownerName: owner?.name ?? request.ownerName,
    rating: input.rating,
    comment: input.comment.trim(),
    createdAt: new Date().toISOString(),
  };
  setState((s) => ({ ...s, reviews: [review, ...s.reviews] }));
  return { ok: true, review };
}

// ---------- Services & provider ----------

export function upsertService(service: Omit<Service, "id"> & { id?: string }): Service {
  const saved: Service = { ...service, id: service.id ?? uid("s") };
  setState((s) => ({
    ...s,
    services: service.id
      ? s.services.map((x) => (x.id === service.id ? saved : x))
      : [...s.services, saved],
  }));
  return saved;
}

export function setServicePublished(id: string, published: boolean) {
  setState((s) => ({
    ...s,
    services: s.services.map((x) => (x.id === id ? { ...x, published } : x)),
  }));
}

export function deleteService(id: string) {
  setState((s) => ({ ...s, services: s.services.filter((x) => x.id !== id) }));
}

export function updateProvider(id: string, patch: Partial<Omit<Provider, "id">>) {
  setState((s) => ({
    ...s,
    providers: s.providers.map((p) => (p.id === id ? { ...p, ...patch } : p)),
  }));
}

// ---------- Usability ----------

export function saveUsability(entry: UsabilityEntry) {
  setState((s) => ({
    ...s,
    usability: s.usability.some((u) => u.taskId === entry.taskId)
      ? s.usability.map((u) => (u.taskId === entry.taskId ? entry : u))
      : [...s.usability, entry],
  }));
}

export function resetDemo() {
  const keepUsability = state.usability;
  setState(() => ({ ...SEED, usability: keepUsability }));
}

// ---------- Selectors ----------

export function countByStatus(requests: ServiceRequest[]) {
  return {
    total: requests.length,
    pendiente: requests.filter((r) => r.status === "pendiente").length,
    aceptada: requests.filter((r) => r.status === "aceptada").length,
    rechazada: requests.filter((r) => r.status === "rechazada").length,
    finalizada: requests.filter((r) => r.status === "finalizada").length,
  };
}

export interface RatingSummary {
  /** Promedio redondeado a un decimal; null si no hay reseñas */
  average: number | null;
  count: number;
}

export function providerRating(reviews: Review[], providerId: string): RatingSummary {
  const mine = reviews.filter((r) => r.providerId === providerId);
  if (mine.length === 0) return { average: null, count: 0 };
  const avg = mine.reduce((sum, r) => sum + r.rating, 0) / mine.length;
  return { average: Math.round(avg * 10) / 10, count: mine.length };
}
