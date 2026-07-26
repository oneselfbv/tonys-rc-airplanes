"use client";

import React from "react";
import { Wrench } from "lucide-react";
import { Button } from "./ui";
import { useUI } from "@/lib/i18n";

type Key = "onderdelen" | "accus" | "accessoires" | "merken" | "aanbiedingen";

export default function Placeholder({ pageKey }: { pageKey: Key }) {
  const t = useUI();
  const p = t.placeholder[pageKey];
  return (
    <div className="container py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-100 text-navy-800">
          <Wrench className="h-6 w-6" aria-hidden />
        </span>
        <h1 className="mt-4 font-head text-3xl font-bold text-ink">{p.title}</h1>
        <p className="mt-2 text-ink-soft">{p.intro}</p>
        <p className="mt-1 text-sm text-ink-soft">{t.placeholder.generic}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/vliegtuigen">{t.placeholder.shop}</Button>
          <Button href="/keuzehulp" variant="secondary">{t.placeholder.help}</Button>
        </div>
      </div>
    </div>
  );
}
