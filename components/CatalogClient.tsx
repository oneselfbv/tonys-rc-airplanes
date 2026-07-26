"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { PRODUCTS, categoryCounts } from "@/lib/products";
import type { Category, SkillLevel, PowerType } from "@/lib/types";
import {
  Filters, SortKey, WINGSPAN_OPTIONS,
  filtersFromParams, paramsFromFilters, applyFilters, activeFilterCount,
} from "@/lib/catalog";
import { useUI } from "@/lib/i18n";
import ProductCard from "./ProductCard";
import PlaneImage from "./PlaneImage";
import { EmptyState, Button } from "./ui";

const LEVEL_KEYS: SkillLevel[] = ["beginner", "advanced", "expert"];
const POWER_KEYS: PowerType[] = ["electric", "fuel"];
const SORT_KEYS: SortKey[] = ["populair", "prijs-op", "prijs-af", "nieuwste", "snelst"];
const FUL_KEYS = ["own_stock", "wholesaler", "supplier_direct"] as const;

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details open className="border-b border-line py-3">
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
  const t = useUI();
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
  const setFul = (ft: "own_stock" | "wholesaler" | "supplier_direct") => update({ ...filters, fulfillment: toggle(filters.fulfillment, ft) });
  const setSort = (s: SortKey) => update({ ...filters, sort: s });
  const clearAll = () => router.push("/vliegtuigen", { scroll: false });

  const catVariant = (c: Category) =>
    c === "warbirds" ? "warbird" : c === "gliders" ? "glider" : c === "stunt-3d" ? "stunt" : c === "scale" ? "scale" : "trainer";

  const chips: { label: string; onRemove: () => void }[] = [
    ...filters.categories.map((c) => ({ label: t.cat[c], onRemove: () => setCategory(c) })),
    ...filters.levels.map((l) => ({ label: t.level[l], onRemove: () => setLevel(l) })),
    ...filters.wingspan.map((w) => ({ label: t.wingspanOpt[w], onRemove: () => setWing(w) })),
    ...filters.power.map((p) => ({ label: t.power[p], onRemove: () => setPower(p) })),
    ...filters.fulfillment.map((ft) => ({ label: t.ful[ft].badge, onRemove: () => setFul(ft) })),
    ...(filters.q ? [{ label: t.catalog.searchChip(filters.q), onRemove: () => update({ ...filters, q: undefined }) }] : []),
  ];

  const Sidebar = (
    <div>
      <FilterGroup title={t.catalog.gCat}>
        <Check checked={filters.categories.length === 0} onChange={() => update({ ...filters, categories: [] })} label={t.catalog.allPlanes} count={PRODUCTS.length} />
        {counts.map((c) => (
          <Check key={c.category} checked={filters.categories.includes(c.category)} onChange={() => setCategory(c.category)} label={t.cat[c.category]} count={c.count} />
        ))}
      </FilterGroup>
      <FilterGroup title={t.catalog.gLevel}>
        {LEVEL_KEYS.map((l) => (
          <Check key={l} checked={filters.levels.includes(l)} onChange={() => setLevel(l)} label={t.level[l]} count={PRODUCTS.filter((p) => p.skillLevel === l).length} />
        ))}
      </FilterGroup>
      <FilterGroup title={t.catalog.gWing}>
        {WINGSPAN_OPTIONS.map((w) => (
          <Check key={w.key} checked={filters.wingspan.includes(w.key)} onChange={() => setWing(w.key)} label={t.wingspanOpt[w.key]} count={PRODUCTS.filter((p) => w.test(p.wingspanMm)).length} />
        ))}
      </FilterGroup>
      <FilterGroup title={t.catalog.gPower}>
        {POWER_KEYS.map((p) => (
          <Check key={p} checked={filters.power.includes(p)} onChange={() => setPower(p)} label={t.power[p]} count={PRODUCTS.filter((x) => x.powerType === p).length} />
        ))}
      </FilterGroup>
      <FilterGroup title={t.catalog.gFul}>
        {FUL_KEYS.map((ft) => (
          <Check key={ft} checked={filters.fulfillment.includes(ft)} onChange={() => setFul(ft)} label={t.ful[ft].customer} count={PRODUCTS.filter((p) => p.fulfillment.type === ft).length} />
        ))}
      </FilterGroup>
      <FilterGroup title={t.catalog.gPrice}>
        <div className="flex items-center gap-2">
          <input type="number" inputMode="numeric" placeholder="€ 49" defaultValue={filters.minPrice ?? ""} aria-label="min"
            onBlur={(e) => update({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full rounded-btn border border-line px-2 py-1.5 text-sm outline-none focus:border-navy-700" />
          <span className="text-ink-soft">–</span>
          <input type="number" inputMode="numeric" placeholder="€ 799" defaultValue={filters.maxPrice ?? ""} aria-label="max"
            onBlur={(e) => update({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full rounded-btn border border-line px-2 py-1.5 text-sm outline-none focus:border-navy-700" />
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <div className="container py-6">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1 className="font-head text-3xl font-bold text-ink">{t.catalog.title}</h1>
          <p className="text-ink-soft">{t.catalog.subtitle}</p>
        </div>
        <span className="hidden text-sm text-ink-soft sm:block">{t.catalog.models(PRODUCTS.length)}</span>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {counts.map((c) => {
          const active = filters.categories.includes(c.category);
          return (
            <button key={c.category} onClick={() => setCategory(c.category)}
              className={`overflow-hidden rounded-card border bg-surface text-left shadow-card transition-shadow hover:shadow-cardhover ${active ? "border-brand-orange" : "border-line"}`}>
              <PlaneImage variant={catVariant(c.category)} />
              <div className="p-2">
                <div className="text-[13px] font-semibold text-ink">{t.cat[c.category]}</div>
                <div className="text-[11px] text-ink-soft">{t.catalog.models(c.count)}</div>
              </div>
            </button>
          );
        })}
        <Link href="/onderdelen" className="flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-cardhover">
          <PlaneImage variant="parts" />
          <div className="p-2">
            <div className="text-[13px] font-semibold text-ink">{t.catalog.partsTile}</div>
            <div className="text-[11px] text-ink-soft">{t.catalog.partsSub}</div>
          </div>
        </Link>
      </div>

      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
        <aside className="hidden lg:block">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-head text-lg font-bold text-ink">{t.catalog.filters}</span>
            {activeCount > 0 && <button onClick={clearAll} className="text-xs font-semibold text-brand-orange hover:underline">{t.catalog.clear}</button>}
          </div>
          {Sidebar}
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <button onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-btn border border-line bg-surface px-3 py-2 text-sm font-semibold lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> {t.catalog.filters} {activeCount > 0 && <span className="rounded-full bg-brand-orange px-1.5 text-xs text-white">{activeCount}</span>}
            </button>
            <span className="hidden text-sm text-ink-soft sm:block">{t.catalog.results(results.length)}</span>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="text-ink-soft">{t.catalog.sortBy}</span>
              <select value={filters.sort} onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-btn border border-line bg-surface px-2 py-1.5 font-semibold outline-none focus:border-navy-700">
                {SORT_KEYS.map((s) => <option key={s} value={s}>{t.sort[s]}</option>)}
              </select>
            </label>
          </div>

          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {chips.map((c, i) => (
                <button key={i} onClick={c.onRemove} className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-navy-800 hover:bg-navy-700 hover:text-white">
                  {c.label} <X className="h-3 w-3" />
                </button>
              ))}
              <button onClick={clearAll} className="text-xs font-semibold text-ink-soft hover:text-ink underline">{t.catalog.clearAll}</button>
            </div>
          )}

          {results.length === 0 ? (
            <EmptyState title={t.catalog.emptyTitle} description={t.catalog.emptyText}
              action={<Button variant="secondary" onClick={clearAll}>{t.catalog.filters}</Button>} />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.catalog.filters}>
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-surface">
            <div className="flex items-center justify-between border-b border-line p-4">
              <span className="font-head text-lg font-bold">{t.catalog.filters}</span>
              <button onClick={() => setDrawerOpen(false)} aria-label="X" className="grid h-9 w-9 place-items-center rounded-md hover:bg-blue-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-4">{Sidebar}</div>
            <div className="flex gap-2 border-t border-line p-4">
              <Button variant="secondary" className="flex-1" onClick={clearAll}>{t.catalog.clear}</Button>
              <Button className="flex-1" onClick={() => setDrawerOpen(false)}>{t.catalog.show(results.length)}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
