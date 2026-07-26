"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import type { Product } from "@/lib/types";
import type { Accessory } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { useUI, useLang } from "@/lib/i18n";
import { localizeProduct } from "@/lib/content-de";
import { FulfillmentStatus } from "@/components/FulfillmentBadge";
import ProductGallery from "./ProductGallery";
import AddToCart from "./AddToCart";
import TrustRow from "./TrustRow";
import TonyReview from "./TonyReview";
import FulfillmentInfoCard from "./FulfillmentInfoCard";
import ProductVideo from "./ProductVideo";
import ProductSpecs from "./ProductSpecs";
import BoxContents from "./BoxContents";
import FrequentlyBoughtTogether from "./FrequentlyBoughtTogether";
import ProductCard from "@/components/ProductCard";

export default function ProductView({
  product, accessories, related,
}: { product: Product; accessories: Accessory[]; related: Product[] }) {
  const t = useUI();
  const { lang } = useLang();
  const loc = localizeProduct(product, lang);

  return (
    <div className="container py-6">
      <nav className="mb-4 text-sm text-ink-soft" aria-label="Kruimelpad">
        <Link href="/" className="hover:text-ink">Home</Link> ›{" "}
        <Link href="/vliegtuigen" className="hover:text-ink">{t.nav.vliegtuigen}</Link> ›{" "}
        <Link href={`/vliegtuigen?categorie=${product.category}`} className="hover:text-ink">{t.cat[product.category]}</Link> ›{" "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} hasVideo={!!product.video} />

        <div>
          <h1 className="font-head text-2xl font-bold text-ink md:text-3xl">{product.name}</h1>
          <p className="mt-1 text-ink-soft">{loc.shortDescription} · {product.buildType}</p>

          <div className="mt-4 font-head text-3xl font-bold text-ink">{formatPrice(product.price)}</div>
          <p className="text-xs text-ink-soft">{product.vatIncluded ? t.product.inclVat : t.product.exclVat} · {t.product.exclShip}</p>

          <div className="mt-3">
            <FulfillmentStatus info={product.fulfillment} />
            <p className="mt-1 text-sm text-ink-soft">
              {t.product.expected} {t.delivery(product.fulfillment.estimatedDeliveryMinDays, product.fulfillment.estimatedDeliveryMaxDays)}
            </p>
          </div>

          <div className="mt-5">
            <AddToCart productId={product.id} />
          </div>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {loc.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-stock-600" aria-hidden /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6"><TrustRow fulfillment={product.fulfillment} /></div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <TonyReview product={product} />
        <FulfillmentInfoCard info={product.fulfillment} />
      </div>

      {product.video && (
        <div className="mt-8">
          <ProductVideo url={product.video.url} poster={product.video.poster} title={product.name} />
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-head text-lg font-bold text-ink">{t.product.specs}</h2>
          <ProductSpecs product={product} />
        </div>
        <div>
          <h2 className="mb-3 font-head text-lg font-bold text-ink">{t.product.inBox}</h2>
          <BoxContents items={loc.boxContents} />
        </div>
      </div>

      {accessories.length > 0 && (
        <div className="mt-10"><FrequentlyBoughtTogether accessories={accessories} /></div>
      )}

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 font-head text-xl font-bold text-ink">{t.product.related}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {related.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
