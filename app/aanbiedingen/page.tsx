import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
export const metadata: Metadata = { title: "Aanbiedingen", description: "Actuele aanbiedingen op RC-vliegtuigen en accessoires." };
export default function Page() {
  return <Placeholder title="Aanbiedingen" intro="Onze actuele aanbiedingen verschijnen hier zodra ze live zijn." />;
}
