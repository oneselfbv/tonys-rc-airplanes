"use client";

import React, { useState } from "react";
import { Minus, Plus, ShoppingCart, Heart, Check } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useUI } from "@/lib/i18n";
import { Button } from "../ui";

export default function AddToCart({ productId }: { productId: string; productName?: string }) {
  const { add } = useCart();
  const t = useUI();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [fav, setFav] = useState(false);

  const handleAdd = () => {
    add(productId, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-btn border border-line">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-" className="grid h-11 w-11 place-items-center text-ink-soft hover:text-ink">
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
        <button onClick={() => setQty((q) => q + 1)} aria-label="+" className="grid h-11 w-11 place-items-center text-ink-soft hover:text-ink">
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <Button onClick={handleAdd} size="lg" className="flex-1 min-w-[200px]">
        {added ? <><Check className="h-5 w-5" /> {t.product.added}</> : <><ShoppingCart className="h-5 w-5" /> {t.product.addCart}</>}
      </Button>

      <button onClick={() => setFav((v) => !v)} aria-pressed={fav} aria-label={t.product.save}
        className="grid h-12 w-12 place-items-center rounded-btn border border-line text-ink-soft hover:text-brand-orange">
        <Heart className={`h-5 w-5 ${fav ? "fill-brand-orange text-brand-orange" : ""}`} />
      </button>
    </div>
  );
}
