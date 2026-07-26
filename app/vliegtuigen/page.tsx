import React, { Suspense } from "react";
import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Vliegtuigen — voor elke piloot het perfecte model",
  description:
    "Ontdek ons assortiment RC-vliegtuigen: trainers, warbirds, zwevers, stunt en scale. Filter op ervaring, spanwijdte en levering. Voor beginners én gevorderden.",
  alternates: { canonical: "/vliegtuigen" },
};

export default function VliegtuigenPage() {
  return (
    <Suspense fallback={<div className="container py-16 text-center text-ink-soft">Laden…</div>}>
      <CatalogClient />
    </Suspense>
  );
}
