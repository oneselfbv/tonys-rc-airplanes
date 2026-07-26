import React from "react";
import type { Metadata } from "next";
import OverTonyView from "@/components/OverTonyView";

export const metadata: Metadata = {
  title: "Over Tony — een familiebedrijf",
  description: "Tony's RC Airplanes is een familiebedrijf. Tony is de jonge vlieger die modellen test; de familie zorgt voor de betrouwbare zakelijke kant.",
  alternates: { canonical: "/over-tony" },
};

export default function OverTonyPage() {
  return <OverTonyView />;
}
