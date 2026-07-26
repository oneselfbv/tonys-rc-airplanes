import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
export const metadata: Metadata = { title: "Accu's & Elektronica", description: "LiPo-accu's, laders en elektronica voor RC-vliegtuigen." };
export default function Page() {
  return <Placeholder title="Accu's & Elektronica" intro="LiPo-accu's, laders, ESC's en zenders — alles om te blijven vliegen." />;
}
