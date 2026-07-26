import React from "react";
import { Check, Truck, Package } from "lucide-react";
import type { FulfillmentInfo } from "@/lib/types";
import { FULFILLMENT, deliveryText } from "@/lib/fulfillment";

export function FulfillmentBadge({ info }: { info: FulfillmentInfo }) {
  const preset = FULFILLMENT[info.type];
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${preset.badgeClass}`}>
      {preset.badgeLabel}
    </span>
  );
}

// Korte statusregel onder een productkaart / bij de prijs.
export function FulfillmentStatus({ info }: { info: FulfillmentInfo }) {
  const preset = FULFILLMENT[info.type];
  if (info.type === "own_stock") {
    return (
      <span className={`inline-flex items-center gap-1 text-[13px] font-semibold ${preset.textClass}`}>
        <Check className="h-4 w-4" aria-hidden /> Op voorraad
      </span>
    );
  }
  const Icon = info.type === "wholesaler" ? Truck : Package;
  return (
    <span className={`inline-flex items-center gap-1 text-[13px] font-medium ${preset.textClass}`}>
      <Icon className="h-4 w-4" aria-hidden /> {deliveryText(info.estimatedDeliveryMinDays, info.estimatedDeliveryMaxDays)}
    </span>
  );
}
