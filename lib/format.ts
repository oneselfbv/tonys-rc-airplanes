// Nederlandse prijs- en getalnotatie.

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatWingspan(mm: number): string {
  return mm >= 1000 ? `${(mm / 1000).toFixed(1).replace(".", ",")} m` : `${mm} mm`;
}
