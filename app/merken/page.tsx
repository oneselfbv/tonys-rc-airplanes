import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
export const metadata: Metadata = { title: "Merken", description: "Ontdek de merken in ons assortiment." };
export default function Page() {
  return <Placeholder title="Merken" intro="Een overzicht van de merken die we voeren volgt binnenkort." />;
}
