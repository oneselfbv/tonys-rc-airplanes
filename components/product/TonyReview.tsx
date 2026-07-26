"use client";

import React from "react";
import { Plane, Info } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatWingspan } from "@/lib/format";
import { useUI, useLang } from "@/lib/i18n";
import { localizeProduct } from "@/lib/content-de";

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 text-sm text-ink-soft">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-soft">
        <div className="h-full rounded-full bg-brand-orange" style={{ width: `${value * 10}%` }} />
      </div>
      <span className="w-10 text-right text-sm font-semibold text-ink">{value}/10</span>
    </div>
  );
}

export default function TonyReview({ product }: { product: Product }) {
  const t = useUI();
  const { lang } = useLang();
  const loc = localizeProduct(product, lang);

  if (product.testedByTony && loc.tonyReview) {
    const r = loc.tonyReview;
    return (
      <section className="rounded-card border border-line bg-surface p-5">
        <div className="grid gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-white">
                <Plane className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="font-head text-xl font-bold text-ink">{t.product.tonyTitle}</h2>
            </div>
            <p className="mt-3 max-w-xl text-[15px] italic text-ink">&ldquo;{r.summary}&rdquo;</p>

            <div className="mt-5 max-w-md space-y-2">
              <ScoreBar label={t.product.stability} value={r.stability} />
              <ScoreBar label={t.product.speed} value={r.speed} />
              <ScoreBar label={t.product.agility} value={r.agility} />
              <ScoreBar label={t.product.durability} value={r.durability} />
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
              <div><dt className="text-ink-soft">{t.product.niveau}</dt><dd className="font-semibold text-ink">{t.level[product.skillLevel]}</dd></div>
              <div><dt className="text-ink-soft">{t.product.vliegtijd}</dt><dd className="font-semibold text-ink">{product.flightTimeMin ? `± ${product.flightTimeMin} min` : "—"}</dd></div>
              <div><dt className="text-ink-soft">{t.product.bouwvorm}</dt><dd className="font-semibold text-ink">{product.buildType}</dd></div>
              <div><dt className="text-ink-soft">{t.product.spanwijdte}</dt><dd className="font-semibold text-ink">{formatWingspan(product.wingspanMm)}</dd></div>
            </dl>
          </div>

          <div className="flex flex-row items-center gap-4 md:flex-col md:justify-center md:border-l md:border-line md:pl-6">
            <div className="text-center">
              <div className="font-head text-3xl font-bold text-ink">{r.overall.toFixed(1)}</div>
              <div className="text-xs text-ink-soft">{t.product.outOf}</div>
            </div>
            <div className="text-sm">
              <p className="text-ink-soft">{t.product.strongPoint}</p>
              <p className="font-semibold text-ink">{r.strongPoint}</p>
              <p className="mt-2 text-ink-soft">{t.product.watchOut}</p>
              <p className="font-semibold text-ink">{r.watchOut}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-card border border-line bg-surface-soft p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 text-navy-800">
          <Info className="h-5 w-5" aria-hidden />
        </span>
        <h2 className="font-head text-lg font-bold text-ink">{t.product.summaryTitle}</h2>
      </div>
      <p className="mt-3 max-w-2xl text-sm text-ink-soft">{t.product.notTested}{loc.description}</p>
    </section>
  );
}
