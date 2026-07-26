"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Category, FulfillmentType } from "./types";

export type Lang = "nl" | "de";
export const LANGS: Lang[] = ["nl", "de"];

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "nl",
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("nl");

  useEffect(() => {
    try {
      const s = localStorage.getItem("tonys-lang");
      if (s === "de" || s === "nl") {
        setLangState(s);
        document.documentElement.lang = s;
      }
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("tonys-lang", l);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = l;
  };

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}

// ---- UI woordenboek ----

type Dict = typeof UI["nl"];

export const UI = {
  nl: {
    demo: "Demo-omgeving — alle producten, prijzen en teksten zijn voorbeelddata en moeten vóór livegang worden vervangen.",
    search: "Zoek modellen, onderdelen of merken…",
    searchShort: "Zoek een model…",
    cart: "Winkelmand",
    nav: {
      vliegtuigen: "Vliegtuigen", onderdelen: "Onderdelen", accus: "Accu's & Elektronica",
      accessoires: "Accessoires", merken: "Merken", aanbiedingen: "Aanbiedingen",
      kieshulp: "Kieshulp", overTony: "Over Tony",
    },
    trust: {
      voorraad: "Uit eigen voorraad verzonden", getest: "Waar mogelijk zelf getest",
      hulp: "Persoonlijke hulp bij je keuze", bedenktijd: "14 dagen bedenktijd",
    },
    level: { beginner: "Beginner", advanced: "Gevorderd", expert: "Expert" },
    power: { electric: "Elektrisch", fuel: "Brandstof" },
    stockLabel: "Op voorraad",
    cat: {
      "beginner-trainer": "Beginner & Trainer", "stunt-3d": "Stunt & 3D",
      warbirds: "Warbirds", gliders: "Gliders & Zwevers", scale: "Op schaal",
    } as Record<Category, string>,
    ful: {
      own_stock: { badge: "EIGEN VOORRAAD", customer: "Direct uit eigen voorraad", origin: "Wordt direct vanuit onze eigen voorraad verzonden." },
      wholesaler: { badge: "VIA GROOTHANDEL", customer: "Via vaste groothandel", origin: "Wordt voor je besteld bij onze vaste groothandel." },
      supplier_direct: { badge: "LEVERANCIER", customer: "Rechtstreeks van leverancier", origin: "Wordt rechtstreeks door de leverancier naar je verzonden." },
    } as Record<FulfillmentType, { badge: string; customer: string; origin: string }>,
    cutoff: "Voor 16:00 besteld, dezelfde werkdag verzonden*",
    delivery: (min: number, max: number) =>
      min <= 1 && max <= 1 ? "1 werkdag" : min === max ? `${min} werkdagen` : `${min}–${max} werkdagen`,
    wingspanOpt: { lt800: "< 800 mm", "800-1200": "800–1200 mm", "1200-1600": "1200–1600 mm", gt1600: "> 1600 mm" } as Record<string, string>,
    sort: { populair: "Populair", "prijs-op": "Prijs laag–hoog", "prijs-af": "Prijs hoog–laag", nieuwste: "Nieuwste", snelst: "Snelst leverbaar" } as Record<string, string>,

    home: {
      heroPre: "RC-vliegen begint met een toestel dat ", heroHi: "écht", heroPost: " bij je past.",
      heroSub: "Van direct leverbare beginnersmodellen tot een breder assortiment via onze vaste partners. Met eerlijk advies van Tony en zijn familie.",
      ctaShop: "Bekijk de vliegtuigen", ctaHelp: "Start de kieshulp",
      u1: "Persoonlijke hulp bij je keuze", u2: "Waar mogelijk zelf getest", u3: "14 dagen bedenktijd",
      badge: "Zelf gevlogen door Tony",
      strip: [
        { t: "Deskundig advies", s: "van Tony en team" },
        { t: "14 dagen bedenktijd", s: "niet goed, geld terug" },
        { t: "Veilig betalen", s: "iDEAL, PayPal, Visa" },
        { t: "Snel verzonden", s: "uit eigen voorraad" },
      ],
      delTitle: "Drie manieren waarop wij leveren", delSub: "Zo weet je altijd waar je aan toe bent.",
      del: [
        { title: "Eigen voorraad", text: "Producten die we zelf op voorraad hebben. Voor 16:00 besteld, dezelfde werkdag verzonden.", tag: "Snel verzonden" },
        { title: "Via vaste groothandel", text: "Van onze betrouwbare partners. Meestal binnen 2–5 werkdagen bij jou thuis.", tag: "2–5 werkdagen" },
        { title: "Rechtstreeks van leverancier", text: "Rechtstreeks van de leverancier naar jou, voor een extra ruim assortiment.", tag: "Ruim assortiment" },
      ],
      popular: "Populaire vliegtuigen", allPlanes: "Bekijk alle vliegtuigen",
      cats: "Populaire categorieën",
      testTitle: "Zo test Tony elk vliegtuig",
      testText: "Waar het praktisch kan, vliegt Tony het model zelf in onze eigen tuin. Pas als het écht goed vliegt, komt het in de webshop.",
      testLink: "Bekijk de laatste testvideo's",
      famTitle: "Een familiebedrijf dat achter Tony staat",
      famText: "Achter Tony zorgt de familie voor inkoop, voorraad, verzending en service. Zo krijg je een betrouwbare shop met persoonlijke aandacht.",
      famLink: "Meer over ons",
      ctaTitle: "Twijfel je welk toestel bij je past?", ctaSub: "Beantwoord een paar korte vragen en we tonen de modellen die bij jou passen.",
    },
    catalog: {
      title: "Vliegtuigen", subtitle: "Voor elke piloot het perfecte model.",
      models: (n: number) => `${n} modellen`, results: (n: number) => `${n} resultaten`,
      filters: "Filters", clear: "Wissen", clearAll: "Alles wissen", sortBy: "Sorteer op:",
      show: (n: number) => `Toon ${n} resultaten`,
      allPlanes: "Alle vliegtuigen", partsTile: "Reserveonderdelen", partsSub: "Bekijk onderdelen",
      gCat: "Categorie", gLevel: "Ervaring", gWing: "Spanwijdte", gPower: "Aandrijving", gFul: "Levering", gPrice: "Prijs",
      emptyTitle: "Geen modellen gevonden", emptyText: "Pas je filters aan of wis ze om meer resultaten te zien.",
      searchChip: (q: string) => `Zoek: "${q}"`,
    },
    card: { inCart: "In mand" },
    product: {
      inclVat: "inclusief btw", exclVat: "exclusief btw", exclShip: "excl. verzending",
      expected: "Verwachte levertijd:", addCart: "In winkelmand", added: "Toegevoegd", save: "Bewaar",
      tonyTitle: "Tony's oordeel", stability: "Stabiliteit", speed: "Snelheid", agility: "Wendbaarheid", durability: "Duurzaamheid",
      outOf: "van de 10", strongPoint: "Sterkste punt", watchOut: "Aandachtspunt",
      niveau: "Niveau", vliegtijd: "Vliegtijd", bouwvorm: "Bouwvorm", spanwijdte: "Spanwijdte",
      summaryTitle: "Onze productsamenvatting",
      notTested: "Tony heeft dit model nog niet zelf getest. Deze samenvatting is gebaseerd op de productspecificaties en informatie van de leverancier: ",
      levering: "Levering & herkomst", shipsSep: "Dit artikel kan afzonderlijk van andere artikelen worden geleverd.",
      videoTitle: (n: string) => `Bekijk de ${n} in actie`, videoNote: "Demo: voorbeeldvideo — vervang door je eigen testvideo.",
      specs: "Specificaties", inBox: "In de doos", fbt: "Vaak samen gekocht", related: "Misschien ook interessant",
      add: "Toevoegen", chosen: "Gekozen", fbtSelected: (n: number) => `${n} accessoire(s) geselecteerd — samen`, addToCart: "Voeg toe aan winkelmand",
      specRows: { spanwijdte: "Spanwijdte", lengte: "Lengte", gewicht: "Vliegklaar gewicht", motor: "Motor", esc: "ESC", servos: "Servo's", accu: "Accu", zender: "Zender", materiaal: "Materiaal", niveau: "Ervaringsniveau", bouwvorm: "Bouwvorm" },
    },
    cartPage: {
      title: "Winkelmand", multi: "Je bestelling kan in meerdere pakketten worden geleverd.",
      shipment: (n: number) => `Zending ${n} —`, subtotal: (n: number) => `Subtotaal zending ${n}`,
      overview: "Overzicht", items: (n: number) => `Artikelen (${n})`, shipping: "Verzending", tbd: "Nog te berekenen",
      total: "Totaal", inclNote: "incl. btw, excl. verzendkosten", checkout: "Verder naar afrekenen",
      checkoutNote: "Afrekenen wordt gekoppeld zodra een betaalplatform is gekozen.", continue: "Verder winkelen",
      emptyTitle: "Je winkelmand is leeg", emptyText: "Ontdek onze RC-vliegtuigen en voeg je favoriete model toe.", emptyCta: "Bekijk de vliegtuigen",
      remove: "Verwijder",
    },
    kies: {
      heroPre: "Welk vliegtuig ", heroHi: "past bij jou?", heroSub: "Samen vinden we jouw perfecte RC-vliegtuig.",
      p1: "Voor beginners tot gevorderden", p2: "Waar mogelijk zelf getest door Tony", p3: "Persoonlijk advies van een familiebedrijf",
      start: "Start de kieshulp", all: "Bekijk alle 18 modellen",
      q: (a: number, b: number) => `Vraag ${a} van ${b}`, again: "Opnieuw", againFull: "Opnieuw beginnen",
      resultsTitle: "Jouw aanbevolen modellen", resultsSub: "Gebaseerd op je antwoorden. Transparante score — geen zwarte doos.",
      compare: "Vergelijk modellen",
      cModel: "Model", cNiveau: "Niveau", cVlieg: "Vliegtijd", cBereik: "Bereik", cWind: "Windgevoeligheid", cSpan: "Spanwijdte", cLever: "Type levering", cPrijs: "Prijs",
      helpTitle: "Hulp nodig bij je keuze?", helpText: "Ik help je graag persoonlijk verder. Stuur me een bericht, ik reageer snel!",
      whatsapp: "WhatsApp Tony", email: "Stuur een e-mail",
      promiseTitle: "Tony's belofte", pr1: "Eerlijk advies uit eigen ervaring", pr2: "Waar mogelijk zelf getest", pr3: "14 dagen bedenktijd",
      wind: { laag: "Laag", gemiddeld: "Gemiddeld" },
      questions: [
        { q: "Heb je eerder met een RC-vliegtuig gevlogen?", opts: [["beginner", "Nee, ik ben beginner"], ["advanced", "Ja, ik ben gevorderd"], ["expert", "Ik ben ervaren/expert"]] },
        { q: "Waar wil je vooral vliegen?", opts: [["klein", "Kleine ruimte / tuin"], ["groot", "Groot open veld"], ["any", "Maakt niet uit"]] },
        { q: "Wat past bij jou?", opts: [["rustig", "Rustig & stabiel"], ["sportief", "Sneller & sportiever"]] },
        { q: "Welke spanwijdte heeft je voorkeur?", opts: [["klein", "Klein (< 1000 mm)"], ["middel", "Middel (1000–1600 mm)"], ["groot", "Groot (> 1600 mm)"], ["any", "Geen voorkeur"]] },
        { q: "Wat is je budget?", opts: [["laag", "Tot € 100"], ["middel", "€ 100 – € 175"], ["hoog", "Meer dan € 175"], ["any", "Geen voorkeur"]] },
      ],
    },
    over: {
      title: "Van vliegers, voor vliegers",
      sub: "Tony's RC Airplanes is een familiebedrijf. Tony is dol op RC-vliegen en is het gezicht van de winkel. Waar het praktisch kan, vliegt hij de modellen zelf voordat ze in de webshop komen. Zijn ouders zorgen voor de betrouwbare zakelijke kant.",
      cta: "Bekijk de vliegtuigen",
      cards: [
        { title: "Tony test waar mogelijk", text: "Als het praktisch en veilig kan, vliegt Tony het model zelf en deelt hij een eerlijk oordeel. Niet elk model is persoonlijk getest — dat zeggen we er altijd bij." },
        { title: "Eerlijk & transparant", text: "We tonen duidelijk hoe een product geleverd wordt en wat je kunt verwachten. Geen loze beloftes of verzonnen reviews." },
        { title: "Persoonlijke hulp", text: "Een klein team met korte lijnen. Twijfel je over je keuze? We helpen je graag persoonlijk verder." },
      ],
      bandTitle: "Klein team, grote passie voor vliegen",
      bandText: "Onze belofte: een zorgvuldig gekozen assortiment, eerlijk advies en persoonlijke service — zodat jij met vertrouwen jouw eerste (of volgende) toestel kiest.",
      bandCta: "Start de kieshulp",
    },
    footer: {
      about: "Een familiebedrijf voor RC-vliegtuigen. Eerlijk advies, een zorgvuldig gekozen assortiment en waar mogelijk persoonlijk getest door Tony.",
      colService: "Klantenservice", service: ["Contact", "Verzending & levering", "Retourneren", "Garantie"],
      colInfo: "Informatie", info: ["Over Tony", "Kieshulp", "Veelgestelde vragen", "Handleidingen", "Privacy & voorwaarden"],
      colFollow: "Volg Tony", followNote: "Sociale kanalen worden toegevoegd zodra ze live zijn.",
      copyright: "familiebedrijf.", demo: "Demo-omgeving · voorbeelddata, nog te vervangen vóór livegang.",
    },
    placeholder: {
      generic: "Deze categorie wordt in een volgende fase gevuld. Het assortiment is opgezet om eenvoudig uit te breiden met onderdelen, zenders, accu's, laders en accessoires.",
      shop: "Bekijk de vliegtuigen", help: "Start de kieshulp",
      onderdelen: { title: "Onderdelen", intro: "Reserveonderdelen om je toestel weer snel de lucht in te krijgen." },
      accus: { title: "Accu's & Elektronica", intro: "LiPo-accu's, laders, ESC's en zenders — alles om te blijven vliegen." },
      accessoires: { title: "Accessoires", intro: "Propellers, gereedschap, draagtassen en handige extra's." },
      merken: { title: "Merken", intro: "Een overzicht van de merken die we voeren volgt binnenkort." },
      aanbiedingen: { title: "Aanbiedingen", intro: "Onze actuele aanbiedingen verschijnen hier zodra ze live zijn." },
    },
    notFound: { title: "Deze pagina is de lucht in gevlogen", text: "De pagina die je zoekt bestaat niet (meer). Kies hieronder je koers.", home: "Naar de home", planes: "Bekijk de vliegtuigen" },
  },

  de: {
    demo: "Demo-Umgebung — alle Produkte, Preise und Texte sind Beispieldaten und müssen vor dem Livegang ersetzt werden.",
    search: "Modelle, Teile oder Marken suchen…",
    searchShort: "Modell suchen…",
    cart: "Warenkorb",
    nav: {
      vliegtuigen: "Flugzeuge", onderdelen: "Ersatzteile", accus: "Akkus & Elektronik",
      accessoires: "Zubehör", merken: "Marken", aanbiedingen: "Angebote",
      kieshulp: "Kaufberatung", overTony: "Über Tony",
    },
    trust: {
      voorraad: "Versand ab eigenem Lager", getest: "Wenn möglich selbst getestet",
      hulp: "Persönliche Kaufberatung", bedenktijd: "14 Tage Widerrufsrecht",
    },
    level: { beginner: "Anfänger", advanced: "Fortgeschritten", expert: "Experte" },
    power: { electric: "Elektrisch", fuel: "Verbrenner" },
    stockLabel: "Auf Lager",
    cat: {
      "beginner-trainer": "Anfänger & Trainer", "stunt-3d": "Stunt & 3D",
      warbirds: "Warbirds", gliders: "Segler", scale: "Scale",
    } as Record<Category, string>,
    ful: {
      own_stock: { badge: "AUF LAGER", customer: "Direkt ab eigenem Lager", origin: "Wird direkt aus unserem eigenen Lager versendet." },
      wholesaler: { badge: "GROSSHANDEL", customer: "Über Großhändler", origin: "Wird für dich bei unserem festen Großhändler bestellt." },
      supplier_direct: { badge: "LIEFERANT", customer: "Direkt vom Lieferanten", origin: "Wird direkt vom Lieferanten an dich versendet." },
    } as Record<FulfillmentType, { badge: string; customer: string; origin: string }>,
    cutoff: "Bis 16:00 Uhr bestellt, am selben Werktag versendet*",
    delivery: (min: number, max: number) =>
      min <= 1 && max <= 1 ? "1 Werktag" : min === max ? `${min} Werktage` : `${min}–${max} Werktage`,
    wingspanOpt: { lt800: "< 800 mm", "800-1200": "800–1200 mm", "1200-1600": "1200–1600 mm", gt1600: "> 1600 mm" } as Record<string, string>,
    sort: { populair: "Beliebt", "prijs-op": "Preis aufsteigend", "prijs-af": "Preis absteigend", nieuwste: "Neueste", snelst: "Schnellste Lieferung" } as Record<string, string>,

    home: {
      heroPre: "RC-Fliegen beginnt mit einem Modell, das ", heroHi: "wirklich", heroPost: " zu dir passt.",
      heroSub: "Von sofort lieferbaren Anfängermodellen bis zu einem breiteren Sortiment über unsere festen Partner. Mit ehrlicher Beratung von Tony und seiner Familie.",
      ctaShop: "Flugzeuge ansehen", ctaHelp: "Kaufberatung starten",
      u1: "Persönliche Kaufberatung", u2: "Wenn möglich selbst getestet", u3: "14 Tage Widerrufsrecht",
      badge: "Selbst geflogen von Tony",
      strip: [
        { t: "Fachkundige Beratung", s: "von Tony und Team" },
        { t: "14 Tage Widerruf", s: "nicht zufrieden, Geld zurück" },
        { t: "Sicher bezahlen", s: "iDEAL, PayPal, Visa" },
        { t: "Schneller Versand", s: "ab eigenem Lager" },
      ],
      delTitle: "Drei Wege, wie wir liefern", delSub: "So weißt du immer, woran du bist.",
      del: [
        { title: "Eigenes Lager", text: "Produkte, die wir selbst vorrätig haben. Bis 16:00 Uhr bestellt, am selben Werktag versendet.", tag: "Schneller Versand" },
        { title: "Über festen Großhändler", text: "Von unseren zuverlässigen Partnern. Meist innerhalb von 2–5 Werktagen bei dir zu Hause.", tag: "2–5 Werktage" },
        { title: "Direkt vom Lieferanten", text: "Direkt vom Lieferanten zu dir, für ein besonders breites Sortiment.", tag: "Breites Sortiment" },
      ],
      popular: "Beliebte Flugzeuge", allPlanes: "Alle Flugzeuge ansehen",
      cats: "Beliebte Kategorien",
      testTitle: "So testet Tony jedes Flugzeug",
      testText: "Wo es praktisch möglich ist, fliegt Tony das Modell selbst in unserem eigenen Garten. Erst wenn es wirklich gut fliegt, kommt es in den Shop.",
      testLink: "Die neuesten Testvideos ansehen",
      famTitle: "Ein Familienbetrieb hinter Tony",
      famText: "Hinter Tony kümmert sich die Familie um Einkauf, Lager, Versand und Service. So bekommst du einen zuverlässigen Shop mit persönlicher Betreuung.",
      famLink: "Mehr über uns",
      ctaTitle: "Unsicher, welches Modell zu dir passt?", ctaSub: "Beantworte ein paar kurze Fragen und wir zeigen dir die passenden Modelle.",
    },
    catalog: {
      title: "Flugzeuge", subtitle: "Für jeden Piloten das perfekte Modell.",
      models: (n: number) => `${n} Modelle`, results: (n: number) => `${n} Ergebnisse`,
      filters: "Filter", clear: "Zurücksetzen", clearAll: "Alles zurücksetzen", sortBy: "Sortieren nach:",
      show: (n: number) => `${n} Ergebnisse anzeigen`,
      allPlanes: "Alle Flugzeuge", partsTile: "Ersatzteile", partsSub: "Ersatzteile ansehen",
      gCat: "Kategorie", gLevel: "Erfahrung", gWing: "Spannweite", gPower: "Antrieb", gFul: "Lieferung", gPrice: "Preis",
      emptyTitle: "Keine Modelle gefunden", emptyText: "Passe deine Filter an oder setze sie zurück, um mehr Ergebnisse zu sehen.",
      searchChip: (q: string) => `Suche: „${q}“`,
    },
    card: { inCart: "In den Korb" },
    product: {
      inclVat: "inkl. MwSt.", exclVat: "zzgl. MwSt.", exclShip: "zzgl. Versand",
      expected: "Voraussichtliche Lieferzeit:", addCart: "In den Warenkorb", added: "Hinzugefügt", save: "Merken",
      tonyTitle: "Tonys Urteil", stability: "Stabilität", speed: "Geschwindigkeit", agility: "Wendigkeit", durability: "Haltbarkeit",
      outOf: "von 10", strongPoint: "Stärke", watchOut: "Zu beachten",
      niveau: "Niveau", vliegtijd: "Flugzeit", bouwvorm: "Bauform", spanwijdte: "Spannweite",
      summaryTitle: "Unsere Produktzusammenfassung",
      notTested: "Tony hat dieses Modell noch nicht selbst getestet. Diese Zusammenfassung basiert auf den Produktdaten und Informationen des Lieferanten: ",
      levering: "Lieferung & Herkunft", shipsSep: "Dieser Artikel kann getrennt von anderen Artikeln geliefert werden.",
      videoTitle: (n: string) => `Sieh dir die ${n} in Aktion an`, videoNote: "Demo: Beispielvideo — durch dein eigenes Testvideo ersetzen.",
      specs: "Spezifikationen", inBox: "Im Lieferumfang", fbt: "Häufig zusammen gekauft", related: "Vielleicht auch interessant",
      add: "Hinzufügen", chosen: "Gewählt", fbtSelected: (n: number) => `${n} Zubehör ausgewählt — zusammen`, addToCart: "In den Warenkorb legen",
      specRows: { spanwijdte: "Spannweite", lengte: "Länge", gewicht: "Fluggewicht", motor: "Motor", esc: "ESC", servos: "Servos", accu: "Akku", zender: "Sender", materiaal: "Material", niveau: "Erfahrungsniveau", bouwvorm: "Bauform" },
    },
    cartPage: {
      title: "Warenkorb", multi: "Deine Bestellung kann in mehreren Paketen geliefert werden.",
      shipment: (n: number) => `Sendung ${n} —`, subtotal: (n: number) => `Zwischensumme Sendung ${n}`,
      overview: "Übersicht", items: (n: number) => `Artikel (${n})`, shipping: "Versand", tbd: "Wird berechnet",
      total: "Gesamt", inclNote: "inkl. MwSt., zzgl. Versandkosten", checkout: "Weiter zur Kasse",
      checkoutNote: "Die Kasse wird angebunden, sobald ein Zahlungsanbieter gewählt ist.", continue: "Weiter einkaufen",
      emptyTitle: "Dein Warenkorb ist leer", emptyText: "Entdecke unsere RC-Flugzeuge und füge dein Lieblingsmodell hinzu.", emptyCta: "Flugzeuge ansehen",
      remove: "Entfernen",
    },
    kies: {
      heroPre: "Welches Flugzeug ", heroHi: "passt zu dir?", heroSub: "Gemeinsam finden wir dein perfektes RC-Flugzeug.",
      p1: "Für Anfänger bis Fortgeschrittene", p2: "Wenn möglich selbst von Tony getestet", p3: "Persönliche Beratung eines Familienbetriebs",
      start: "Kaufberatung starten", all: "Alle 18 Modelle ansehen",
      q: (a: number, b: number) => `Frage ${a} von ${b}`, again: "Neu starten", againFull: "Neu beginnen",
      resultsTitle: "Deine empfohlenen Modelle", resultsSub: "Basierend auf deinen Antworten. Transparente Bewertung — keine Blackbox.",
      compare: "Modelle vergleichen",
      cModel: "Modell", cNiveau: "Niveau", cVlieg: "Flugzeit", cBereik: "Reichweite", cWind: "Windempfindlichkeit", cSpan: "Spannweite", cLever: "Lieferart", cPrijs: "Preis",
      helpTitle: "Hilfe bei der Auswahl?", helpText: "Ich helfe dir gerne persönlich weiter. Schreib mir, ich antworte schnell!",
      whatsapp: "WhatsApp Tony", email: "E-Mail schreiben",
      promiseTitle: "Tonys Versprechen", pr1: "Ehrliche Beratung aus eigener Erfahrung", pr2: "Wenn möglich selbst getestet", pr3: "14 Tage Widerrufsrecht",
      wind: { laag: "Niedrig", gemiddeld: "Mittel" },
      questions: [
        { q: "Bist du schon einmal ein RC-Flugzeug geflogen?", opts: [["beginner", "Nein, ich bin Anfänger"], ["advanced", "Ja, ich bin fortgeschritten"], ["expert", "Ich bin erfahren/Experte"]] },
        { q: "Wo möchtest du vor allem fliegen?", opts: [["klein", "Kleiner Raum / Garten"], ["groot", "Großes offenes Feld"], ["any", "Egal"]] },
        { q: "Was passt zu dir?", opts: [["rustig", "Ruhig & stabil"], ["sportief", "Schneller & sportlicher"]] },
        { q: "Welche Spannweite bevorzugst du?", opts: [["klein", "Klein (< 1000 mm)"], ["middel", "Mittel (1000–1600 mm)"], ["groot", "Groß (> 1600 mm)"], ["any", "Keine Präferenz"]] },
        { q: "Was ist dein Budget?", opts: [["laag", "Bis 100 €"], ["middel", "100 € – 175 €"], ["hoog", "Mehr als 175 €"], ["any", "Keine Präferenz"]] },
      ],
    },
    over: {
      title: "Von Piloten, für Piloten",
      sub: "Tony's RC Airplanes ist ein Familienbetrieb. Tony liebt den Modellflug und ist das Gesicht des Shops. Wo es praktisch möglich ist, fliegt er die Modelle selbst, bevor sie in den Shop kommen. Seine Eltern kümmern sich um die zuverlässige geschäftliche Seite.",
      cta: "Flugzeuge ansehen",
      cards: [
        { title: "Tony testet, wo möglich", text: "Wenn es praktisch und sicher möglich ist, fliegt Tony das Modell selbst und teilt ein ehrliches Urteil. Nicht jedes Modell ist persönlich getestet — das sagen wir immer dazu." },
        { title: "Ehrlich & transparent", text: "Wir zeigen klar, wie ein Produkt geliefert wird und was du erwarten kannst. Keine leeren Versprechen oder erfundenen Bewertungen." },
        { title: "Persönliche Hilfe", text: "Ein kleines Team mit kurzen Wegen. Unsicher bei deiner Wahl? Wir helfen dir gerne persönlich weiter." },
      ],
      bandTitle: "Kleines Team, große Leidenschaft fürs Fliegen",
      bandText: "Unser Versprechen: ein sorgfältig ausgewähltes Sortiment, ehrliche Beratung und persönlicher Service — damit du mit Vertrauen dein erstes (oder nächstes) Modell wählst.",
      bandCta: "Kaufberatung starten",
    },
    footer: {
      about: "Ein Familienbetrieb für RC-Flugzeuge. Ehrliche Beratung, ein sorgfältig ausgewähltes Sortiment und wenn möglich persönlich von Tony getestet.",
      colService: "Kundenservice", service: ["Kontakt", "Versand & Lieferung", "Rückgabe", "Garantie"],
      colInfo: "Informationen", info: ["Über Tony", "Kaufberatung", "Häufige Fragen", "Anleitungen", "Datenschutz & AGB"],
      colFollow: "Folge Tony", followNote: "Social-Media-Kanäle werden hinzugefügt, sobald sie live sind.",
      copyright: "Familienbetrieb.", demo: "Demo-Umgebung · Beispieldaten, vor dem Livegang zu ersetzen.",
    },
    placeholder: {
      generic: "Diese Kategorie wird in einer nächsten Phase gefüllt. Das Sortiment ist so aufgebaut, dass es sich einfach um Ersatzteile, Sender, Akkus, Ladegeräte und Zubehör erweitern lässt.",
      shop: "Flugzeuge ansehen", help: "Kaufberatung starten",
      onderdelen: { title: "Ersatzteile", intro: "Ersatzteile, um dein Modell schnell wieder in die Luft zu bekommen." },
      accus: { title: "Akkus & Elektronik", intro: "LiPo-Akkus, Ladegeräte, ESCs und Sender — alles, um weiter zu fliegen." },
      accessoires: { title: "Zubehör", intro: "Propeller, Werkzeug, Transporttaschen und praktische Extras." },
      merken: { title: "Marken", intro: "Eine Übersicht der geführten Marken folgt in Kürze." },
      aanbiedingen: { title: "Angebote", intro: "Unsere aktuellen Angebote erscheinen hier, sobald sie live sind." },
    },
    notFound: { title: "Diese Seite ist davongeflogen", text: "Die gesuchte Seite gibt es nicht (mehr). Wähle unten deinen Kurs.", home: "Zur Startseite", planes: "Flugzeuge ansehen" },
  },
};

export function useUI(): Dict {
  const { lang } = useLang();
  return UI[lang];
}
