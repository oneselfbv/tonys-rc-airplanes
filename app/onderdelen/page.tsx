import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
export const metadata: Metadata = { title: "Onderdelen", description: "Reserveonderdelen voor RC-vliegtuigen. Binnenkort beschikbaar." };
export default function Page() {
  return <Placeholder title="Onderdelen" intro="Reserveonderdelen om je toestel weer snel de lucht in te krijgen." />;
}
