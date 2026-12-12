import { beforeEach, describe, expect, it } from "vitest";
import {
  addPet,
  addReview,
  canReview,
  migrateState,
  providerRating,
  resetDemo,
  updatePet,
  updateRequestStatus,
} from "@/lib/petcare/store";
import { SEED, SEED_VERSION } from "@/lib/petcare/seed";
import type { PetCareState, ServiceRequest } from "@/lib/petcare/types";

// El store es un singleton: leemos su estado a través de localStorage tras cada acción.
const current = (): PetCareState =>
  JSON.parse(window.localStorage.getItem("petcare-prototipo")!) as PetCareState;
const request = (id: string) => SEED.requests.find((r) => r.id === id) as ServiceRequest;

beforeEach(() => {
  window.localStorage.clear();
  resetDemo();
});

describe("canReview", () => {
  it("allows the owner to rate a finished request without a review", () => {
    expect(canReview(request("r9"), "u1", SEED.reviews)).toBe(true);
  });

  it("rejects requests that are not finished", () => {
    expect(canReview(request("r1"), "u1", SEED.reviews)).toBe(false); // pendiente
    expect(canReview(request("r2"), "u1", SEED.reviews)).toBe(false); // aceptada
    expect(canReview(request("r3"), "u1", SEED.reviews)).toBe(false); // rechazada
  });

  it("rejects other users and requests already rated", () => {
    expect(canReview(request("r9"), "u2", SEED.reviews)).toBe(false);
    expect(canReview(request("r10"), "u1", SEED.reviews)).toBe(false); // ya tiene reseña rv8
  });
});

describe("addReview", () => {
  it("saves a valid review and updates the provider average", () => {
    const before = providerRating(SEED.reviews, "p3");
    const res = addReview({ requestId: "r9", ownerId: "u1", rating: 5, comment: "  Excelente  " });
    expect(res.ok).toBe(true);

    const state = current();
    const saved = state.reviews.find((r) => r.requestId === "r9");
    expect(saved).toMatchObject({
      providerId: "p3",
      ownerName: "Ana Gómez",
      rating: 5,
      comment: "Excelente",
    });
    expect(providerRating(state.reviews, "p3").count).toBe(before.count + 1);
  });

  it("does not allow a second review for the same request", () => {
    addReview({ requestId: "r9", ownerId: "u1", rating: 4, comment: "" });
    const again = addReview({ requestId: "r9", ownerId: "u1", rating: 1, comment: "" });
    expect(again.ok).toBe(false);
    expect(current().reviews.filter((r) => r.requestId === "r9")).toHaveLength(1);
  });

  it("rejects ratings outside 1–5 or not integers", () => {
    for (const rating of [0, 6, 3.5]) {
      expect(addReview({ requestId: "r9", ownerId: "u1", rating, comment: "" }).ok).toBe(false);
    }
  });

  it("is enabled once the provider marks the request as finished", () => {
    expect(addReview({ requestId: "r2", ownerId: "u1", rating: 5, comment: "" }).ok).toBe(false);
    updateRequestStatus("r2", "finalizada");
    expect(addReview({ requestId: "r2", ownerId: "u1", rating: 5, comment: "" }).ok).toBe(true);
  });
});

describe("providerRating", () => {
  it("averages to one decimal and counts reviews", () => {
    expect(providerRating(SEED.reviews, "p1")).toEqual({ average: 4.5, count: 2 });
  });

  it("returns null average when there are no reviews", () => {
    expect(providerRating(SEED.reviews, "p8")).toEqual({ average: null, count: 0 });
  });
});

describe("migrateState", () => {
  it("keeps current data untouched", () => {
    expect(migrateState(SEED)).toBe(SEED);
  });

  it("upgrades v1 data, keeping the user's requests and adding reviews", () => {
    const { reviews: _omit, ...rest } = SEED;
    const v1 = { ...rest, version: 1, requests: [request("r1")] } as unknown as PetCareState;
    const migrated = migrateState(v1);
    expect(migrated?.version).toBe(SEED_VERSION);
    expect(migrated?.requests).toEqual([request("r1")]);
    expect(migrated?.reviews).toEqual(SEED.reviews);
  });

  it("discards unknown versions", () => {
    expect(migrateState({ ...SEED, version: 99 })).toBeNull();
  });
});

describe("pets", () => {
  it("edits a pet keeping its id", () => {
    updatePet("u1", "pet1", {
      name: "Luna",
      species: "Perro",
      breed: "Golden",
      age: "5 años",
      notes: "Alérgica al pollo",
    });
    const pet = current()
      .users.find((u) => u.id === "u1")!
      .pets.find((p) => p.id === "pet1");
    expect(pet).toEqual({
      id: "pet1",
      name: "Luna",
      species: "Perro",
      breed: "Golden",
      age: "5 años",
      notes: "Alérgica al pollo",
    });
  });

  it("adds a pet with a generated id", () => {
    addPet("u1", { name: "Coco", species: "Otro", breed: "", age: "" });
    const pets = current().users.find((u) => u.id === "u1")!.pets;
    expect(pets).toHaveLength(3);
    expect(pets[2]!.id).toMatch(/^pet/);
  });
});
