# Tony's RC Airplanes — webshop (eerste versie)

Een hoogwaardige, volledig responsive webshop-frontend voor **Tony's RC Airplanes**, een
familiebedrijf voor RC-vliegtuigen. Gebouwd met **Next.js (App Router) + TypeScript + Tailwind CSS**.

> **Demo-omgeving.** Alle producten, prijzen, teksten en afbeeldingen zijn voorbeelddata en moeten
> vóór livegang worden vervangen. Zie `CONTENT_NODIG.md`.

## Snel starten

```bash
npm install
npm run dev      # ontwikkelserver op http://localhost:3000
# of productie:
npm run build
npm run start
```

Node 18+ aanbevolen. Er is geen `.env` nodig voor de demo.

## Deployen op Vercel
Importeer de repo op https://vercel.com/new (framework: **Next.js**, geen extra instellingen nodig)
en klik **Deploy**. Domein koppelen doe je onder **Settings → Domains**.

## Routes

| Route | Inhoud |
|-------|--------|
| `/` | Homepage (hero, leverwijzen, populaire modellen, categorieën, familiebedrijf, kieshulp-CTA) |
| `/vliegtuigen` | Catalogus: categorietegels, filters (URL-gebaseerd), sorteren, zoeken, 18 modellen |
| `/vliegtuigen/[slug]` | Dynamische productpagina (gallery, koop, Tony's oordeel, levering, video, specs, in de doos, vaak samen gekocht) |
| `/winkelmand` | Winkelmand met leveringsgroepen (localStorage) |
| `/keuzehulp` | Kieshulp (5 vragen, regelgebaseerde aanbeveling + vergelijkingstabel) |
| `/over-tony` | Merk-/familieverhaal |
| `/onderdelen`, `/accus-elektronica`, `/accessoires`, `/merken`, `/aanbiedingen` | Nette placeholderpagina's |

Filters werken via URL-queryparameters, bijv.
`/vliegtuigen?categorie=beginner-trainer&ervaring=beginner&levering=own_stock&sort=populair`
(deelbaar en herstelbaar).

## Waar wordt de productdata beheerd?
Alle data staat centraal in **`lib/`**, gescheiden van presentatie:

- `lib/products.ts` — de 18 producten + accessoires (**seed/demodata**, duidelijk gemarkeerd) en lookups.
- `lib/types.ts` — alle datatypes (`Product`, `FulfillmentInfo`, enz.).
- `lib/fulfillment.ts` — centrale **leveringsconfiguratie** (labels, kleuren, levertijden). Niet hardcoded in componenten.
- `lib/catalog.ts` — filter-, sorteer- en zoeklogica (los van UI).
- `lib/cart.tsx` — winkelmand (React context + localStorage), groepering per leverwijze.
- `lib/format.ts` — Nederlandse prijs-/getalnotatie (`€ 129,95`).
- `lib/analytics.ts` — lichte event-adapter (nog geen provider gekoppeld).

Componenten staan in `components/` (o.a. `layout/`, `product/`), pagina's in `app/`.

## Later koppelen aan een commerce-backend
De frontend is bewust ontkoppeld van de databron. Om te koppelen aan **Shopify / WooCommerce /
Medusa / een eigen API**:

1. Vervang de inhoud van `lib/products.ts` door data uit je backend (behoud het `Product`-type,
   of pas het type één keer aan). De rest van de app leest alleen via de lookups
   (`getProductBySlug`, `getProductById`, `categoryCounts`, …).
2. Maak `getProductBySlug`/lijst-fetches desgewenst `async` en haal ze server-side op.
3. Voeg voorraad-/prijssynchronisatie toe in `lib/fulfillment.ts` (bijv. een feed voor groothandel/leverancier).
4. Vervang de knop **"Verder naar afrekenen"** (`/winkelmand`) door je echte checkout/betaalflow.
5. Koppel `lib/analytics.ts` aan GA4 / Plausible / Matomo (één functie).

## Belangrijke keuzes / afwijkingen
- **Geen sterren/reviews getoond** — er is geen echte reviewdata, dus we tonen bewust geen
  (nep)beoordelingen of Trustpilot. Componenten zijn voorbereid; zet reviewdata aan zodra die echt is.
- **Placeholder-afbeeldingen** zijn zelfgemaakte SVG-illustraties (4:3), géén productfoto's. Echte
  foto's zijn 1-op-1 vervangbaar zonder layoutwijziging.
- **Fonts** (Barlow Semi Condensed + Inter) worden via Google Fonts geladen; zonder internet valt
  het netjes terug op systeemfonts.
- **Mobiele catalogus** gebruikt een compacte 2-koloms kaartweergave met filter-drawer (echt mobiel
  heringedeeld, geen verkleinde desktop).

## Toegankelijkheid & performance
Semantische HTML, zichtbare focusstates, toetsenbordbediening, `prefers-reduced-motion`, alt-teksten,
lazy video (laadt pas na klik), en vaste beeldverhoudingen tegen layout shifts.
