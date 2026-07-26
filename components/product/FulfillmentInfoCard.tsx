"use client";

import React from "react";
import { Check, PackageOpen } from "lucide-react";
import type { FulfillmentInfo } from "@/lib/types";
import { FULFILLMENT } from "@/lib/fulfillment";
import { useUI } from "@/lib/i18n";

export default function FulfillmentInfoCard({ info }: { info: FulfillmentInfo }) {
  const t = useUI();
  const style = FULFILLMENT[info.type];
  const text = t.ful[info.type];
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h2 className="mb-3 font-head text-lg font-bold text-ink">{t.product.levering}</h2>
      <p className={`flex items-center gap-2 font-semibold ${style.textClass}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${style.dotClass}`} /> {text.customer}
      </p>
      <ul className="mt-3 space-y-2 text-sm text-ink-soft">
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden />
          {t.product.expected}{" "}
          <strong className="font-semibold text-ink">{t.delivery(info.estimatedDeliveryMinDays, info.estimatedDeliveryMaxDays)}</strong>
        </li>
        {info.type === "own_stock" && (
          <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden /> {t.cutoff}</li>
        )}
        <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden /> {text.origin}</li>
        {info.shipsSeparately && (
          <li className="flex items-start gap-2 text-purple-600">
            <PackageOpen className="mt-0.5 h-4 w-4" aria-hidden /> {t.product.shipsSep}
          </li>
        )}
      </ul>
    </div>
  );
}
