import React from "react";
import type { Metadata } from "next";
import { Plane, ShieldCheck, Users, Heart, ArrowRight } from "lucide-react";
import PlaneImage from "@/components/PlaneImage";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Over Tony — een familiebedrijf",
  description: "Tony's RC Airplanes is een familiebedrijf. Tony is de jonge vlieger die modellen test; de familie zorgt voor de betrouwbare zakelijke kant.",
  alternates: { canonical: "/over-tony" },
};

export default function OverTonyPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-blue-100 to-surface">
        <div className="container grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <h1 className="font-head text-4xl font-bold text-ink">Van vliegers, voor vliegers</h1>
            <p className="mt-3 max-w-md text-ink-soft">
              Tony&rsquo;s RC Airplanes is een familiebedrijf. Tony is dol op RC-vliegen en is het
              gezicht van de winkel. Waar het praktisch kan, vliegt hij de modellen zelf voordat ze
              in de webshop komen. Zijn ouders zorgen voor de betrouwbare zakelijke kant.
            </p>
            <div className="mt-6"><Button href="/vliegtuigen">Bekijk de vliegtuigen <ArrowRight className="h-4 w-4" /></Button></div>
          </div>
          <div className="overflow-hidden rounded-card border border-line shadow-card"><PlaneImage variant="trainer" /></div>
        </div>
      </section>

      <section className="container grid gap-6 py-12 md:grid-cols-3">
        {[
          { icon: Plane, title: "Tony test waar mogelijk", text: "Als het praktisch en veilig kan, vliegt Tony het model zelf en deelt hij een eerlijk oordeel. Niet elk model is persoonlijk getest — dat zeggen we er altijd bij." },
          { icon: ShieldCheck, title: "Eerlijk & transparant", text: "We tonen duidelijk hoe een product geleverd wordt en wat je kunt verwachten. Geen loze beloftes of verzonnen reviews." },
          { icon: Users, title: "Persoonlijke hulp", text: "Een klein team met korte lijnen. Twijfel je over je keuze? We helpen je graag persoonlijk verder." },
        ].map((c) => (
          <div key={c.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
            <c.icon className="h-8 w-8 text-navy-700" aria-hidden />
            <h2 className="mt-3 font-head text-lg font-bold text-ink">{c.title}</h2>
            <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
          </div>
        ))}
      </section>

      <section className="container pb-14">
        <div className="flex flex-col items-center gap-4 rounded-card border border-line bg-navy-950 p-8 text-center text-white">
          <Heart className="h-8 w-8 text-brand-orange" aria-hidden />
          <h2 className="font-head text-2xl font-bold">Klein team, grote passie voor vliegen</h2>
          <p className="max-w-xl text-white/80">Onze belofte: een zorgvuldig gekozen assortiment, eerlijk advies en persoonlijke service — zodat jij met vertrouwen jouw eerste (of volgende) toestel kiest.</p>
          <Button href="/keuzehulp" size="lg">Start de kieshulp</Button>
        </div>
      </section>
    </div>
  );
}
