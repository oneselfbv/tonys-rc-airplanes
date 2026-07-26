import React from "react";
import Link from "next/link";
import { Plane } from "lucide-react";

const COLS = [
  {
    title: "Klantenservice",
    links: ["Contact", "Verzending & levering", "Retourneren", "Garantie"],
  },
  {
    title: "Informatie",
    links: ["Over Tony", "Kieshulp", "Veelgestelde vragen", "Handleidingen", "Privacy & voorwaarden"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-950 text-white/80">
      <div className="container grid gap-8 py-12 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-navy-700">
              <Plane className="h-4 w-4 text-white" aria-hidden />
            </span>
            <span className="font-head text-base font-bold text-white">Tony&rsquo;s RC Airplanes</span>
          </div>
          <p className="max-w-xs text-sm">
            Een familiebedrijf voor RC-vliegtuigen. Eerlijk advies, een zorgvuldig gekozen
            assortiment en waar mogelijk persoonlijk getest door Tony.
          </p>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <p className="mb-3 font-semibold text-white">{col.title}</p>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="hover:text-white">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="mb-3 font-semibold text-white">Volg Tony</p>
          <p className="text-sm">
            Sociale kanalen worden toegevoegd zodra ze live zijn.
          </p>
          <p className="mt-4 text-xs text-white/50">
            tonysrcairplanes.nl · KvK 00000000 · btw NL000000000B00
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-start justify-between gap-2 py-4 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Tony&rsquo;s RC Airplanes — familiebedrijf.</span>
          <span>Demo-omgeving · voorbeelddata, nog te vervangen vóór livegang.</span>
        </div>
      </div>
    </footer>
  );
}
