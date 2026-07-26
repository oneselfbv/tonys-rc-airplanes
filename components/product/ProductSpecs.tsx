import React from "react";
import type { Product } from "@/lib/types";
import { formatWingspan } from "@/lib/format";

export default function ProductSpecs({ product }: { product: Product }) {
  const rows: [string, string | undefined][] = [
    ["Spanwijdte", formatWingspan(product.wingspanMm)],
    ["Lengte", product.lengthMm ? `${product.lengthMm} mm` : undefined],
    ["Vliegklaar gewicht", product.flyingWeightGram ? `± ${product.flyingWeightGram} g` : undefined],
    ["Motor", product.motor],
    ["ESC", product.esc],
    ["Servo's", product.servos],
    ["Accu", product.battery],
    ["Zender", product.transmitter],
    ["Materiaal", product.material],
    ["Ervaringsniveau", { beginner: "Beginner", advanced: "Gevorderd", expert: "Expert" }[product.skillLevel]],
    ["Bouwvorm", product.buildType],
  ];
  return (
    <table className="w-full text-sm">
      <tbody>
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <tr key={k} className="border-b border-line last:border-0">
            <th scope="row" className="w-1/2 py-2.5 pr-4 text-left font-normal text-ink-soft">{k}</th>
            <td className="py-2.5 font-medium text-ink">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
