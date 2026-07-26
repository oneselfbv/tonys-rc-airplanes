import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DemoBanner from "@/components/DemoBanner";

export const metadata: Metadata = {
  metadataBase: new URL("https://tonysrcairplanes.nl"),
  title: {
    default: "Tony's RC Airplanes — RC-vliegtuigen, eerlijk gekozen",
    template: "%s | Tony's RC Airplanes",
  },
  description:
    "Een familiebedrijf voor RC-vliegtuigen. Zorgvuldig gekozen assortiment, transparante levering en persoonlijke hulp. Waar mogelijk zelf gevlogen door Tony.",
  openGraph: {
    title: "Tony's RC Airplanes",
    description: "RC-vliegtuigen, eerlijk gekozen. Familiebedrijf.",
    type: "website",
    locale: "nl_NL",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>
          <CartProvider>
            <DemoBanner />
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
