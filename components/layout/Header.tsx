"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, ShoppingCart, ShieldCheck, Package, Users, CalendarClock, Plane } from "lucide-react";
import { useCart } from "@/lib/cart";

const NAV = [
  { href: "/vliegtuigen", label: "Vliegtuigen" },
  { href: "/onderdelen", label: "Onderdelen" },
  { href: "/accus-elektronica", label: "Accu's & Elektronica" },
  { href: "/accessoires", label: "Accessoires" },
  { href: "/merken", label: "Merken" },
  { href: "/aanbiedingen", label: "Aanbiedingen" },
  { href: "/keuzehulp", label: "Kieshulp" },
  { href: "/over-tony", label: "Over Tony" },
];

const TRUST = [
  { icon: Package, label: "Uit eigen voorraad verzonden" },
  { icon: ShieldCheck, label: "Waar mogelijk zelf getest" },
  { icon: Users, label: "Persoonlijke hulp bij je keuze" },
  { icon: CalendarClock, label: "14 dagen bedenktijd" },
];

function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tony's RC Airplanes home">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#39a0ff] to-navy-700">
        <Plane className="h-5 w-5 text-white" aria-hidden />
      </span>
      <span className="leading-none">
        <span className={`block font-head text-lg font-bold ${light ? "text-white" : "text-ink"}`}>
          Tony&rsquo;s <span className="text-brand-orange">RC</span>
        </span>
        <span className="block text-[9px] font-bold tracking-[0.2em] text-[#8fc2ff]">RC AIRPLANES</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/vliegtuigen?q=${encodeURIComponent(query)}` : "/vliegtuigen");
    setOpen(false);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40">
      {/* Bovenste donkerblauwe balk */}
      <div className="bg-navy-950 text-white">
        <div className="container flex items-center gap-4 py-2.5">
          <button
            className="grid h-10 w-10 place-items-center rounded-md hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Logo />

          <ul className="ml-4 hidden flex-1 items-center gap-5 xl:flex">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-1.5 text-[12px] text-white/85">
                <t.icon className="h-4 w-4 text-[#8fc2ff]" aria-hidden />
                {t.label}
              </li>
            ))}
          </ul>

          <form onSubmit={submitSearch} className="ml-auto hidden items-center md:flex" role="search">
            <div className="flex overflow-hidden rounded-btn bg-white">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Zoek modellen, onderdelen of merken…"
                aria-label="Zoeken"
                className="w-56 px-3 py-2 text-sm text-ink outline-none lg:w-72"
              />
              <button type="submit" className="bg-brand-orange px-3 text-white" aria-label="Zoeken">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          <Link
            href="/winkelmand"
            className="relative ml-2 grid h-10 w-10 place-items-center rounded-md hover:bg-white/10"
            aria-label={`Winkelmand, ${count} artikelen`}
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-brand-orange px-1 text-[11px] font-bold">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Hoofdnavigatie (desktop) */}
      <nav className="hidden border-b border-line bg-white lg:block" aria-label="Hoofdnavigatie">
        <div className="container flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-2 px-3 py-3 text-sm font-semibold ${
                isActive(item.href)
                  ? "border-brand-orange text-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobiel menu */}
      {open && (
        <div className="border-b border-line bg-white lg:hidden">
          <div className="container py-3">
            <form onSubmit={submitSearch} className="mb-3 flex overflow-hidden rounded-btn border border-line" role="search">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Zoek modellen, onderdelen of merken…"
                aria-label="Zoeken"
                className="w-full px-3 py-2.5 text-sm outline-none"
              />
              <button type="submit" className="bg-brand-orange px-4 text-white" aria-label="Zoeken">
                <Search className="h-4 w-4" />
              </button>
            </form>
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-2.5 text-[15px] font-semibold ${
                      isActive(item.href) ? "bg-blue-100 text-navy-900" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
