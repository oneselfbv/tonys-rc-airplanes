"use client";

import React from "react";
import { ShieldCheck, Users, CalendarClock, Package, Truck } from "lucide-react";
import type { FulfillmentInfo } from "@/lib/types";
import { useUI } from "@/lib/i18n";

export default function TrustRow({ fulfillment }: { fulfillment?: FulfillmentInfo }) {
  const t = useUI();
  const first =
    fulfillment && fulfillment.type !== "own_stock"
      ? { icon: Truck, label: t.ful[fulfillment.type].customer }
      : { icon: Package, label: t.trust.voorraad };

  const items = [
    first,
    { icon: ShieldCheck, label: t.trust.getest },
    { icon: Users, label: t.trust.hulp },
    { icon: CalendarClock, label: t.trust.bedenktijd },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 rounded-card border border-line bg-surface p-4 md:grid-cols-4">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-2 text-sm">
          <it.icon className="h-5 w-5 shrink-0 text-navy-700" aria-hidden />
          <span className="text-ink-soft">{it.label}</span>
        </div>
      ))}
    </div>
  );
}
