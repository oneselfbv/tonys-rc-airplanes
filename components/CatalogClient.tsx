"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { PRODUCTS, CATEGORY_LABELS, categoryCounts } from "@/lib/products";
import type { Category, SkillLevel, PowerType } from "@/lib/types";
import {
  Filters, SortKey, EMPTY_FILTERS, WINGSPAN_OPTIONS, PRICE_MIN, PRICE_MAX,
  filtersFromParams, paramsFromFilters, applyFilters, activeFilterCount,
} from "@/lib/catalog";
import { FULFILLMENT } from "@/lib/fulfillment";
import ProductCard from "./ProductCard";
import PlaneImage from "./PlaneImage";
import { EmptyState, Button } from "./ui";

const LEVELS: { key: SkillLevel; label: string }[] = [
  { key: "beginner", label: "Beginner" }, { key: "advanced", label: "Gevorderd" }, { key: "expert", label: "Expert" },
];
const POWER: { key: PowerType; label: string }[] = [
  { key: "electric", label: "Elektrisch" }, { key: "fuel", label: "Brandstof" },
];
const SORTS: { key: SortKey; label: string }[] = [
  { key: "populair", label: "Populair" }, { key: "prijs-op", label: "Prijs laag–hoog" },
  { key: "prijs-af", label: "Prijs hoog–laag" }, { key: "nieuwste", label: "Nieuwste" },
  { key: "snelst", label: "Snelst leverbaar" },
];

function FilterGroup({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="border-b border-line py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-bold uppercase tracking-wide text-ink-soft">
        {title}
        <ChevronDown className="h-4 w-4 text-ink-soft" />
      </summary>
      <div className="mt-3 space-y-2">{children}</div>
    </details>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded border-line text-brand-orange focus:ring-navy-700" />
      <span className="flex-1">{label}</span>
      {count != null && <span className="text-xs text-ink-soft">{count}</span>}
    </label>
  );
}

export default function CatalogClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const filters = filtersFromParams(new URLSearchParams(sp.toString()));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const results = useMemo(() => applyFilters(PRODUCTS, filters), [filters]);
  const counts = useMemo(() => categoryCounts(), []);
  const activeCount = activeFilterCount(filters);

  const update = (next: Filters) => {
    const qs = paramsFromFilters(next).toString();
    router.push(qs ? `/vliegtuigen?${qs}` : "/vliegtuigen", { scroll: false });
  };
  const toggle = <T,>(arr: T[], v: T): T[] => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const setCategory = (c: Category) => update({ ...filters, categories: toggle(filters.categories, c) });
  const setLevel = (l: SkillLevel) => update({ ...filters, levels: toggle(filters.levels, l) });
  const setPower = (p: PowerType) => update({ ...filters, power: toggle(filters.power, p) });
  const setWing = (w: string) => update({ ...filters, wingspan: toggle(filters.wingspan, w) });
  const setFul = (t: "own_stock" | "wholesaler" | "supplier_direct") => update({ ...filters, fulfillment: toggle(filters.fulfillment, t) });
  const setSort = (s: SortKey) => update({ ...filters, sort: s });
  const clearAll = () => router.push("/vliegtuigen", { scroll: false });

  const chips: { label: string; onRemove: () => void }[] = [
    ...filters.categories.map((c) => ({ label: CATEGORY_LABELS[c], onRemove: () => setCategory(c) })),
    ...filters.levels.map((l) => ({ label: LEVELS.find((x) => x.key === l)!.label, onRemove: () => setLevel(l) })),
    ...filters.wingspan.map((w) => ({ label: WINGSPAN_OPTIONS.find((x) => x.key === w)!.label, onRemove: () => setWing(w) })),
    ...filters.power.map((p) => ({ label: POWER.find((x) => x.key === p)!.label, onRemove: () => setPower(p) })),
    ...filters.fulfillment.map((t) => ({ label: FULFILLMENT[t].badgeLabel, onRemove: () => setFul(t) })),
    ...(filters.q ? [{ label: `Zoek: "${filters.q}"`, onRemove: () => update({ ...filters, q: undefined }) }] : []),
  ];

  const Sidebar = (
    <div>
      <FilterGroup title="Categorie">
        <Check checked={filters.categories.length === 0} onChange={() => update({ ...filters, categories: [] })} label="Alle vliegtuigen" count={PRODUCTS.length} />
        {counts.map((c) => (
          <Check key={c.category} checked={filters.categories.includes(c.category)} onChange={() => setCategory(c.category)} label={CATEGORY_LABELS[c.category]} count={c.count} />
        ))}
      </FilterGroup>
      <FilterGroup title="Ervaring">
        {LEVELS.map((l) => (
          <Check key={l.key} checked={filters.levels.includes(l.key)} onChange={() => setLevel(l.key)} label={l.label}
            count={PRODUCTS.filter((p) => p.skillLevel === l.key).length} />
        ))}
      </FilterGroup>
      <FilterGroup title="Spanwijdte">
        {WINGSPAN_OPTIONS.map((w) => (
          <Check key={w.key} checked={filters.wingspan.includes(w.key)} onChange={() => setWing(w.key)} label={w.label}
            count={PRODUCTS.filter((p) => w.test(p.wingspanMm)).length} />
        ))}
      </FilterGroup>
      <FilterGroup title="Aandrijving">
        {POWER.map((p) => (
          <Check key={p.key} checked={filters.power.includes(p.key)} onChange={() => setPower(p.key)} label={p.label}
            count={PRODUCTS.filter((x) => x.powerType === p.key).length} />
        ))}
      </FilterGroup>
      <FilterGroup title="Levering">
        {(["own_stock", "wholesaler", "supplier_direct"] as const).map((t) => (
          <Check key={t} checked={filters.fulfillment.includes(t)} onChange={() => setFul(t)} label={FULFILLMENT[t].customerLabel}
            count={PRODUCTS.filter((p) => p.fulfillment.type === t).length} />
        ))}
      </FilterGroup>
      <FilterGroup title="Prijs">
        <div className="flex items-center gap-2">
          <input type="number" inputMode="numeric" placeholder={`€ ${PRICE_MIN}`} defaultValue={filters.minPrice ?? ""} aria-label="Minimumprijs"
            onBlur={(e) => update({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full rounded-btn border border-line px-2 py-1.5 text-sm outline-none focus:border-navy-700" />
          <span className="text-ink-soft">–</span>
          <input type="number" inputMode="numeric" placeholder={`€ ${PRICE_MAX}`} defaultValue={filters.maxPrice ?? ""} aria-label="Maximumprijs"
            onBlur={(e) => update({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full rounded-btn border border-line px-2 py-1.5 text-sm outline-none focus:border-navy-700" />
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <div className="container py-6">
      {/* Intro */}
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1 className="font-head text-3xl font-bold text-ink">Vliegtuigen</h1>
          <p className="text-ink-soft">Voor elke piloot het perfecte model.</p>
        </div>
        <span className="hidden text-sm text-ink-soft sm:block">{PRODUCTS.length} modellen</span>
      </div>

      {/* Categorietegels */}
      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {counts.map((c) => {
          const active = filters.categories.includes(c.category);
          return (
            <button key={c.category} onClick={() => setCategory(c.category)}
              className={`overflow-hidden rounded-card border bg-surface text-left shadow-card transition-shadow hover:shadow-cardhover ${active ? "border-brand-orange" : "border-line"}`}>
              <PlaneImage variant={
                c.category === "warbirds" ? "warbird" : c.category === "gliders" ? "glider" :
                c.category === "stunt-3d" ? "stunt" : c.category === "scale" ? "scale" : "trainer"
              } />
              <div className="p-2">
                <div className="text-[13px] font-semibold text-ink">{CATEGORY_LABELS[c.category]}</div>
                <div className="text-[11px] text-ink-soft">{c.count} modellen</div>
              </div>
            </button>
          );
        })}
        <Link href="/onderdelen" className="flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-cardhover">
          <PlaneImage variant="parts" />
          <div className="p-2">
            <div className="text-[13px] font-semibold text-ink">Reserveonderdelen</div>
            <div className="text-[11px] text-ink-soft">Bekijk onderdelen</div>
          </div>
        </Link>
      </div>

      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
        {/* Desktop-filters */}
        <aside className="hidden lg:block">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-head text-lg font-bold text-ink">Filters</span>
            {activeCount > 0 && <button onClick={clearAll} className="text-xs font-semibold text-brand-orange hover:underline">Wissen</button>}
          </div>
          {Sidebar}
        </aside>

        <div>
          {/* Balk: mobiele filter-knop + sorteren */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <button onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-btn border border-line bg-surface px-3 py-2 text-sm font-semibold lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> Filters {activeCount > 0 && <span className="rounded-full bg-brand-orange px-1.5 text-xs text-white">{activeCount}</span>}
            </button>
            <span className="hidden text-sm text-ink-soft sm:block">{results.length} resultaten</span>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="text-ink-soft">Sorteer op:</span>
              <select value={filters.sort} onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-btn border border-line bg-surface px-2 py-1.5 font-semibold outline-none focus:border-navy-700">
                {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </label>
          </div>

          {/* Actieve filters als chips */}
          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {chips.map((c, i) => (
                <button key={i} onClick={c.onRemove} className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-navy-800 hover:bg-navy-700 hover:text-white">
                  {c.label} <X className="h-3 w-3" />
                </button>
              ))}
              <button onClick={clearAll} className="text-xs font-semibold text-ink-soft hover:text-ink underline">Alles wissen</button>
            </div>
          )}

          {/* Grid */}
          {results.length === 0 ? (
            <EmptyState title="Geen modellen gevonden" description="Pas je filters aan of wis ze om meer resultaten te zien."
              action={<Button variant="secondary" onClick={clearAll}>Filters wissen</Button>} />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobiele filter-drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-surface">
            <div className="flex items-center justify-between border-b border-line p-4">
              <span className="font-head text-lg font-bold">Filters</span>
              <button onClick={() => setDrawerOpen(false)} aria-label="Sluiten" className="grid h-9 w-9 place-items-center rounded-md hover:bg-blue-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-4">{Sidebar}</div>
            <div className="flex gap-2 border-t border-line p-4">
              <Button variant="secondary" className="flex-1" onClick={clearAll}>Wissen</Button>
              <Button className="flex-1" onClick={() => setDrawerOpen(false)}>Toon {results.length} resultaten</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
