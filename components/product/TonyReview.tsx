import React from "react";
import { Plane, Info } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatWingspan } from "@/lib/format";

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

const LEVEL_LABEL: Record<string, string> = { beginner: "Beginner", advanced: "Gevorderd", expert: "Expert" };

export default function TonyReview({ product }: { product: Product }) {
  if (product.testedByTony && product.tonyReview) {
    const r = product.tonyReview;
    return (
      <section className="rounded-card border border-line bg-surface p-5">
        <div className="grid gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-white">
                <Plane className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="font-head text-xl font-bold text-ink">Tony&rsquo;s oordeel</h2>
            </div>
            <p className="mt-3 max-w-xl text-[15px] italic text-ink">&ldquo;{r.summary}&rdquo;</p>

            <div className="mt-5 max-w-md space-y-2">
              <ScoreBar label="Stabiliteit" value={r.stability} />
              <ScoreBar label="Snelheid" value={r.speed} />
              <ScoreBar label="Wendbaarheid" value={r.agility} />
              <ScoreBar label="Duurzaamheid" value={r.durability} />
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
              <div><dt className="text-ink-soft">Niveau</dt><dd className="font-semibold text-ink">{LEVEL_LABEL[product.skillLevel]}</dd></div>
              <div><dt className="text-ink-soft">Vliegtijd</dt><dd className="font-semibold text-ink">{product.flightTimeMin ? `± ${product.flightTimeMin} min` : "—"}</dd></div>
              <div><dt className="text-ink-soft">Bouwvorm</dt><dd className="font-semibold text-ink">{product.buildType}</dd></div>
              <div><dt className="text-ink-soft">Spanwijdte</dt><dd className="font-semibold text-ink">{formatWingspan(product.wingspanMm)}</dd></div>
            </dl>
          </div>

          <div className="flex flex-row items-center gap-4 md:flex-col md:justify-center md:border-l md:border-line md:pl-6">
            <div className="text-center">
              <div className="font-head text-3xl font-bold text-ink">{r.overall.toFixed(1)}</div>
              <div className="text-xs text-ink-soft">van de 10</div>
            </div>
            <div className="text-sm">
              <p className="text-ink-soft">Sterkste punt</p>
              <p className="font-semibold text-ink">{r.strongPoint}</p>
              <p className="mt-2 text-ink-soft">Aandachtspunt</p>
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
        <h2 className="font-head text-lg font-bold text-ink">Onze productsamenvatting</h2>
      </div>
      <p className="mt-3 max-w-2xl text-sm text-ink-soft">
        Tony heeft dit model nog niet zelf getest. Deze samenvatting is gebaseerd op de
        productspecificaties en informatie van de leverancier: {product.description}
      </p>
    </section>
  );
}
