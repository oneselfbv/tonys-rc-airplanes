"use client";

import React from "react";
import Link from "next/link";
import { Package, Truck, PackageOpen, Plane, ShieldCheck, Users, CalendarClock, ArrowRight, Check } from "lucide-react";
import { PRODUCTS, categoryCounts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";
import { useUI } from "@/lib/i18n";

export default function HomeView() {
  const t = useUI();
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const counts = categoryCounts();

  const delIcons = [Package, Truck, PackageOpen];
  const delTag = ["text-stock-600", "text-amber-600", "text-purple-600"];
  const stripIcons = [Users, CalendarClock, ShieldCheck, Package];
  const catVariant = (c: string) =>
    c === "warbirds" ? "warbird" : c === "gliders" ? "glider" : c === "stunt-3d" ? "stunt" : c === "scale" ? "scale" : "trainer";

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="font-head text-4xl font-bold leading-tight text-ink md:text-5xl">
              {t.home.heroPre}<span className="text-brand-orange">{t.home.heroHi}</span>{t.home.heroPost}
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink-soft">{t.home.heroSub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/vliegtuigen" size="lg">{t.home.ctaShop}</Button>
              <Button href="/keuzehulp" size="lg" variant="secondary">{t.home.ctaHelp}</Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> {t.home.u1}</li>
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> {t.home.u2}</li>
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> {t.home.u3}</li>
            </ul>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-card border border-line shadow-card"><PlaneImage variant="trainer" /></div>
            <div className="absolute -right-2 -top-2 grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-navy-900 text-center text-[10px] font-bold uppercase leading-tight text-white shadow-lg">
              <span><Plane className="mx-auto mb-1 h-5 w-5" />{t.home.badge}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 text-white">
        <div className="container grid grid-cols-2 gap-4 py-5 md:grid-cols-4">
          {t.home.strip.map((s, i) => {
            const Icon = stripIcons[i];
            return (
              <div key={s.t} className="flex items-center gap-3">
                <Icon className="h-6 w-6 shrink-0 text-[#8fc2ff]" aria-hidden />
                <div><p className="text-sm font-semibold">{s.t}</p><p className="text-xs text-white/60">{s.s}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container py-12">
        <h2 className="font-head text-2xl font-bold text-ink">{t.home.delTitle}</h2>
        <p className="mt-1 text-ink-soft">{t.home.delSub}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.home.del.map((d, i) => {
            const Icon = delIcons[i];
            return (
              <div key={d.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
                <Icon className="h-8 w-8 text-navy-700" aria-hidden />
                <h3 className="mt-3 font-head text-lg font-bold text-ink">{d.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
                <p className={`mt-3 text-sm font-semibold ${delTag[i]}`}>{d.tag}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container py-4">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-head text-2xl font-bold text-ink">{t.home.popular}</h2>
          <Link href="/vliegtuigen" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline">
            {t.home.allPlanes} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="container py-12">
        <h2 className="mb-5 font-head text-2xl font-bold text-ink">{t.home.cats}</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {counts.map((c) => (
            <Link key={c.category} href={`/vliegtuigen?categorie=${c.category}`}
              className="overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-cardhover">
              <PlaneImage variant={catVariant(c.category)} />
              <div className="p-3">
                <p className="text-sm font-semibold text-ink">{t.cat[c.category]}</p>
                <p className="text-xs text-ink-soft">{t.catalog.models(c.count)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container grid gap-6 py-4 md:grid-cols-2">
        <div className="flex items-center gap-5 rounded-card border border-line bg-surface p-6 shadow-card">
          <div className="hidden shrink-0 sm:block"><div className="w-40"><PlaneImage variant="trainer" /></div></div>
          <div>
            <h3 className="font-head text-xl font-bold text-ink">{t.home.testTitle}</h3>
            <p className="mt-2 text-sm text-ink-soft">{t.home.testText}</p>
            <Link href="/over-tony" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline">{t.home.testLink} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="rounded-card border border-line bg-navy-950 p-6 text-white">
          <h3 className="font-head text-xl font-bold">{t.home.famTitle}</h3>
          <p className="mt-2 text-sm text-white/80">{t.home.famText}</p>
          <Link href="/over-tony" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#8fc2ff] hover:underline">{t.home.famLink} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="container py-12">
        <div className="flex flex-col items-center justify-between gap-4 rounded-card bg-gradient-to-br from-navy-900 to-navy-700 p-8 text-white md:flex-row">
          <div>
            <h2 className="font-head text-2xl font-bold">{t.home.ctaTitle}</h2>
            <p className="mt-1 text-white/80">{t.home.ctaSub}</p>
          </div>
          <Button href="/keuzehulp" size="lg">{t.home.ctaHelp} <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </section>
    </div>
  );
}
