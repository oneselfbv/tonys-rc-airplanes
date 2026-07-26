"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, Info, Package, Truck, PackageOpen } from "lucide-react";
import { useCart, groupCart } from "@/lib/cart";
import { FULFILLMENT } from "@/lib/fulfillment";
import { getAnyItemById } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import PlaneImage from "@/components/PlaneImage";
import { Button, EmptyState } from "@/components/ui";
import type { FulfillmentType } from "@/lib/types";
import { useUI, useLang } from "@/lib/i18n";
import { localizeItemName } from "@/lib/content-de";

const GROUP_ICON: Record<FulfillmentType, typeof Package> = {
  own_stock: Package, wholesaler: Truck, supplier_direct: PackageOpen,
};

export default function CartPage() {
  const { lines, setQty, remove, ready, count } = useCart();
  const t = useUI();
  const { lang } = useLang();
  const { groups, total, itemCount } = groupCart(lines);

  if (!ready) return <div className="container py-16 text-center text-ink-soft">…</div>;

  if (count === 0) {
    return (
      <div className="container py-12">
        <h1 className="mb-6 font-head text-3xl font-bold text-ink">{t.cartPage.title}</h1>
        <EmptyState title={t.cartPage.emptyTitle} description={t.cartPage.emptyText} action={<Button href="/vliegtuigen">{t.cartPage.emptyCta}</Button>} />
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="mb-2 font-head text-3xl font-bold text-ink">{t.cartPage.title}</h1>
      <p className="mb-6 flex items-center gap-2 text-sm text-ink-soft"><Info className="h-4 w-4" /> {t.cartPage.multi}</p>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {groups.map((g, gi) => {
            const style = FULFILLMENT[g.type];
            const Icon = GROUP_ICON[g.type];
            const sample = getAnyItemById(g.items[0].id);
            const days = sample ? t.delivery(sample.fulfillment.estimatedDeliveryMinDays, sample.fulfillment.estimatedDeliveryMaxDays) : "";
            return (
              <div key={g.type} className="overflow-hidden rounded-card border border-line">
                <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-soft px-4 py-3">
                  <span className={`inline-flex items-center gap-2 text-sm font-bold ${style.textClass}`}>
                    <Icon className="h-4 w-4" /> {t.cartPage.shipment(gi + 1)} {t.ful[g.type].customer}
                  </span>
                  <span className="text-xs text-ink-soft">{days}</span>
                </div>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.id} className="flex gap-4 border-b border-line p-4 last:border-0">
                      <div className="w-20 shrink-0 overflow-hidden rounded-lg border border-line"><PlaneImage variant={it.image} /></div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            {it.slug ? (
                              <Link href={`/vliegtuigen/${it.slug}`} className="font-semibold text-ink hover:text-navy-800">{localizeItemName(it.name, lang)}</Link>
                            ) : (
                              <span className="font-semibold text-ink">{localizeItemName(it.name, lang)}</span>
                            )}
                            <p className="text-sm text-ink-soft">{formatPrice(it.price)}</p>
                          </div>
                          <button onClick={() => remove(it.id)} aria-label={t.cartPage.remove} className="text-ink-soft hover:text-danger"><Trash2 className="h-4 w-4" /></button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center rounded-btn border border-line">
                            <button onClick={() => setQty(it.id, it.qty - 1)} aria-label="-" className="grid h-9 w-9 place-items-center text-ink-soft hover:text-ink"><Minus className="h-4 w-4" /></button>
                            <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                            <button onClick={() => setQty(it.id, it.qty + 1)} aria-label="+" className="grid h-9 w-9 place-items-center text-ink-soft hover:text-ink"><Plus className="h-4 w-4" /></button>
                          </div>
                          <span className="font-semibold text-ink">{formatPrice(it.price * it.qty)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between bg-surface-soft px-4 py-2 text-sm">
                  <span className="text-ink-soft">{t.cartPage.subtotal(gi + 1)}</span>
                  <span className="font-semibold text-ink">{formatPrice(g.subtotal)}</span>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:sticky lg:top-32 h-fit rounded-card border border-line bg-surface p-5 shadow-card">
          <h2 className="font-head text-lg font-bold text-ink">{t.cartPage.overview}</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink-soft">{t.cartPage.items(itemCount)}</dt><dd className="text-ink">{formatPrice(total)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-soft">{t.cartPage.shipping}</dt><dd className="text-ink-soft">{t.cartPage.tbd}</dd></div>
          </dl>
          <div className="mt-3 flex justify-between border-t border-line pt-3">
            <span className="font-head text-lg font-bold text-ink">{t.cartPage.total}</span>
            <span className="font-head text-lg font-bold text-ink">{formatPrice(total)}</span>
          </div>
          <p className="mt-1 text-xs text-ink-soft">{t.cartPage.inclNote}</p>
          <Button className="mt-4 w-full" size="lg" href="#">{t.cartPage.checkout}</Button>
          <p className="mt-2 text-center text-xs text-ink-soft">{t.cartPage.checkoutNote}</p>
          <Link href="/vliegtuigen" className="mt-3 block text-center text-sm font-semibold text-brand-orange hover:underline">{t.cartPage.continue}</Link>
        </aside>
      </div>
    </div>
  );
}
