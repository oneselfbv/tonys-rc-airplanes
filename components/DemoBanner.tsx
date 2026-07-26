"use client";

import React from "react";
import { useUI } from "@/lib/i18n";

export default function DemoBanner() {
  const t = useUI();
  return (
    <div className="bg-amber-100 text-center text-[12px] font-medium text-amber-600">
      <div className="container py-1.5">{t.demo}</div>
    </div>
  );
}
