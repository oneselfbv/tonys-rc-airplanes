"use client";

import React from "react";
import { Button } from "@/components/ui";
import { useUI } from "@/lib/i18n";

export default function NotFound() {
  const t = useUI();
  return (
    <div className="container py-20 text-center">
      <p className="font-head text-6xl font-bold text-navy-700">404</p>
      <h1 className="mt-2 font-head text-2xl font-bold text-ink">{t.notFound.title}</h1>
      <p className="mt-2 text-ink-soft">{t.notFound.text}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button href="/">{t.notFound.home}</Button>
        <Button href="/vliegtuigen" variant="secondary">{t.notFound.planes}</Button>
      </div>
    </div>
  );
}
