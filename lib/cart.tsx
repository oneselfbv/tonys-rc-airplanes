"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import type { FulfillmentType } from "./types";
import { getAnyItemById } from "./products";
import { track } from "./analytics";

const STORAGE_KEY = "tonys-cart-v1";

type Lines = Record<string, number>; // id -> quantity

type CartContextValue = {
  lines: Lines;
  count: number;
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Lines>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready]);

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }));
    track("add_to_cart", { id, qty });
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    track("remove_from_cart", { id });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const clear = useCallback(() => setLines({}), []);

  const count = useMemo(() => Object.values(lines).reduce((a, b) => a + b, 0), [lines]);

  const value = useMemo(
    () => ({ lines, count, add, remove, setQty, clear, ready }),
    [lines, count, add, remove, setQty, clear, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export type CartGroup = {
  type: FulfillmentType;
  items: { id: string; name: string; price: number; image: string; slug?: string; qty: number }[];
  subtotal: number;
};

export function groupCart(lines: Lines): { groups: CartGroup[]; total: number; itemCount: number } {
  const order: FulfillmentType[] = ["own_stock", "wholesaler", "supplier_direct"];
  const map = new Map<FulfillmentType, CartGroup>();
  let total = 0;
  let itemCount = 0;

  for (const [id, qty] of Object.entries(lines)) {
    const item = getAnyItemById(id);
    if (!item || qty <= 0) continue;
    const t = item.fulfillment.type;
    if (!map.has(t)) map.set(t, { type: t, items: [], subtotal: 0 });
    const g = map.get(t)!;
    g.items.push({ id: item.id, name: item.name, price: item.price, image: item.image, slug: item.slug, qty });
    g.subtotal += item.price * qty;
    total += item.price * qty;
    itemCount += qty;
  }

  const groups = order.filter((t) => map.has(t)).map((t) => map.get(t)!);
  return { groups, total, itemCount };
}
