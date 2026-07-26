// Duitse productinhoud (DEMODATA — vertaald). Gebruikt door localize-helpers.
import type { Product } from "./types";
import type { Lang } from "./i18n";
import type { Accessory } from "./products";

type DeEntry = {
  short: string;
  desc: string;
  review?: { summary: string; strongPoint: string; watchOut: string };
};

export const PRODUCT_DE: Record<string, DeEntry> = {
  p01: { short: "Anfänger-Trainer", desc: "Die SkyTrainer 800 ist für Fluganfänger konzipiert. Dank des stabilen Flugverhaltens, der automatischen Balance und der robusten EPP-Bauweise lernst du schnell und mit Vertrauen zu fliegen.", review: { summary: "Das ist das Modell, mit dem ich selbst anfangen würde. Es steigt ruhig, reagiert nicht zu heftig und verzeiht auch eine weniger saubere Landung.", strongPoint: "Leicht stabil zu halten", watchOut: "Lieber nicht bei starkem Wind" } },
  p02: { short: "Allround-Sporttrainer", desc: "Ein Allround-Trainer mit etwas mehr Leistung. Ideal als zweites Modell oder wenn du schnell vom Anfänger zum Fortgeschrittenen aufsteigen willst.", review: { summary: "Etwas schneller als die SkyTrainer, aber immer noch sehr gutmütig. Schön, um erste Kurven und Rollen zu üben.", strongPoint: "Gute Balance zwischen ruhig und sportlich", watchOut: "Braucht etwas mehr Platz zum Landen" } },
  p03: { short: "Segelflugzeug", desc: "Ein ruhiger Segler mit großer Spannweite. Perfekt für entspanntes Fliegen auf der Suche nach Thermik, auch für Anfänger geeignet.", review: { summary: "Herrlich ruhig zum Segeln. Motor aus und die Thermik suchen — dann bleibt er lange oben.", strongPoint: "Lange, ruhige Flüge", watchOut: "Leichtgewicht, daher empfindlich bei kräftigem Wind" } },
  p04: { short: "Sporttrainer", desc: "Kompakter Sporttrainer für kleinere Felder. Wendig genug, um Spaß zu machen, stabil genug, um damit zu lernen." },
  p05: { short: "3D & Sport-Kunstflug", desc: "Ein Kunstflugmodell für alle, die Rollen, Loopings und Hovern lieben. Reaktiv und leicht, gemacht für Fortgeschrittene." },
  p06: { short: "3D & Sport", desc: "Vielseitiger Stunter, der sowohl ruhiges Sportfliegen als auch kräftiges 3D beherrscht. Ein schöner Schritt Richtung Kunstflug." },
  p07: { short: "STOL-Buschflugzeug", desc: "STOL-Modell, das auf kurzen Graspisten starten und landen kann. Große Räder, viel Auftrieb — ideal für abenteuerliches Fliegen." },
  p08: { short: "3D-Experte", desc: "Ein ausgesprochenes 3D-Modell für erfahrene Piloten. Extreme Ruderausschläge und viel Leistung für Hovers und Torque Rolls." },
  p09: { short: "Thermiksegler", desc: "Großer Thermiksegler mit effizientem Flügel. Suche die aufsteigende Luft und segle minutenlang." },
  p10: { short: "Großer Trainer", desc: "Großer, ruhiger Trainer mit Reflex-Stabilisierung. Die zusätzliche Spannweite macht ihn sehr berechenbar in der Luft." },
  p11: { short: "Scale-Warbird", desc: "Eine Scale-Warbird mit Einziehfahrwerk und schöner Linienführung. Für fortgeschrittene Piloten, die klassische Jäger lieben." },
  p12: { short: "Scale-Warbird", desc: "Klassischer Doppeldecker-Warbird im Maßstab, mit viel Detail. Ein Blickfang auf dem Feld für den erfahrenen Piloten." },
  p13: { short: "Warbird-Trainer", desc: "Warbird-Optik mit gutmütigem Flugverhalten. Eine schöne erste Warbird für alle, die etwas weiter sind als der Basistrainer." },
  p14: { short: "Scale-Doppeldecker", desc: "Klassischer Doppeldecker im Maßstab mit ruhigem, stimmungsvollem Flugverhalten. Schön für Scale-Liebhaber." },
  p15: { short: "EDF-Sportjet", desc: "Schneller EDF-Jet mit 12-Blatt-Impeller. Für Fortgeschrittene, die hohe Geschwindigkeit und enge Kurven lieben." },
  p16: { short: "Kompakter Trainer", desc: "Kompakter Parkflyer für kleine Felder und Gärten. Leicht, günstig und einfach mitzunehmen." },
  p17: { short: "Scale-Warbird", desc: "Große Scale-Warbird mit Knickflügel und viel Detail. Ein beeindruckendes Modell für den erfahrenen Scale-Piloten." },
  p18: { short: "Wettbewerbssegler", desc: "Großer Wettbewerbssegler mit schlankem Flügel für maximale Thermikleistung. Für den fortgeschrittenen Segelflieger." },
};

// Korte, herbruikbare frasen (features + accessoire-namen) NL -> DE.
export const PHRASE_DE: Record<string, string> = {
  "Geschikt voor beginners": "Für Anfänger geeignet",
  "Stabiel en makkelijk te vliegen": "Stabil und leicht zu fliegen",
  "Complete set inclusief zender en accu": "Komplettset inkl. Sender und Akku",
  "Reserveonderdelen beschikbaar": "Ersatzteile verfügbar",
  "Sterke brushless motor": "Kräftiger Brushless-Motor",
  "Doorgroeimodel": "Modell zum Reinwachsen",
  "Lange vliegtijd": "Lange Flugzeit",
  "Rustige, stabiele zwever": "Ruhiger, stabiler Segler",
  "Compact demonteerbaar": "Kompakt zerlegbar",
  "Compact voor kleine velden": "Kompakt für kleine Felder",
  "Wendbaar": "Wendig",
  "PNP — gebruik je eigen zender/accu": "PNP — mit eigenem Sender/Akku",
  "Full 3D-capabel": "Voll 3D-fähig",
  "Zeer wendbaar": "Sehr wendig",
  "Lichte constructie": "Leichte Bauweise",
  "PNP": "PNP",
  "Sport én 3D": "Sport und 3D",
  "Voorspelbaar in de bocht": "Berechenbar in der Kurve",
  "Korte start & landing": "Kurze Start- & Landestrecke",
  "Grote wielen": "Große Räder",
  "Robuust": "Robust",
  "Expert-3D": "Experten-3D",
  "Extreme roeruitslagen": "Extreme Ruderausschläge",
  "Krachtige aandrijving": "Kräftiger Antrieb",
  "Grote spanwijdte": "Große Spannweite",
  "Zeer lange vliegtijd": "Sehr lange Flugzeit",
  "Efficiënte zweefvleugel": "Effizienter Segelflügel",
  "Zeer stabiel": "Sehr stabil",
  "Reflex-stabilisatie": "Reflex-Stabilisierung",
  "Scale uitstraling": "Scale-Optik",
  "Intrekbaar landingsgestel": "Einziehfahrwerk",
  "Voor gevorderden": "Für Fortgeschrittene",
  "Veel scale-detail": "Viele Scale-Details",
  "Balsa/foam bouw": "Balsa/Schaum-Bauweise",
  "Expert-niveau": "Experten-Niveau",
  "Bouwpakket (KIT)": "Bausatz (KIT)",
  "Warbird-look": "Warbird-Look",
  "Vergevingsgezind": "Gutmütig",
  "Voor doorgroeiers": "Für Aufsteiger",
  "Scale dubbeldekker": "Scale-Doppeldecker",
  "Rustig vlieggedrag": "Ruhiges Flugverhalten",
  "Sfeervol": "Stimmungsvoll",
  "Snelle EDF-jet": "Schneller EDF-Jet",
  "12-blads fan": "12-Blatt-Impeller",
  "Heel compact": "Sehr kompakt",
  "Voor kleine velden": "Für kleine Felder",
  "Betaalbaar": "Günstig",
  "Compleet (RTF)": "Komplett (RTF)",
  "Grote scale warbird": "Große Scale-Warbird",
  "Knikvleugel-detail": "Knickflügel-Detail",
  "Zeer grote spanwijdte": "Sehr große Spannweite",
  "Wedstrijdprestaties": "Wettbewerbsleistung",
  "Slanke vleugel": "Schlanker Flügel",
  // accessoire-namen
  "Extra LiPo Accu": "Zusätzlicher LiPo-Akku",
  "Propellerset (2 stuks)": "Propellerset (2 Stück)",
  "Startset gereedschap (7-delig)": "Werkzeug-Starterset (7-teilig)",
  "Draagtas 82 cm": "Transporttasche 82 cm",
  "USB-lader": "USB-Ladegerät",
};

// Doosinhoud NL -> DE.
export const BOX_DE: Record<string, string> = {
  "Vliegtuig": "Flugzeug",
  "Zender 2.4GHz": "Sender 2.4GHz",
  "LiPo accu": "LiPo-Akku",
  "USB-lader": "USB-Ladegerät",
  "Handleiding (NL/EN)": "Anleitung (DE/EN)",
  "Vliegtuig (PNP)": "Flugzeug (PNP)",
  "Handleiding (EN)": "Anleitung (EN)",
  "Bouwpakket": "Bausatz",
};

export type LocalizedProduct = {
  shortDescription: string;
  description: string;
  features: string[];
  tonyReview: Product["tonyReview"];
  boxContents: { name: string }[];
};

export function localizeProduct(p: Product, lang: Lang): LocalizedProduct {
  if (lang === "nl") {
    return {
      shortDescription: p.shortDescription,
      description: p.description,
      features: p.features,
      tonyReview: p.tonyReview,
      boxContents: p.boxContents,
    };
  }
  const de = PRODUCT_DE[p.id];
  return {
    shortDescription: de?.short ?? p.shortDescription,
    description: de?.desc ?? p.description,
    features: p.features.map((f) => PHRASE_DE[f] ?? f),
    tonyReview: p.tonyReview
      ? {
          ...p.tonyReview,
          summary: de?.review?.summary ?? p.tonyReview.summary,
          strongPoint: de?.review?.strongPoint ?? p.tonyReview.strongPoint,
          watchOut: de?.review?.watchOut ?? p.tonyReview.watchOut,
        }
      : undefined,
    boxContents: p.boxContents.map((b) => ({ name: BOX_DE[b.name] ?? b.name })),
  };
}

// Werkt voor product- én accessoirenamen: productnamen (merk+model) blijven gelijk.
export function localizeItemName(name: string, lang: Lang): string {
  return lang === "de" ? PHRASE_DE[name] ?? name : name;
}

export function localizeAccessory(a: Accessory, lang: Lang): string {
  return localizeItemName(a.name, lang);
}
