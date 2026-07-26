# Opleverrapport — Tony's RC Airplanes (eerste versie)

## 1. Wat is gebouwd
Een volledig responsive webshop-frontend met homepage, catalogus (18 modellen), dynamische
productpagina's, gemengde winkelmand, kieshulp met vergelijking, merkpagina en nette
placeholderpagina's. Het hybride leveringsmodel (eigen voorraad / groothandel / rechtstreeks van
leverancier) is overal consistent doorgevoerd. De visuele richting van de vier mock-ups is
aangehouden: navy header met trust-balk, oranje CTA's, drie gekleurde leverwijzen (groen/amber/paars),
Tony's oordeel-blok en de kieshulp met vergelijkingstabel.

## 2. Werkende routes
`/` · `/vliegtuigen` · `/vliegtuigen/[slug]` (18 slugs, statisch gegenereerd) · `/winkelmand` ·
`/keuzehulp` · `/over-tony` · `/onderdelen` · `/accus-elektronica` · `/accessoires` · `/merken` ·
`/aanbiedingen` · plus 404-pagina. Totaal **31 pagina's** gegenereerd.

## 3. Stack & architectuur
Next.js 14 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS 3 · lucide-react icons.
Data, presentatie en leveringslogica zijn gescheiden (`lib/` vs `components/` vs `app/`).
Statisch te hosten op Vercel; frontend is ontkoppeld en later koppelbaar aan een commerce-backend.

## 4. Belangrijkste componenten
- Layout: `Header` (2-laags, trust-balk, zoekveld, mobiel drawer-menu), `Footer`, `DemoBanner`.
- Catalogus: `CatalogClient` (filters/sort/zoek/chips/mobiele drawer), `ProductCard`, `PlaneImage`.
- Product: `ProductGallery`, `AddToCart`, `TrustRow`, `TonyReview`, `FulfillmentInfoCard`,
  `ProductVideo`, `ProductSpecs`, `BoxContents`, `FrequentlyBoughtTogether`.
- Winkelmand: leveringsgroepen + samenvatting (`app/winkelmand`), `lib/cart.tsx` (context + localStorage).
- Kieshulp: 5 vragen, regelgebaseerde score, top-6 + vergelijkingstabel.

## 5. Hybride leveringsmodel
Centraal type `FulfillmentType = own_stock | wholesaler | supplier_direct` met een
`FulfillmentInfo` per product en een centrale config in `lib/fulfillment.ts` (labels, kleuren,
levertijden). Eén consistente stijl per leverwijze: groen = eigen voorraad, amber = groothandel,
paars = rechtstreeks van leverancier. Levertijden komen uit data, niet uit componenten.
Verdeling seed: 3 eigen voorraad, 7 groothandel, 8 leverancier.

## 6. Uitgevoerde tests
- **Productie-build**: `npm run build` slaagt, geen TypeScript-fouten, 31 pagina's gegenereerd.
- **Runtime-check** met headless Chromium (desktop 1280px en mobiel 390px) op home, catalogus,
  gefilterde catalogus, productpagina (getest én ongetest model), kieshulp en winkelmand.
- **Console**: geen applicatie-consolefouten. De enige meldingen zijn geblokkeerde *externe*
  resources in de testsandbox (Google Fonts) — die laden gewoon op Vercel.
- **Functioneel geverifieerd**: filters + URL-params, sorteren, zoeken, leverbadges, Tony's oordeel
  alleen bij `testedByTony`, winkelmand-groepering per leverwijze met subtotalen, kieshulp-aanbeveling.
- **Screenshots** meegeleverd in de map `_screenshots/` (desktop + mobiel).

## 7. Bekende beperkingen
- Demodata: alle producten/prijzen/teksten/afbeeldingen zijn placeholders (zie `CONTENT_NODIG.md`).
- Geen echte checkout/betaling — de knop "Verder naar afrekenen" is een placeholder tot een
  betaalplatform is gekozen.
- Geen sterren/reviews getoond (bewust, geen echte reviewdata).
- Afbeeldingen zijn SVG-illustraties, geen productfoto's.
- Kieshulp-aanbeveling is een transparante regelscore (geen AI), zoals gevraagd voor fase 1.

## 8. Lokaal starten
```bash
npm install
npm run dev     # http://localhost:3000
```

## 9. Nog benodigde echte content
Zie `CONTENT_NODIG.md` (producten, foto's/video, logo, reviews, KvK/btw, levertijden, checkout).

## 10. Gewijzigde/aangemaakte bestanden
Volledig nieuw project. Kern: `app/**` (pagina's), `components/**` (UI), `lib/**` (data/logica/cart),
config (`package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.mjs`, `postcss.config.mjs`),
en documentatie (`README.md`, `CONTENT_NODIG.md`, dit rapport).

## 11. Deployment
**Niet** automatisch gedeployed. Het project is build-geverifieerd en klaar om op Vercel te importeren
(zie README). Er zijn geen orders, e-mails, DNS-wijzigingen of betaalinstellingen aangeraakt.
