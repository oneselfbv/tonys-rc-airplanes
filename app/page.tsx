import React from "react";
import Link from "next/link";
import { Package, Truck, PackageOpen, Plane, ShieldCheck, Users, CalendarClock, ArrowRight, Check } from "lucide-react";
import { PRODUCTS, categoryCounts, CATEGORY_LABELS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";

const DELIVERY = [
  { icon: Package, title: "Eigen voorraad", text: "Producten die we zelf op voorraad hebben. Voor 16:00 besteld, dezelfde werkdag verzonden.", tag: "Snel verzonden", tagClass: "text-stock-600" },
  { icon: Truck, title: "Via vaste groothandel", text: "Van onze betrouwbare partners. Meestal binnen 2–5 werkdagen bij jou thuis.", tag: "2–5 werkdagen", tagClass: "text-amber-600" },
  { icon: PackageOpen, title: "Rechtstreeks van leverancier", text: "Rechtstreeks van de leverancier naar jou, voor een extra ruim assortiment.", tag: "Ruim assortiment", tagClass: "text-purple-600" },
];

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const counts = categoryCounts();

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="font-head text-4xl font-bold leading-tight text-ink md:text-5xl">
              RC-vliegen begint met een toestel dat <span className="text-brand-orange">écht</span> bij je past.
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Van direct leverbare beginnersmodellen tot een breder assortiment via onze vaste
              partners. Met eerlijk advies van Tony en zijn familie.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/vliegtuigen" size="lg">Bekijk de vliegtuigen</Button>
              <Button href="/keuzehulp" size="lg" variant="secondary">Start de kieshulp</Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> Persoonlijke hulp bij je keuze</li>
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> Waar mogelijk zelf getest</li>
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-stock-600" /> 14 dagen bedenktijd</li>
            </ul>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-card border border-line shadow-card">
              <PlaneImage variant="trainer" />
            </div>
            <div className="absolute -right-2 -top-2 grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-navy-900 text-center text-[10px] font-bold uppercase leading-tight text-white shadow-lg">
              <span><Plane className="mx-auto mb-1 h-5 w-5" />Zelf gevlogen<br />door Tony</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-navy-950 text-white">
        <div className="container grid grid-cols-2 gap-4 py-5 md:grid-cols-4">
          {[
            { icon: Users, label: "Deskundig advies", sub: "van Tony en team" },
            { icon: CalendarClock, label: "14 dagen bedenktijd", sub: "niet goed, geld terug" },
            { icon: ShieldCheck, label: "Veilig betalen", sub: "iDEAL, PayPal, Visa" },
            { icon: Package, label: "Snel verzonden", sub: "uit eigen voorraad" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <t.icon className="h-6 w-6 shrink-0 text-[#8fc2ff]" aria-hidden />
              <div><p className="text-sm font-semibold">{t.label}</p><p className="text-xs text-white/60">{t.sub}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* DELIVERY TILES */}
      <section className="container py-12">
        <h2 className="font-head text-2xl font-bold text-ink">Drie manieren waarop wij leveren</h2>
        <p className="mt-1 text-ink-soft">Zo weet je altijd waar je aan toe bent.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {DELIVERY.map((d) => (
            <div key={d.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
              <d.icon className="h-8 w-8 text-navy-700" aria-hidden />
              <h3 className="mt-3 font-head text-lg font-bold text-ink">{d.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{d.text}</p>
              <p className={`mt-3 text-sm font-semibold ${d.tagClass}`}>{d.tag}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR VLIEGTUIGEN */}
      <section className="container py-4">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-head text-2xl font-bold text-ink">Populaire vliegtuigen</h2>
          <Link href="/vliegtuigen" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline">
            Bekijk alle vliegtuigen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CATEGORIEËN */}
      <section className="container py-12">
        <h2 className="mb-5 font-head text-2xl font-bold text-ink">Populaire categorieën</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {counts.map((c) => (
            <Link key={c.category} href={`/vliegtuigen?categorie=${c.category}`}
              className="overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-cardhover">
              <PlaneImage variant={c.category === "warbirds" ? "warbird" : c.category === "gliders" ? "glider" : c.category === "stunt-3d" ? "stunt" : c.category === "scale" ? "scale" : "trainer"} />
              <div className="p-3">
                <p className="text-sm font-semibold text-ink">{CATEGORY_LABELS[c.category]}</p>
                <p className="text-xs text-ink-soft">{c.count} modellen</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TONY TEST + FAMILIE */}
      <section className="container grid gap-6 py-4 md:grid-cols-2">
        <div className="flex items-center gap-5 rounded-card border border-line bg-surface p-6 shadow-card">
          <div className="hidden shrink-0 sm:block"><div className="w-40"><PlaneImage variant="trainer" /></div></div>
          <div>
            <h3 className="font-head text-xl font-bold text-ink">Zo test Tony elk vliegtuig</h3>
            <p className="mt-2 text-sm text-ink-soft">Waar het praktisch kan, vliegt Tony het model zelf in onze eigen tuin. Pas als het écht goed vliegt, komt het in de webshop.</p>
            <Link href="/over-tony" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline">Bekijk de laatste testvideo's <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="rounded-card border border-line bg-navy-950 p-6 text-white">
          <h3 className="font-head text-xl font-bold">Een familiebedrijf dat achter Tony staat</h3>
          <p className="mt-2 text-sm text-white/80">Achter Tony zorgt de familie voor inkoop, voorraad, verzending en service. Zo krijg je een betrouwbare shop met persoonlijke aandacht.</p>
          <Link href="/over-tony" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#8fc2ff] hover:underline">Meer over ons <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* KEUZEHULP CTA */}
      <section className="container py-12">
        <div className="flex flex-col items-center justify-between gap-4 rounded-card bg-gradient-to-br from-navy-900 to-navy-700 p-8 text-white md:flex-row">
          <div>
            <h2 className="font-head text-2xl font-bold">Twijfel je welk toestel bij je past?</h2>
            <p className="mt-1 text-white/80">Beantwoord een paar korte vragen en we tonen de modellen die bij jou passen.</p>
          </div>
          <Button href="/keuzehulp" size="lg">Start de kieshulp <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </section>
    </div>
  );
}
