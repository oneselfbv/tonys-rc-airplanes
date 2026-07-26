"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, ShoppingCart, ShieldCheck, Package, Users, CalendarClock, Plane } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useUI, useLang, LANGS } from "@/lib/i18n";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tony's RC Airplanes home">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#39a0ff] to-navy-700">
        <Plane className="h-5 w-5 text-white" aria-hidden />
      </span>
      <span className="leading-none">
        <span className="block font-head text-lg font-bold text-white">
          Tony&rsquo;s <span className="text-brand-orange">RC</span>
        </span>
        <span className="block text-[9px] font-bold tracking-[0.2em] text-[#8fc2ff]">RC AIRPLANES</span>
      </span>
    </Link>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Taal / Sprache">
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase ${
            lang === l ? "bg-white text-navy-950" : "text-white/70 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const t = useUI();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const NAV = [
    { href: "/vliegtuigen", label: t.nav.vliegtuigen },
    { href: "/onderdelen", label: t.nav.onderdelen },
    { href: "/accus-elektronica", label: t.nav.accus },
    { href: "/accessoires", label: t.nav.accessoires },
    { href: "/merken", label: t.nav.merken },
    { href: "/aanbiedingen", label: t.nav.aanbiedingen },
    { href: "/keuzehulp", label: t.nav.kieshulp },
    { href: "/over-tony", label: t.nav.overTony },
  ];
  const TRUST = [
    { icon: Package, label: t.trust.voorraad },
    { icon: ShieldCheck, label: t.trust.getest },
    { icon: Users, label: t.trust.hulp },
    { icon: CalendarClock, label: t.trust.bedenktijd },
  ];

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/vliegtuigen?q=${encodeURIComponent(query)}` : "/vliegtuigen");
    setOpen(false);
  };
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40">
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
            {TRUST.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5 text-[12px] text-white/85">
                <item.icon className="h-4 w-4 text-[#8fc2ff]" aria-hidden />
                {item.label}
              </li>
            ))}
          </ul>

          <form onSubmit={submitSearch} className="ml-auto hidden items-center md:flex" role="search">
            <div className="flex overflow-hidden rounded-btn bg-white">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.search}
                aria-label="Zoeken"
                className="w-56 px-3 py-2 text-sm text-ink outline-none lg:w-72"
              />
              <button type="submit" className="bg-brand-orange px-3 text-white" aria-label="Zoeken">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="ml-2 hidden md:block"><LangSwitch /></div>

          <Link
            href="/winkelmand"
            className="relative ml-2 grid h-10 w-10 place-items-center rounded-md hover:bg-white/10"
            aria-label={`${t.cart}, ${count}`}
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

      <nav className="hidden border-b border-line bg-white lg:block" aria-label="Hoofdnavigatie">
        <div className="container flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-2 px-3 py-3 text-sm font-semibold ${
                isActive(item.href) ? "border-brand-orange text-ink" : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <div className="border-b border-line bg-white lg:hidden">
          <div className="container py-3">
            <div className="mb-3 flex justify-between">
              <form onSubmit={submitSearch} className="flex flex-1 overflow-hidden rounded-btn border border-line" role="search">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t.search}
                  aria-label="Zoeken"
                  className="w-full px-3 py-2.5 text-sm outline-none"
                />
                <button type="submit" className="bg-brand-orange px-4 text-white" aria-label="Zoeken">
                  <Search className="h-4 w-4" />
                </button>
              </form>
              <div className="ml-3 flex items-center rounded-btn bg-navy-950 px-1"><LangSwitch /></div>
            </div>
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
