"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Ruler, Gauge } from "lucide-react";
import type { Product } from "@/lib/types";
import PlaneImage from "./PlaneImage";
import { FulfillmentBadge, FulfillmentStatus } from "./FulfillmentBadge";
import { formatPrice, formatWingspan } from "@/lib/format";
import { useCart } from "@/lib/cart";

const LEVEL_LABEL: Record<string, string> = { beginner: "Beginner", advanced: "Gevorderd", expert: "Expert" };

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [fav, setFav] = useState(false);

  return (
    <div className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-cardhover">
      <div className="relative">
        <div className="absolute left-2 top-2 z-10">
          <FulfillmentBadge info={product.fulfillment} />
        </div>
        <button
          onClick={() => setFav((v) => !v)}
          aria-label={fav ? "Verwijder van favorieten" : "Voeg toe aan favorieten"}
          aria-pressed={fav}
          className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink-soft shadow-sm hover:text-brand-orange"
        >
          <Heart className={`h-4 w-4 ${fav ? "fill-brand-orange text-brand-orange" : ""}`} />
        </button>
        <Link href={`/vliegtuigen/${product.slug}`} aria-label={product.name}>
          <PlaneImage variant={product.images[0].src} rounded />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <Link href={`/vliegtuigen/${product.slug}`} className="block">
          <h3 className="line-clamp-2 font-head text-[15px] font-semibold text-ink group-hover:text-navy-800">
            {product.name}
          </h3>
          <p className="mt-0.5 text-[12px] text-ink-soft">{product.shortDescription}</p>
        </Link>

        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-ink-soft">
          <span className="inline-flex items-center gap-1 rounded border border-line bg-surface-soft px-1.5 py-0.5">
            <Ruler className="h-3 w-3" aria-hidden /> {formatWingspan(product.wingspanMm)}
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-line bg-surface-soft px-1.5 py-0.5">
            <Gauge className="h-3 w-3" aria-hidden /> {LEVEL_LABEL[product.skillLevel]}
          </span>
          <span className="rounded border border-line bg-surface-soft px-1.5 py-0.5">{product.buildType}</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-head text-lg font-bold text-ink">{formatPrice(product.price)}</div>
              <FulfillmentStatus info={product.fulfillment} />
            </div>
            <button
              onClick={() => add(product.id)}
              className="grid h-10 w-10 place-items-center rounded-btn bg-navy-900 text-white hover:bg-navy-800"
              aria-label={`Voeg ${product.name} toe aan winkelmand`}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
