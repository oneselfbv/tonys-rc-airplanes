import React from "react";
import { Check, PackageOpen } from "lucide-react";
import type { FulfillmentInfo } from "@/lib/types";
import { FULFILLMENT, deliveryText, CUTOFF_TEXT } from "@/lib/fulfillment";

export default function FulfillmentInfoCard({ info }: { info: FulfillmentInfo }) {
  const preset = FULFILLMENT[info.type];
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h2 className="mb-3 font-head text-lg font-bold text-ink">Levering &amp; herkomst</h2>
      <p className={`flex items-center gap-2 font-semibold ${preset.textClass}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${preset.dotClass}`} /> {preset.customerLabel}
      </p>
      <ul className="mt-3 space-y-2 text-sm text-ink-soft">
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden />
          Verwachte levertijd: <strong className="font-semibold text-ink">{deliveryText(info.estimatedDeliveryMinDays, info.estimatedDeliveryMaxDays)}</strong>
        </li>
        {info.type === "own_stock" && (
          <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden /> {CUTOFF_TEXT}</li>
        )}
        <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-stock-600" aria-hidden /> {preset.originText}</li>
        {info.shipsSeparately && (
          <li className="flex items-start gap-2 text-purple-600">
            <PackageOpen className="mt-0.5 h-4 w-4" aria-hidden /> Dit artikel kan afzonderlijk van andere artikelen worden geleverd.
          </li>
        )}
      </ul>
    </div>
  );
}
