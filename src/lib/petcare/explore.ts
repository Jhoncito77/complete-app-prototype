import { getCategory } from "./categories";
import { providerRating } from "./store";
import type { CategoryId, PetCareState, Provider, Service } from "./types";

export const SORT_OPTIONS = [
  { id: "relevancia", label: "Relevancia" },
  { id: "calificacion", label: "Mejor calificados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]["id"];
export const SORT_IDS = SORT_OPTIONS.map((o) => o.id) as string[];

export interface ExploreFilters {
  q?: string | undefined;
  categoria?: CategoryId | undefined;
  ubicacion?: string | undefined;
  /** Calificación promedio mínima (ej. 4) */
  minRating?: number | undefined;
  orden?: SortId | undefined;
}

export function normalize(t: string) {
  return t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Lowest published price of a provider; null if every service is "a consultar". */
export function minPrice(services: Service[]): number | null {
  const prices = services
    .filter((s) => s.published && s.price != null)
    .map((s) => s.price as number);
  return prices.length ? Math.min(...prices) : null;
}

/** Providers with at least one published service that match the filters, sorted. */
export function searchProviders(
  state: Pick<PetCareState, "providers" | "services" | "reviews">,
  f: ExploreFilters,
): Provider[] {
  const q = normalize(f.q ?? "");
  const rows = state.providers
    .map((p) => {
      const services = state.services.filter((x) => x.providerId === p.id && x.published);
      return {
        p,
        services,
        rating: providerRating(state.reviews, p.id),
        price: minPrice(services),
      };
    })
    .filter(({ p, services, rating }) => {
      if (services.length === 0) return false;
      if (f.categoria && p.category !== f.categoria) return false;
      if (f.ubicacion && p.city !== f.ubicacion) return false;
      if (f.minRating && (rating.average ?? 0) < f.minRating) return false;
      if (q) {
        const hay = normalize(
          [
            p.name,
            p.tagline,
            p.description,
            p.neighborhood,
            getCategory(p.category).label,
            ...services.map((x) => x.name),
          ].join(" "),
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  // Sin precio o sin reseñas siempre van al final, sin importar la dirección.
  const last = (v: number | null, dir: 1 | -1) => (v == null ? Infinity : v * dir);
  switch (f.orden) {
    case "calificacion":
      rows.sort(
        (a, b) =>
          last(a.rating.average, -1) - last(b.rating.average, -1) ||
          b.rating.count - a.rating.count,
      );
      break;
    case "precio-asc":
      rows.sort((a, b) => last(a.price, 1) - last(b.price, 1));
      break;
    case "precio-desc":
      rows.sort((a, b) => last(a.price, -1) - last(b.price, -1));
      break;
  }
  return rows.map((r) => r.p);
}
