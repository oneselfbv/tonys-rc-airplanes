"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Check, MessageCircle, Mail } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import type { Product } from "@/lib/types";
import { formatPrice, formatWingspan } from "@/lib/format";
import { FULFILLMENT } from "@/lib/fulfillment";
import ProductCard from "@/components/ProductCard";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";
import { track } from "@/lib/analytics";

type Answers = { ervaring?: string; veld?: string; stijl?: string; span?: string; budget?: string };

const QUESTIONS = [
  { key: "ervaring", q: "Heb je eerder met een RC-vliegtuig gevlogen?", opts: [
    { v: "beginner", label: "Nee, ik ben beginner" }, { v: "advanced", label: "Ja, ik ben gevorderd" }, { v: "expert", label: "Ik ben ervaren/expert" } ] },
  { key: "veld", q: "Waar wil je vooral vliegen?", opts: [
    { v: "klein", label: "Kleine ruimte / tuin" }, { v: "groot", label: "Groot open veld" }, { v: "any", label: "Maakt niet uit" } ] },
  { key: "stijl", q: "Wat past bij jou?", opts: [
    { v: "rustig", label: "Rustig & stabiel" }, { v: "sportief", label: "Sneller & sportiever" } ] },
  { key: "span", q: "Welke spanwijdte heeft je voorkeur?", opts: [
    { v: "klein", label: "Klein (< 1000 mm)" }, { v: "middel", label: "Middel (1000–1600 mm)" }, { v: "groot", label: "Groot (> 1600 mm)" }, { v: "any", label: "Geen voorkeur" } ] },
  { key: "budget", q: "Wat is je budget?", opts: [
    { v: "laag", label: "Tot € 100" }, { v: "middel", label: "€ 100 – € 175" }, { v: "hoog", label: "Meer dan € 175" }, { v: "any", label: "Geen voorkeur" } ] },
] as const;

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

const windLabel = (p: Product) => (p.category === "gliders" ? "Gemiddeld" : p.skillLevel === "beginner" ? "Laag" : "Gemiddeld");

export default function KeuzehulpPage() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const done = started && step >= QUESTIONS.length;

  const results = useMemo(() => {
    if (!done) return [];
    return [...PRODUCTS]
      .map((p) => ({ p, s: scoreProduct(p, answers) }))
      .sort((x, y) => y.s - x.s || Number(y.p.featured) - Number(x.p.featured))
      .slice(0, 6)
      .map((x) => x.p);
  }, [done, answers]);

  const compare = results.slice(0, 4);

  const choose = (key: string, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }));
    setStep((s) => s + 1);
    if (step + 1 >= QUESTIONS.length) track("complete_choice_helper", { ...answers, [key]: v });
  };
  const restart = () => { setStarted(false); setStep(0); setAnswers({}); };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <h1 className="font-head text-4xl font-bold text-ink">Welk vliegtuig <span className="text-navy-700">past bij jou?</span></h1>
            <p className="mt-3 max-w-md text-ink-soft">Samen vinden we jouw perfecte RC-vliegtuig.</p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> Voor beginners tot gevorderden</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> Waar mogelijk zelf getest door Tony</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> Persoonlijk advies van een familiebedrijf</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {!started && <Button size="lg" onClick={() => { setStarted(true); track("start_choice_helper"); }}>Start de kieshulp <ArrowRight className="h-4 w-4" /></Button>}
              <Button size="lg" variant="secondary" href="/vliegtuigen">Bekijk alle 18 modellen</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-card border border-line shadow-card"><PlaneImage variant="trainer" /></div>
        </div>
      </section>

      <div className="container py-10">
        {/* Vragen */}
        {started && !done && (
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center justify-between text-sm text-ink-soft">
              <span>Vraag {step + 1} van {QUESTIONS.length}</span>
              <button onClick={restart} className="inline-flex items-center gap-1 hover:text-ink"><RotateCcw className="h-3.5 w-3.5" /> Opnieuw</button>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-soft">
              <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
            </div>
            <h2 className="mt-6 font-head text-2xl font-bold text-ink">{QUESTIONS[step].q}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {QUESTIONS[step].opts.map((o) => (
                <button key={o.v} onClick={() => choose(QUESTIONS[step].key, o.v)}
                  className="rounded-card border border-line bg-surface p-4 text-left font-semibold text-ink shadow-card transition-colors hover:border-navy-700 hover:bg-blue-100">
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Resultaten */}
        {done && (
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-head text-2xl font-bold text-ink">Jouw aanbevolen modellen</h2>
                <p className="text-sm text-ink-soft">Gebaseerd op je antwoorden. Transparante score — geen zwarte doos.</p>
              </div>
              <button onClick={restart} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"><RotateCcw className="h-4 w-4" /> Opnieuw beginnen</button>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {/* Vergelijking */}
            {compare.length > 1 && (
              <div className="mt-10">
                <h3 className="mb-3 font-head text-xl font-bold text-ink">Vergelijk modellen</h3>
                <div className="overflow-x-auto rounded-card border border-line">
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="border-b border-line bg-surface-soft">
                        <th className="p-3 text-left font-semibold text-ink-soft">Model</th>
                        {compare.map((p) => (
                          <th key={p.id} className="p-3 text-left">
                            <div className="mb-1 w-24 overflow-hidden rounded border border-line"><PlaneImage variant={p.images[0].src} /></div>
                            <Link href={`/vliegtuigen/${p.slug}`} className="font-semibold text-ink hover:text-navy-800">{p.name}</Link>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Niveau", (p: Product) => ({ beginner: "Beginner", advanced: "Gevorderd", expert: "Expert" }[p.skillLevel])],
                        ["Vliegtijd", (p: Product) => (p.flightTimeMin ? `± ${p.flightTimeMin} min` : "—")],
                        ["Bereik", (p: Product) => (p.rangeM ? `± ${p.rangeM} m` : "—")],
                        ["Windgevoeligheid", (p: Product) => windLabel(p)],
                        ["Spanwijdte", (p: Product) => formatWingspan(p.wingspanMm)],
                        ["Type levering", (p: Product) => FULFILLMENT[p.fulfillment.type].badgeLabel],
                        ["Prijs", (p: Product) => formatPrice(p.price)],
                      ].map(([label, fn]) => (
                        <tr key={label as string} className="border-b border-line last:border-0">
                          <th scope="row" className="p-3 text-left font-normal text-ink-soft">{label as string}</th>
                          {compare.map((p) => <td key={p.id} className="p-3 text-ink">{(fn as (p: Product) => string)(p)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Hulp + belofte */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-card border border-line bg-surface p-5">
                <h3 className="font-head text-lg font-bold text-ink">Hulp nodig bij je keuze?</h3>
                <p className="mt-2 text-sm text-ink-soft">Ik help je graag persoonlijk verder. Stuur me een bericht, ik reageer snel!</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="dark" size="sm" href="#"><MessageCircle className="h-4 w-4" /> WhatsApp Tony</Button>
                  <Button variant="secondary" size="sm" href="#"><Mail className="h-4 w-4" /> Stuur een e-mail</Button>
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface-soft p-5">
                <h3 className="font-head text-lg font-bold text-ink">Tony&rsquo;s belofte</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> Eerlijk advies uit eigen ervaring</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> Waar mogelijk zelf getest</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-stock-600" /> 14 dagen bedenktijd</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
