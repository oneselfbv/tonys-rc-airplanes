"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Check, MessageCircle, Mail } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import type { Product } from "@/lib/types";
import { formatPrice, formatWingspan } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";
import { track } from "@/lib/analytics";
import { useUI } from "@/lib/i18n";

type Answers = { ervaring?: string; veld?: string; stijl?: string; span?: string; budget?: string };
const KEYS = ["ervaring", "veld", "stijl", "span", "budget"] as const;

function scoreProduct(p: Product, a: Answers): number {
  let s = 0;
  if (a.ervaring) {
    if (p.skillLevel === a.ervaring) s += 3;
    else if ((a.ervaring === "advanced" && p.skillLevel !== "expert") || (a.ervaring === "expert" && p.skillLevel === "advanced")) s += 1;
  }
  if (a.veld === "klein" && p.wingspanMm < 1000) s += 2;
  if (a.veld === "groot" && p.wingspanMm >= 1200) s += 2;
  if (a.stijl === "rustig" && (p.category === "beginner-trainer" || p.category === "gliders")) s += 2;
  if (a.stijl === "sportief" && (p.category === "stunt-3d" || p.category === "warbirds")) s += 2;
  if (a.span === "klein" && p.wingspanMm < 1000) s += 2;
  if (a.span === "middel" && p.wingspanMm >= 1000 && p.wingspanMm <= 1600) s += 2;
  if (a.span === "groot" && p.wingspanMm > 1600) s += 2;
  if (a.budget === "laag" && p.price <= 100) s += 3;
  if (a.budget === "middel" && p.price > 100 && p.price <= 175) s += 3;
  if (a.budget === "hoog" && p.price > 175) s += 3;
  return s;
}

export default function KeuzehulpPage() {
  const t = useUI();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const Q = t.kies.questions;
  const done = started && step >= Q.length;

  const results = useMemo(() => {
    if (!done) return [];
    return [...PRODUCTS]
      .map((p) => ({ p, s: scoreProduct(p, answers) }))
      .sort((x, y) => y.s - x.s || Number(y.p.featured) - Number(x.p.featured))
      .slice(0, 6)
      .map((x) => x.p);
  }, [done, answers]);
  const compare = results.slice(0, 4);
  const windLabel = (p: Product) => (p.category === "gliders" ? t.kies.wind.gemiddeld : p.skillLevel === "beginner" ? t.kies.wind.laag : t.kies.wind.gemiddeld);

  const choose = (key: string, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }));
    setStep((s) => s + 1);
    if (step + 1 >= Q.length) track("complete_choice_helper");
  };
  const restart = () => { setStarted(false); setStep(0); setAnswers({}); };

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <h1 className="font-head text-4xl font-bold text-ink">{t.kies.heroPre}<span className="text-navy-700">{t.kies.heroHi}</span></h1>
            <p className="mt-3 max-w-md text-ink-soft">{t.kies.heroSub}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.p1}</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.p2}</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.p3}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {!started && <Button size="lg" onClick={() => { setStarted(true); track("start_choice_helper"); }}>{t.kies.start} <ArrowRight className="h-4 w-4" /></Button>}
              <Button size="lg" variant="secondary" href="/vliegtuigen">{t.kies.all}</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-card border border-line shadow-card"><PlaneImage variant="trainer" /></div>
        </div>
      </section>

      <div className="container py-10">
        {started && !done && (
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center justify-between text-sm text-ink-soft">
              <span>{t.kies.q(step + 1, Q.length)}</span>
              <button onClick={restart} className="inline-flex items-center gap-1 hover:text-ink"><RotateCcw className="h-3.5 w-3.5" /> {t.kies.again}</button>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-soft">
              <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${(step / Q.length) * 100}%` }} />
            </div>
            <h2 className="mt-6 font-head text-2xl font-bold text-ink">{Q[step].q}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {Q[step].opts.map((o) => (
                <button key={o[0]} onClick={() => choose(KEYS[step], o[0])}
                  className="rounded-card border border-line bg-surface p-4 text-left font-semibold text-ink shadow-card transition-colors hover:border-navy-700 hover:bg-blue-100">
                  {o[1]}
                </button>
              ))}
            </div>
          </div>
        )}

        {done && (
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-head text-2xl font-bold text-ink">{t.kies.resultsTitle}</h2>
                <p className="text-sm text-ink-soft">{t.kies.resultsSub}</p>
              </div>
              <button onClick={restart} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"><RotateCcw className="h-4 w-4" /> {t.kies.againFull}</button>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {compare.length > 1 && (
              <div className="mt-10">
                <h3 className="mb-3 font-head text-xl font-bold text-ink">{t.kies.compare}</h3>
                <div className="overflow-x-auto rounded-card border border-line">
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="border-b border-line bg-surface-soft">
                        <th className="p-3 text-left font-semibold text-ink-soft">{t.kies.cModel}</th>
                        {compare.map((p) => (
                          <th key={p.id} className="p-3 text-left">
                            <div className="mb-1 w-24 overflow-hidden rounded border border-line"><PlaneImage variant={p.images[0].src} /></div>
                            <Link href={`/vliegtuigen/${p.slug}`} className="font-semibold text-ink hover:text-navy-800">{p.name}</Link>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {([
                        [t.kies.cNiveau, (p: Product) => t.level[p.skillLevel]],
                        [t.kies.cVlieg, (p: Product) => (p.flightTimeMin ? `± ${p.flightTimeMin} min` : "—")],
                        [t.kies.cBereik, (p: Product) => (p.rangeM ? `± ${p.rangeM} m` : "—")],
                        [t.kies.cWind, (p: Product) => windLabel(p)],
                        [t.kies.cSpan, (p: Product) => formatWingspan(p.wingspanMm)],
                        [t.kies.cLever, (p: Product) => t.ful[p.fulfillment.type].badge],
                        [t.kies.cPrijs, (p: Product) => formatPrice(p.price)],
                      ] as [string, (p: Product) => string][]).map(([label, fn]) => (
                        <tr key={label} className="border-b border-line last:border-0">
                          <th scope="row" className="p-3 text-left font-normal text-ink-soft">{label}</th>
                          {compare.map((p) => <td key={p.id} className="p-3 text-ink">{fn(p)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-card border border-line bg-surface p-5">
                <h3 className="font-head text-lg font-bold text-ink">{t.kies.helpTitle}</h3>
                <p className="mt-2 text-sm text-ink-soft">{t.kies.helpText}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="dark" size="sm" href="#"><MessageCircle className="h-4 w-4" /> {t.kies.whatsapp}</Button>
                  <Button variant="secondary" size="sm" href="#"><Mail className="h-4 w-4" /> {t.kies.email}</Button>
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface-soft p-5">
                <h3 className="font-head text-lg font-bold text-ink">{t.kies.promiseTitle}</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.pr1}</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.pr2}</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> {t.kies.pr3}</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
