"use client";

import React from "react";
import Link from "next/link";
import { Plane } from "lucide-react";
import { useUI } from "@/lib/i18n";

export default function Footer() {
  const t = useUI();
  const cols = [
    { title: t.footer.colService, links: t.footer.service },
    { title: t.footer.colInfo, links: t.footer.info },
  ];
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
          <p className="max-w-xs text-sm">{t.footer.about}</p>
        </div>

        {cols.map((col) => (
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
          <p className="mb-3 font-semibold text-white">{t.footer.colFollow}</p>
          <p className="text-sm">{t.footer.followNote}</p>
          <p className="mt-4 text-xs text-white/50">tonysrcairplanes.com · KvK 00000000 · btw NL000000000B00</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-start justify-between gap-2 py-4 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Tony&rsquo;s RC Airplanes — {t.footer.copyright}</span>
          <span>{t.footer.demo}</span>
        </div>
      </div>
    </footer>
  );
}
