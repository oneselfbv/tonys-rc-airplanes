"use client";

import React from "react";
import { Plane, ShieldCheck, Users, Heart, ArrowRight } from "lucide-react";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";
import { useUI } from "@/lib/i18n";

export default function OverTonyView() {
  const t = useUI();
  const icons = [Plane, ShieldCheck, Users];
  return (
    <div>
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <h1 className="font-head text-4xl font-bold text-ink">{t.over.title}</h1>
            <p className="mt-3 max-w-md text-ink-soft">{t.over.sub}</p>
            <div className="mt-6"><Button href="/vliegtuigen">{t.over.cta} <ArrowRight className="h-4 w-4" /></Button></div>
          </div>
          <div className="overflow-hidden rounded-card border border-line shadow-card"><PlaneImage variant="trainer" /></div>
        </div>
      </section>

      <section className="container grid gap-6 py-12 md:grid-cols-3">
        {t.over.cards.map((c, i) => {
          const Icon = icons[i];
          return (
            <div key={c.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
              <Icon className="h-8 w-8 text-navy-700" aria-hidden />
              <h2 className="mt-3 font-head text-lg font-bold text-ink">{c.title}</h2>
              <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
            </div>
          );
        })}
      </section>

      <section className="container pb-14">
        <div className="flex flex-col items-center gap-4 rounded-card border border-line bg-navy-950 p-8 text-center text-white">
          <Heart className="h-8 w-8 text-brand-orange" aria-hidden />
          <h2 className="font-head text-2xl font-bold">{t.over.bandTitle}</h2>
          <p className="max-w-xl text-white/80">{t.over.bandText}</p>
          <Button href="/keuzehulp" size="lg">{t.over.bandCta}</Button>
        </div>
      </section>
    </div>
  );
}
