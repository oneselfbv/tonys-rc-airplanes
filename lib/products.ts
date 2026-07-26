// DEMODATA — vóór livegang vervangen en inhoudelijk controleren.
// Alle namen, teksten, specs en prijzen zijn placeholder-demodata.
// Geen echte merknamen, reviews of keurmerken. Zie CONTENT_NODIG.md.

import type { Category, FulfillmentInfo, Product } from "./types";

const own = (stock: number): FulfillmentInfo => ({
  type: "own_stock",
  estimatedDeliveryMinDays: 1,
  estimatedDeliveryMaxDays: 1,
  shipsSeparately: false,
  stockQuantity: stock,
  available: stock > 0,
});
const whole = (): FulfillmentInfo => ({
  type: "wholesaler",
  estimatedDeliveryMinDays: 2,
  estimatedDeliveryMaxDays: 5,
  shipsSeparately: false,
  available: true,
});
const supplier = (): FulfillmentInfo => ({
  type: "supplier_direct",
  estimatedDeliveryMinDays: 5,
  estimatedDeliveryMaxDays: 7,
  shipsSeparately: true,
  available: true,
});

const img = (variant: string, name: string, n = 3) =>
  Array.from({ length: n }, (_, i) => ({
    src: variant,
    alt: `${name} — demo-afbeelding ${i + 1}`,
  }));

const box = (extra: string[] = []) => [
  { name: "Vliegtuig" },
  { name: "Zender 2.4GHz" },
  { name: "LiPo accu" },
  { name: "USB-lader" },
  { name: "Handleiding (NL/EN)" },
  ...extra.map((n) => ({ name: n })),
];

export const PRODUCTS: Product[] = [
  {
    id: "p01", slug: "skytrainer-800", sku: "TRA-800", name: "SkyTrainer 800",
    brand: "Demo Brand", shortDescription: "Beginner-trainer",
    description:
      "De SkyTrainer 800 is ontworpen voor beginnende piloten. Dankzij de stabiele vlucht, automatische balans en sterke EPP-constructie leer je snel en met vertrouwen vliegen.",
    price: 129.95, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "RTF",
    wingspanMm: 800, lengthMm: 620, flightTimeMin: 15, rangeM: 150, flyingWeightGram: 660,
    material: "EPP-foam", motor: "Brushless 2212", esc: "30A", servos: "4× 9g",
    battery: "LiPo 3S 11.1V 2200mAh", transmitter: "4-kanaals 2.4GHz",
    fulfillment: own(12), testedByTony: true,
    tonyReview: { summary: "Dit is het toestel waarmee ik zelf zou beginnen. Hij stijgt rustig op, reageert niet te fel en kan een minder nette landing goed hebben.", strongPoint: "Makkelijk stabiel te houden", watchOut: "Liever niet bij harde wind", stability: 9, speed: 5, agility: 6, durability: 8, overall: 8.7 },
    images: img("trainer", "SkyTrainer 800"),
    video: { url: "https://www.youtube.com/embed/dQw4w9WgXcQ", poster: "trainer" },
    features: ["Geschikt voor beginners", "Stabiel en makkelijk te vliegen", "Complete set inclusief zender en accu", "Reserveonderdelen beschikbaar"],
    boxContents: box(), relatedProductIds: ["p02", "p04", "p16"], accessoryProductIds: ["acc-battery", "acc-props", "acc-tools", "acc-bag"],
    active: true, featured: true, createdAt: "2026-01-10",
  },
  {
    id: "p02", slug: "aeroscout-11m", sku: "TRA-110", name: "AeroScout 1.1m",
    brand: "Demo Brand", shortDescription: "Allround sport-trainer",
    description: "Een allround trainer met wat meer vermogen. Ideaal als tweede toestel of voor wie snel wil doorgroeien van beginner naar gevorderd.",
    price: 149.95, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "RTF",
    wingspanMm: 1100, lengthMm: 780, flightTimeMin: 12, rangeM: 200, flyingWeightGram: 900,
    material: "EPO-foam", motor: "Brushless 2216", esc: "40A", servos: "4× 9g",
    battery: "LiPo 3S 11.1V 2200mAh", transmitter: "6-kanaals 2.4GHz",
    fulfillment: own(7), testedByTony: true,
    tonyReview: { summary: "Iets sneller dan de SkyTrainer maar nog steeds heel vergevingsgezind. Fijn om je eerste bochten en rolletjes mee te oefenen.", strongPoint: "Mooie balans tussen rustig en sportief", watchOut: "Iets meer ruimte nodig om te landen", stability: 8, speed: 6, agility: 7, durability: 8, overall: 8.4 },
    images: img("trainer", "AeroScout 1.1m"),
    video: { url: "https://www.youtube.com/embed/dQw4w9WgXcQ", poster: "trainer" },
    features: ["Geschikt voor beginners", "Sterke brushless motor", "Complete set inclusief zender en accu", "Doorgroeimodel"],
    boxContents: box(), relatedProductIds: ["p01", "p07", "p05"], accessoryProductIds: ["acc-battery", "acc-charger", "acc-bag"],
    active: true, featured: true, createdAt: "2026-01-12",
  },
  {
    id: "p03", slug: "funglider-16m", sku: "GLI-160", name: "FunGlider 1.6m",
    brand: "Demo Brand", shortDescription: "Zweefvliegtuig",
    description: "Een rustige zwever met een grote spanwijdte. Perfect voor ontspannen vliegen op zoek naar thermiek, ook geschikt voor beginners.",
    price: 99.95, currency: "EUR", vatIncluded: true,
    category: "gliders", skillLevel: "beginner", powerType: "electric", buildType: "RTF",
    wingspanMm: 1600, lengthMm: 1000, flightTimeMin: 20, rangeM: 250, flyingWeightGram: 720,
    material: "EPO-foam", motor: "Brushless 2018", esc: "20A", servos: "4× 5g",
    battery: "LiPo 2S 7.4V 1500mAh", transmitter: "4-kanaals 2.4GHz",
    fulfillment: own(5), testedByTony: true,
    tonyReview: { summary: "Heerlijk rustig om mee te zweven. Zet de motor uit en zoek de thermiek — dan blijft 'ie lang in de lucht.", strongPoint: "Lange, rustige vluchten", watchOut: "Lichtgewicht, dus gevoelig voor stevige wind", stability: 9, speed: 3, agility: 5, durability: 7, overall: 8.2 },
    images: img("glider", "FunGlider 1.6m"),
    features: ["Geschikt voor beginners", "Lange vliegtijd", "Rustige, stabiele zwever", "Compact demonteerbaar"],
    boxContents: box(), relatedProductIds: ["p09", "p18", "p01"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: true, createdAt: "2026-01-15",
  },
  {
    id: "p04", slug: "sportflyer-700", sku: "TRA-070", name: "SportFlyer 700",
    brand: "Demo Brand", shortDescription: "Sport-trainer",
    description: "Compacte sport-trainer voor kleinere velden. Wendbaar genoeg om leuk te blijven, stabiel genoeg om mee te leren.",
    price: 109.95, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "PNP",
    wingspanMm: 700, lengthMm: 540, flightTimeMin: 10, flyingWeightGram: 480,
    material: "EPP-foam", motor: "Brushless 1806", esc: "20A", servos: "3× 5g",
    battery: "LiPo 2S 7.4V 1300mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("trainer", "SportFlyer 700"),
    features: ["Compact voor kleine velden", "Wendbaar", "PNP — gebruik je eigen zender/accu"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (NL/EN)" }],
    relatedProductIds: ["p01", "p16", "p06"], accessoryProductIds: ["acc-battery", "acc-props"],
    active: true, featured: false, createdAt: "2026-01-16",
  },
  {
    id: "p05", slug: "edge-540v-10m", sku: "STU-100", name: "Edge 540V 1.0m",
    brand: "Demo Brand", shortDescription: "3D & sport-aerobatic",
    description: "Een aerobatic-toestel voor wie van rollen, loopings en hoveren houdt. Reactief en licht, gemaakt voor gevorderden.",
    price: 179.95, currency: "EUR", vatIncluded: true,
    category: "stunt-3d", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 1000, lengthMm: 960, flightTimeMin: 8, flyingWeightGram: 780,
    material: "EPP-foam", motor: "Brushless 2820", esc: "50A", servos: "4× 9g",
    battery: "LiPo 4S 14.8V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("stunt", "Edge 540V 1.0m"),
    features: ["Full 3D-capabel", "Zeer wendbaar", "Lichte constructie", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p06", "p08", "p15"], accessoryProductIds: ["acc-battery", "acc-props", "acc-tools"],
    active: true, featured: false, createdAt: "2026-01-18",
  },
  {
    id: "p06", slug: "aerostunt-11m", sku: "STU-110", name: "AeroStunt 1.1m",
    brand: "Demo Brand", shortDescription: "3D & sport",
    description: "Veelzijdige stunter die zowel rustig sport-vliegen als stevig 3D-werk aankan. Een fijne stap richting aerobatic.",
    price: 149.95, currency: "EUR", vatIncluded: true,
    category: "stunt-3d", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 1100, lengthMm: 1010, flightTimeMin: 9, flyingWeightGram: 820,
    material: "EPO-foam", motor: "Brushless 2826", esc: "40A", servos: "4× 9g",
    battery: "LiPo 3S 11.1V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("stunt", "AeroStunt 1.1m"),
    features: ["Sport én 3D", "Voorspelbaar in de bocht", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p05", "p08", "p15"], accessoryProductIds: ["acc-battery", "acc-props"],
    active: true, featured: false, createdAt: "2026-01-19",
  },
  {
    id: "p07", slug: "bushrunner-900", sku: "TRA-090", name: "BushRunner 900",
    brand: "Demo Brand", shortDescription: "STOL bush-plane",
    description: "STOL-toestel dat op korte stukjes gras kan opstijgen en landen. Grote wielen, veel lift — leuk voor avontuurlijk vliegen.",
    price: 139.95, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "PNP",
    wingspanMm: 900, lengthMm: 700, flightTimeMin: 11, flyingWeightGram: 650,
    material: "EPO-foam", motor: "Brushless 2216", esc: "30A", servos: "4× 9g",
    battery: "LiPo 3S 11.1V 1800mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("trainer", "BushRunner 900"),
    features: ["Korte start & landing", "Grote wielen", "Robuust", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (NL/EN)" }],
    relatedProductIds: ["p01", "p04", "p02"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: false, createdAt: "2026-01-20",
  },
  {
    id: "p08", slug: "vortex-3d-12m", sku: "STU-120", name: "Vortex 3D 1.2m",
    brand: "Demo Brand", shortDescription: "3D expert",
    description: "Een uitgesproken 3D-toestel voor ervaren piloten. Extreme roeruitslagen en veel vermogen voor hovers en torque rolls.",
    price: 199.95, currency: "EUR", vatIncluded: true,
    category: "stunt-3d", skillLevel: "expert", powerType: "electric", buildType: "PNP",
    wingspanMm: 1200, lengthMm: 1150, flightTimeMin: 7, flyingWeightGram: 950,
    material: "EPP-foam", motor: "Brushless 3130", esc: "60A", servos: "4× 17g",
    battery: "LiPo 4S 14.8V 2600mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("stunt", "Vortex 3D 1.2m"),
    features: ["Expert-3D", "Extreme roeruitslagen", "Krachtige aandrijving", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p05", "p06", "p15"], accessoryProductIds: ["acc-battery", "acc-props", "acc-tools"],
    active: true, featured: false, createdAt: "2026-01-21",
  },
  {
    id: "p09", slug: "cloudsurfer-20m", sku: "GLI-200", name: "Cloudsurfer 2.0m",
    brand: "Demo Brand", shortDescription: "Thermiekzwever",
    description: "Grote thermiekzwever met efficiënte vleugel. Zoek de opstijgende lucht en blijf minutenlang zweven.",
    price: 119.95, currency: "EUR", vatIncluded: true,
    category: "gliders", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 2000, lengthMm: 1100, flightTimeMin: 25, flyingWeightGram: 900,
    material: "EPO-foam", motor: "Brushless 2820", esc: "30A", servos: "6× 9g",
    battery: "LiPo 3S 11.1V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("glider", "Cloudsurfer 2.0m"),
    features: ["Grote spanwijdte", "Zeer lange vliegtijd", "Efficiënte zweefvleugel", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p03", "p18", "p07"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: false, createdAt: "2026-01-22",
  },
  {
    id: "p10", slug: "skylark-14m", sku: "TRA-140", name: "Skylark 1.4m",
    brand: "Demo Brand", shortDescription: "Grote trainer",
    description: "Grote, rustige trainer met reflex-stabilisatie. De extra spanwijdte maakt hem heel voorspelbaar in de lucht.",
    price: 189.0, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "PNP",
    wingspanMm: 1400, lengthMm: 1050, flightTimeMin: 14, flyingWeightGram: 1100,
    material: "EPO-foam", motor: "Brushless 2820", esc: "40A", servos: "5× 9g",
    battery: "LiPo 3S 11.1V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: whole(), testedByTony: false,
    images: img("trainer", "Skylark 1.4m"),
    features: ["Zeer stabiel", "Grote spanwijdte", "Reflex-stabilisatie", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (NL/EN)" }],
    relatedProductIds: ["p02", "p01", "p07"], accessoryProductIds: ["acc-battery", "acc-bag", "acc-charger"],
    active: true, featured: false, createdAt: "2026-01-23",
  },
  {
    id: "p11", slug: "warbird-v51-12m", sku: "WAR-120", supplierSku: "SUP-WV51",
    name: "Warbird V-51 1.2m", brand: "Demo Brand", shortDescription: "Scale warbird",
    description: "Een scale warbird met intrekbaar landingsgestel en fraai lijnenspel. Voor gevorderde piloten die van klassieke jagers houden.",
    price: 179.95, currency: "EUR", vatIncluded: true,
    category: "warbirds", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 1200, lengthMm: 1080, flightTimeMin: 8, flyingWeightGram: 1400,
    material: "EPO-foam", motor: "Brushless 3548", esc: "60A", servos: "6× 9g",
    battery: "LiPo 4S 14.8V 3300mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("warbird", "Warbird V-51 1.2m"),
    video: { url: "https://www.youtube.com/embed/dQw4w9WgXcQ", poster: "warbird" },
    features: ["Scale uitstraling", "Intrekbaar landingsgestel", "Voor gevorderden", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p12", "p13", "p17"], accessoryProductIds: ["acc-battery", "acc-tools"],
    active: true, featured: false, createdAt: "2026-01-24",
  },
  {
    id: "p12", slug: "albatros-dva-14m", sku: "WAR-140", supplierSku: "SUP-ALB",
    name: "Albatros D.Va 1.4m", brand: "Demo Brand", shortDescription: "Scale warbird",
    description: "Klassieke dubbeldekker-warbird op schaal, met veel detail. Een blikvanger op het veld voor de ervaren vlieger.",
    price: 199.95, currency: "EUR", vatIncluded: true,
    category: "warbirds", skillLevel: "expert", powerType: "electric", buildType: "KIT",
    wingspanMm: 1400, lengthMm: 1150, flightTimeMin: 9, flyingWeightGram: 1600,
    material: "Balsa/foam", motor: "Brushless 3548", esc: "60A", servos: "6× 9g",
    battery: "LiPo 4S 14.8V 3300mAh (excl.)", transmitter: "Niet inbegrepen (KIT)",
    fulfillment: supplier(), testedByTony: false,
    images: img("scale", "Albatros D.Va 1.4m"),
    features: ["Veel scale-detail", "Balsa/foam bouw", "Expert-niveau", "Bouwpakket (KIT)"],
    boxContents: [{ name: "Bouwpakket" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p11", "p14", "p17"], accessoryProductIds: ["acc-tools", "acc-battery"],
    active: true, featured: false, createdAt: "2026-01-25",
  },
  {
    id: "p13", slug: "trojan-t28-11m", sku: "WAR-111", supplierSku: "SUP-T28",
    name: "Trojan T-28 1.1m", brand: "Demo Brand", shortDescription: "Warbird trainer",
    description: "Warbird-look met vergevingsgezind vlieggedrag. Een mooie eerste warbird voor wie iets verder is dan de basistrainer.",
    price: 159.95, currency: "EUR", vatIncluded: true,
    category: "warbirds", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 1100, lengthMm: 900, flightTimeMin: 10, flyingWeightGram: 1150,
    material: "EPO-foam", motor: "Brushless 3536", esc: "50A", servos: "5× 9g",
    battery: "LiPo 4S 14.8V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("warbird", "Trojan T-28 1.1m"),
    features: ["Warbird-look", "Vergevingsgezind", "Voor doorgroeiers", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (NL/EN)" }],
    relatedProductIds: ["p11", "p12", "p16"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: false, createdAt: "2026-01-26",
  },
  {
    id: "p14", slug: "tiger-biplane-12m", sku: "SCA-120", supplierSku: "SUP-TIG",
    name: "Tiger Biplane 1.2m", brand: "Demo Brand", shortDescription: "Scale dubbeldekker",
    description: "Klassieke dubbeldekker op schaal met rustig, sfeervol vlieggedrag. Leuk voor scale-liefhebbers.",
    price: 149.95, currency: "EUR", vatIncluded: true,
    category: "scale", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 1200, lengthMm: 950, flightTimeMin: 12, flyingWeightGram: 1050,
    material: "EPO-foam", motor: "Brushless 2826", esc: "40A", servos: "5× 9g",
    battery: "LiPo 3S 11.1V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("scale", "Tiger Biplane 1.2m"),
    features: ["Scale dubbeldekker", "Rustig vlieggedrag", "Sfeervol", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p12", "p17", "p11"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: false, createdAt: "2026-01-27",
  },
  {
    id: "p15", slug: "speedjet-12m", sku: "STU-125", supplierSku: "SUP-SJ",
    name: "SpeedJet 1.2m", brand: "Demo Brand", shortDescription: "EDF sport-jet",
    description: "Snelle EDF-jet met 12-blads fan. Voor gevorderden die van hoge snelheid en strakke bochten houden.",
    price: 199.95, currency: "EUR", vatIncluded: true,
    category: "stunt-3d", skillLevel: "expert", powerType: "electric", buildType: "PNP",
    wingspanMm: 900, lengthMm: 1100, flightTimeMin: 6, flyingWeightGram: 1200,
    material: "EPO-foam", motor: "70mm EDF", esc: "80A", servos: "6× 9g",
    battery: "LiPo 6S 22.2V 3300mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("jet", "SpeedJet 1.2m"),
    features: ["Snelle EDF-jet", "12-blads fan", "Expert-niveau", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p08", "p05", "p11"], accessoryProductIds: ["acc-battery", "acc-tools"],
    active: true, featured: true, createdAt: "2026-01-28",
  },
  {
    id: "p16", slug: "mini-arrow-600", sku: "TRA-060", supplierSku: "SUP-MA",
    name: "Mini Arrow 600", brand: "Demo Brand", shortDescription: "Compacte trainer",
    description: "Compacte parkflyer voor kleine velden en achtertuinen. Licht, betaalbaar en makkelijk mee te nemen.",
    price: 89.95, currency: "EUR", vatIncluded: true,
    category: "beginner-trainer", skillLevel: "beginner", powerType: "electric", buildType: "RTF",
    wingspanMm: 600, lengthMm: 480, flightTimeMin: 10, flyingWeightGram: 300,
    material: "EPP-foam", motor: "Brushed 180", esc: "10A", servos: "3× 3.7g",
    battery: "LiPo 1S 3.7V 500mAh", transmitter: "4-kanaals 2.4GHz",
    fulfillment: supplier(), testedByTony: false,
    images: img("trainer", "Mini Arrow 600"),
    features: ["Heel compact", "Voor kleine velden", "Betaalbaar", "Compleet (RTF)"],
    boxContents: box(), relatedProductIds: ["p01", "p04", "p07"], accessoryProductIds: ["acc-battery", "acc-charger"],
    active: true, featured: false, createdAt: "2026-01-29",
  },
  {
    id: "p17", slug: "corsair-scale-14m", sku: "SCA-140", supplierSku: "SUP-COR",
    name: "Corsair Scale 1.4m", brand: "Demo Brand", shortDescription: "Scale warbird",
    description: "Grote scale warbird met knikvleugel en veel detail. Een indrukwekkend toestel voor de ervaren scale-vlieger.",
    price: 229.95, currency: "EUR", vatIncluded: true,
    category: "scale", skillLevel: "expert", powerType: "electric", buildType: "PNP",
    wingspanMm: 1400, lengthMm: 1200, flightTimeMin: 8, flyingWeightGram: 1800,
    material: "EPO-foam", motor: "Brushless 4258", esc: "80A", servos: "7× 17g",
    battery: "LiPo 6S 22.2V 3300mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("scale", "Corsair Scale 1.4m"),
    features: ["Grote scale warbird", "Knikvleugel-detail", "Expert-niveau", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p12", "p11", "p14"], accessoryProductIds: ["acc-battery", "acc-tools"],
    active: true, featured: false, createdAt: "2026-01-30",
  },
  {
    id: "p18", slug: "thermal-pro-24m", sku: "GLI-240", supplierSku: "SUP-TP",
    name: "Thermal Pro 2.4m", brand: "Demo Brand", shortDescription: "Wedstrijdzwever",
    description: "Grote wedstrijdzwever met slanke vleugel voor maximale thermiekprestaties. Voor de gevorderde zweefvlieger.",
    price: 159.95, currency: "EUR", vatIncluded: true,
    category: "gliders", skillLevel: "advanced", powerType: "electric", buildType: "PNP",
    wingspanMm: 2400, lengthMm: 1200, flightTimeMin: 30, flyingWeightGram: 1000,
    material: "EPO-foam/koolstof", motor: "Brushless 2820", esc: "40A", servos: "6× 9g",
    battery: "LiPo 3S 11.1V 2200mAh (excl.)", transmitter: "Niet inbegrepen (PNP)",
    fulfillment: supplier(), testedByTony: false,
    images: img("glider", "Thermal Pro 2.4m"),
    features: ["Zeer grote spanwijdte", "Wedstrijdprestaties", "Slanke vleugel", "PNP"],
    boxContents: [{ name: "Vliegtuig (PNP)" }, { name: "Handleiding (EN)" }],
    relatedProductIds: ["p03", "p09", "p18"], accessoryProductIds: ["acc-battery", "acc-bag"],
    active: true, featured: false, createdAt: "2026-01-31",
  },
];

// Accessoires voor "Vaak samen gekocht" en de winkelmand. Allemaal eigen voorraad.
export type Accessory = {
  id: string;
  name: string;
  price: number;
  image: string;
  fulfillment: FulfillmentInfo;
};

export const ACCESSORIES: Accessory[] = [
  { id: "acc-battery", name: "Extra LiPo Accu", price: 24.95, image: "parts", fulfillment: own(40) },
  { id: "acc-props", name: "Propellerset (2 stuks)", price: 7.95, image: "parts", fulfillment: own(60) },
  { id: "acc-tools", name: "Startset gereedschap (7-delig)", price: 19.95, image: "parts", fulfillment: own(25) },
  { id: "acc-bag", name: "Draagtas 82 cm", price: 24.95, image: "parts", fulfillment: own(18) },
  { id: "acc-charger", name: "USB-lader", price: 12.95, image: "parts", fulfillment: own(50) },
];

// ---- Lookups ----

export const CATEGORY_LABELS: Record<Category, string> = {
  "beginner-trainer": "Beginner & Trainer",
  "stunt-3d": "Stunt & 3D",
  warbirds: "Warbirds",
  gliders: "Gliders & Zwevers",
  scale: "Op schaal",
};

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
export function getAccessoryById(id: string): Accessory | undefined {
  return ACCESSORIES.find((a) => a.id === id);
}

export type AnyItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  slug?: string;
  fulfillment: FulfillmentInfo;
  shortDescription?: string;
};

export function getAnyItemById(id: string): AnyItem | undefined {
  const p = getProductById(id);
  if (p)
    return { id: p.id, name: p.name, price: p.price, image: p.images[0].src, slug: p.slug, fulfillment: p.fulfillment, shortDescription: p.shortDescription };
  const a = getAccessoryById(id);
  if (a) return { id: a.id, name: a.name, price: a.price, image: a.image, fulfillment: a.fulfillment };
  return undefined;
}

export function categoryCounts(): { category: Category; count: number }[] {
  return (Object.keys(CATEGORY_LABELS) as Category[]).map((category) => ({
    category,
    count: PRODUCTS.filter((p) => p.category === category).length,
  }));
}
