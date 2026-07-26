import type { FulfillmentType } from "./types";

// Centrale leveringsconfiguratie. Levertijden/teksten komen hier vandaan,
// niet hardcoded in componenten. Later koppelbaar aan een feed/API.

export const CUTOFF_TEXT = "Voor 16:00 besteld, dezelfde werkdag verzonden*";

type FulfillmentPreset = {
  badgeLabel: string;
  customerLabel: string;
  originText: string;
  // Tailwind class-tokens per leverwijze (één consistente stijl per type).
  badgeClass: string;
  dotClass: string;
  textClass: string;
};

export const FULFILLMENT: Record<FulfillmentType, FulfillmentPreset> = {
  own_stock: {
    badgeLabel: "EIGEN VOORRAAD",
    customerLabel: "Direct uit eigen voorraad",
    originText: "Wordt direct vanuit onze eigen voorraad verzonden.",
    badgeClass: "bg-stock-600 text-white",
    dotClass: "bg-stock-600",
    textClass: "text-stock-600",
  },
  wholesaler: {
    badgeLabel: "VIA GROOTHANDEL",
    customerLabel: "Via vaste groothandel",
    originText: "Wordt voor je besteld bij onze vaste groothandel.",
    badgeClass: "bg-amber-600 text-white",
    dotClass: "bg-amber-600",
    textClass: "text-amber-600",
  },
  supplier_direct: {
    badgeLabel: "LEVERANCIER",
    customerLabel: "Rechtstreeks van leverancier",
    originText: "Wordt rechtstreeks door de leverancier naar je verzonden.",
    badgeClass: "bg-purple-600 text-white",
    dotClass: "bg-purple-600",
    textClass: "text-purple-600",
  },
};

export function deliveryText(min: number, max: number): string {
  if (min <= 1 && max <= 1) return "1 werkdag";
  if (min === max) return `${min} werkdagen`;
  return `${min}–${max} werkdagen`;
}
