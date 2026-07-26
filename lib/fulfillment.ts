import type { FulfillmentType } from "./types";

// Alleen de visuele stijl per leverwijze (één consistente stijl per type).
// Alle teksten/labels/levertijden komen uit de i18n-laag (lib/i18n.tsx).

type FulfillmentStyle = { badgeClass: string; dotClass: string; textClass: string };

export const FULFILLMENT: Record<FulfillmentType, FulfillmentStyle> = {
  own_stock: { badgeClass: "bg-stock-600 text-white", dotClass: "bg-stock-600", textClass: "text-stock-600" },
  wholesaler: { badgeClass: "bg-amber-600 text-white", dotClass: "bg-amber-600", textClass: "text-amber-600" },
  supplier_direct: { badgeClass: "bg-purple-600 text-white", dotClass: "bg-purple-600", textClass: "text-purple-600" },
};
