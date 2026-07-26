import type { Category, Product, SkillLevel, PowerType, FulfillmentType } from "./types";

export type SortKey = "populair" | "prijs-op" | "prijs-af" | "nieuwste" | "snelst";

export type Filters = {
  categories: Category[];
  levels: SkillLevel[];
  wingspan: string[]; // "lt800" | "800-1200" | "1200-1600" | "gt1600"
  power: PowerType[];
  fulfillment: FulfillmentType[];
  minPrice?: number;
  maxPrice?: number;
  q?: string;
  sort: SortKey;
};

export const EMPTY_FILTERS: Filters = {
  categories: [], levels: [], wingspan: [], power: [], fulfillment: [], sort: "populair",
};

export const WINGSPAN_OPTIONS = [
  { key: "lt800", label: "< 800 mm", test: (mm: number) => mm < 800 },
  { key: "800-1200", label: "800–1200 mm", test: (mm: number) => mm >= 800 && mm <= 1200 },
  { key: "1200-1600", label: "1200–1600 mm", test: (mm: number) => mm > 1200 && mm <= 1600 },
  { key: "gt1600", label: "> 1600 mm", test: (mm: number) => mm > 1600 },
] as const;

const csv = (v: string | null): string[] => (v ? v.split(",").filter(Boolean) : []);

export function filtersFromParams(sp: URLSearchParams): Filters {
  return {
    categories: csv(sp.get("categorie")) as Category[],
    levels: csv(sp.get("ervaring")) as SkillLevel[],
    wingspan: csv(sp.get("spanwijdte")),
    power: csv(sp.get("aandrijving")) as PowerType[],
    fulfillment: csv(sp.get("levering")) as FulfillmentType[],
    minPrice: sp.get("min") ? Number(sp.get("min")) : undefined,
    maxPrice: sp.get("max") ? Number(sp.get("max")) : undefined,
    q: sp.get("q") || undefined,
    sort: (sp.get("sort") as SortKey) || "populair",
  };
}

export function paramsFromFilters(f: Filters): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.categories.length) sp.set("categorie", f.categories.join(","));
  if (f.levels.length) sp.set("ervaring", f.levels.join(","));
  if (f.wingspan.length) sp.set("spanwijdte", f.wingspan.join(","));
  if (f.power.length) sp.set("aandrijving", f.power.join(","));
  if (f.fulfillment.length) sp.set("levering", f.fulfillment.join(","));
  if (f.minPrice != null) sp.set("min", String(f.minPrice));
  if (f.maxPrice != null) sp.set("max", String(f.maxPrice));
  if (f.q) sp.set("q", f.q);
  if (f.sort && f.sort !== "populair") sp.set("sort", f.sort);
  return sp;
}

export function applyFilters(products: Product[], f: Filters): Product[] {
  let out = products.filter((p) => p.active);

  if (f.categories.length) out = out.filter((p) => f.categories.includes(p.category));
  if (f.levels.length) out = out.filter((p) => f.levels.includes(p.skillLevel));
  if (f.power.length) out = out.filter((p) => f.power.includes(p.powerType));
  if (f.fulfillment.length) out = out.filter((p) => f.fulfillment.includes(p.fulfillment.type));
  if (f.wingspan.length) {
    const tests = WINGSPAN_OPTIONS.filter((o) => f.wingspan.includes(o.key));
    out = out.filter((p) => tests.some((t) => t.test(p.wingspanMm)));
  }
  if (f.minPrice != null) out = out.filter((p) => p.price >= f.minPrice!);
  if (f.maxPrice != null) out = out.filter((p) => p.price <= f.maxPrice!);
  if (f.q) {
    const q = f.q.toLowerCase();
    out = out.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }

  switch (f.sort) {
    case "prijs-op": out = [...out].sort((a, b) => a.price - b.price); break;
    case "prijs-af": out = [...out].sort((a, b) => b.price - a.price); break;
    case "nieuwste": out = [...out].sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
    case "snelst": out = [...out].sort((a, b) => a.fulfillment.estimatedDeliveryMaxDays - b.fulfillment.estimatedDeliveryMaxDays); break;
    default: out = [...out].sort((a, b) => Number(b.featured) - Number(a.featured)); break;
  }
  return out;
}

export function activeFilterCount(f: Filters): number {
  return (
    f.categories.length + f.levels.length + f.wingspan.length + f.power.length +
    f.fulfillment.length + (f.minPrice != null ? 1 : 0) + (f.maxPrice != null ? 1 : 0) + (f.q ? 1 : 0)
  );
}

export const PRICE_MIN = 49;
export const PRICE_MAX = 799;
