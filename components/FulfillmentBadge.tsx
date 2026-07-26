"use client";

import React from "react";
import { Check, Truck, Package } from "lucide-react";
import type { FulfillmentInfo } from "@/lib/types";
import { FULFILLMENT } from "@/lib/fulfillment";
import { useUI } from "@/lib/i18n";

export function FulfillmentBadge({ info }: { info: FulfillmentInfo }) {
  const t = useUI();
  const style = FULFILLMENT[info.type];
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${style.badgeClass}`}>
      {t.ful[info.type].badge}
    </span>
  );
}

export function FulfillmentStatus({ info }: { info: FulfillmentInfo }) {
  const t = useUI();
  const style = FULFILLMENT[info.type];
  if (info.type === "own_stock") {
    return (
      <span className={`inline-flex items-center gap-1 text-[13px] font-semibold ${style.textClass}`}>
        <Check className="h-4 w-4" aria-hidden /> {t.stockLabel}
      </span>
    );
  }
  const Icon = info.type === "wholesaler" ? Truck : Package;
  return (
    <span className={`inline-flex items-center gap-1 text-[13px] font-medium ${style.textClass}`}>
      <Icon className="h-4 w-4" aria-hidden /> {t.delivery(info.estimatedDeliveryMinDays, info.estimatedDeliveryMaxDays)}
    </span>
  );
}
