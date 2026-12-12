import { describe, expect, it } from "vitest";
import { minPrice, searchProviders } from "@/lib/petcare/explore";
import { SEED } from "@/lib/petcare/seed";

const ids = (f: Parameters<typeof searchProviders>[1]) => searchProviders(SEED, f).map((p) => p.id);

describe("searchProviders", () => {
  it("only lists providers with published services", () => {
    expect(ids({})).toHaveLength(SEED.providers.length);
    const hidden = {
      ...SEED,
      services: SEED.services.map((s) => (s.providerId === "p1" ? { ...s, published: false } : s)),
    };
    expect(searchProviders(hidden, {}).map((p) => p.id)).not.toContain("p1");
  });

  it("filters by category and city", () => {
    expect(ids({ categoria: "paseo" })).toEqual(["p5", "p6"]);
    expect(ids({ categoria: "veterinaria", ubicacion: "Medellín" })).toEqual(["p2"]);
  });

  it("searches text ignoring accents and case", () => {
    expect(ids({ q: "FELINA" })).toContain("p2");
    expect(ids({ q: "vacunacion" })).toEqual(expect.arrayContaining(["p1", "p2"]));
  });

  it("filters by minimum rating, excluding providers without reviews", () => {
    const result = ids({ minRating: 4 });
    expect(result).toContain("p1"); // 4,5
    expect(result).not.toContain("p5"); // 3,0
    expect(result).not.toContain("p8"); // sin reseñas
  });

  it("sorts by rating, best first and unrated last", () => {
    const result = ids({ orden: "calificacion" });
    expect(result.slice(0, 3)).toEqual(expect.arrayContaining(["p2", "p6", "p7"])); // todos 5,0
    expect(result.at(-1)).toBe("p8");
  });

  it("sorts by price in both directions", () => {
    const asc = searchProviders(SEED, { orden: "precio-asc" });
    const prices = asc.map((p) => minPrice(SEED.services.filter((s) => s.providerId === p.id)));
    const known = prices.filter((x): x is number => x != null);
    expect(known).toEqual([...known].sort((a, b) => a - b));

    const desc = ids({ orden: "precio-desc" });
    expect(minPrice(SEED.services.filter((s) => s.providerId === desc[0]))).toBe(
      Math.max(...known),
    );
  });
});
