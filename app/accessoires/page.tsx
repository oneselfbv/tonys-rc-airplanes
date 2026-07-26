import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
export const metadata: Metadata = { title: "Accessoires", description: "Propellers, gereedschap, draagtassen en meer." };
export default function Page() {
  return <Placeholder title="Accessoires" intro="Propellers, gereedschap, draagtassen en handige extra's." />;
}
