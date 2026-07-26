"use client";

import React from "react";
import type { Product } from "@/lib/types";
import { formatWingspan } from "@/lib/format";
import { useUI } from "@/lib/i18n";

export default function ProductSpecs({ product }: { product: Product }) {
  const t = useUI();
  const s = t.product.specRows;
  const rows: [string, string | undefined][] = [
    [s.spanwijdte, formatWingspan(product.wingspanMm)],
    [s.lengte, product.lengthMm ? `${product.lengthMm} mm` : undefined],
    [s.gewicht, product.flyingWeightGram ? `± ${product.flyingWeightGram} g` : undefined],
    [s.motor, product.motor],
    [s.esc, product.esc],
    [s.servos, product.servos],
    [s.accu, product.battery],
    [s.zender, product.transmitter],
    [s.materiaal, product.material],
    [s.niveau, t.level[product.skillLevel]],
    [s.bouwvorm, product.buildType],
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
