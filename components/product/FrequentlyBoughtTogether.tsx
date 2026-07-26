"use client";

import React, { useState } from "react";
import { Plus, Check } from "lucide-react";
import PlaneImage from "../PlaneImage";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import type { Accessory } from "@/lib/products";
import { useUI, useLang } from "@/lib/i18n";
import { localizeAccessory } from "@/lib/content-de";
import { Button } from "../ui";

export default function FrequentlyBoughtTogether({ accessories }: { accessories: Accessory[] }) {
  const { add } = useCart();
  const t = useUI();
  const { lang } = useLang();
  const [selected, setSelected] = useState<string[]>([]);

  if (accessories.length === 0) return null;
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const total = accessories.filter((a) => selected.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
  const addSelected = () => { selected.forEach((id) => add(id)); setSelected([]); };

  return (
    <div>
      <h2 className="mb-3 font-head text-lg font-bold text-ink">{t.product.fbt}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {accessories.map((a) => {
          const on = selected.includes(a.id);
          return (
            <div key={a.id} className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
              <PlaneImage variant={a.image} />
              <div className="flex flex-1 flex-col p-3">
                <p className="text-[13px] font-semibold text-ink">{localizeAccessory(a, lang)}</p>
                <p className="mt-1 text-sm font-bold text-ink">{formatPrice(a.price)}</p>
                <button
                  onClick={() => toggle(a.id)}
                  aria-pressed={on}
                  className={`mt-2 inline-flex items-center justify-center gap-1 rounded-btn px-2 py-1.5 text-xs font-semibold ${on ? "bg-stock-100 text-stock-600" : "border border-line text-ink hover:bg-blue-100"}`}
                >
                  {on ? <><Check className="h-3.5 w-3.5" /> {t.product.chosen}</> : <><Plus className="h-3.5 w-3.5" /> {t.product.add}</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {selected.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface-soft p-4">
          <span className="text-sm text-ink-soft">{t.product.fbtSelected(selected.length)} <strong className="text-ink">{formatPrice(total)}</strong></span>
          <Button onClick={addSelected} size="sm">{t.product.addToCart}</Button>
        </div>
      )}
    </div>
  );
}
