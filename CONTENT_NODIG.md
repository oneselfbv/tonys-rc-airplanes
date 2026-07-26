# Nog te vervangen vóór livegang (demo → echt)

Alles hieronder is nu **voorbeelddata/placeholder** en moet worden vervangen en inhoudelijk
gecontroleerd voordat de winkel live gaat.

## Producten & prijzen (`lib/products.ts`)
- [ ] Echte productnamen, merken, omschrijvingen en specificaties (nu fictieve "Demo Brand"-modellen).
- [ ] Echte prijzen, btw en eventuele `compareAtPrice`.
- [ ] Echte SKU's en `supplierSku` per leverancier.
- [ ] Echte voorraadaantallen (`stockQuantity`) en beschikbaarheid.
- [ ] `testedByTony` alleen `true` zetten wanneer Tony het model echt heeft getest; anders geen oordeel.
- [ ] Echte accessoires voor "Vaak samen gekocht" (`ACCESSORIES`).

## Afbeeldingen & video
Aanbevolen formaten (echte foto's zijn 1-op-1 vervangbaar):
- [ ] **Productfoto's**: verhouding **4:3**, aanbevolen ≥ **1200 × 900 px**, meerdere per product.
- [ ] **Categorie-afbeeldingen**: 4:3.
- [ ] **Hero-afbeelding(en)**: ± **1600 × 1000 px**.
- [ ] **Tony-foto** (rond, ± 200 × 200 px) — privacybewust, zonder achternaam.
- [ ] **Productvideo's**: echte YouTube/Vimeo-embed-URL + poster (nu een demo-embed).
- [ ] Vervang `components/PlaneImage.tsx` door een `<img>`/`next/image` met dezelfde 4:3-wrapper.

## Logo & merk
- [ ] Definitief **SVG-logo** (nu een tijdelijk typografisch woordmerk + plane-icoon).

## Reviews & vertrouwen
- [ ] Echte reviews/beoordelingen koppelen (bijv. via een reviewplatform). Pas dán sterren tonen.
- [ ] Geen Trustpilot-/keurmerkclaims zonder echte bron.

## Bedrijfsgegevens (footer)
- [ ] KvK-nummer, btw-nummer, bedrijfsnaam en contact-e-mail (nu `00000000` / placeholder).
- [ ] Echte social-media-links (worden pas getoond als ze bestaan).
- [ ] Pagina's: Verzending & levering, Retourneren, Garantie, Privacy & voorwaarden, FAQ, Handleidingen.

## Logistiek & juridisch (`lib/fulfillment.ts`)
- [ ] Echte levertijden per leverwijze en per product/leverancier (nu: eigen 1 dag, groothandel 2–5, leverancier 5–7).
- [ ] Echte cut-offtijd voor "vandaag verzonden" (nu 16:00, als voorbeeld).
- [ ] Verzendkosten en gratis-verzenddrempel (nu "nog te berekenen").

## Techniek vóór livegang
- [ ] Checkout/betaling koppelen (Shopify/WooCommerce/Mollie/…); knop leidt nu naar een placeholder.
- [ ] E-mail/analytics koppelen (`lib/analytics.ts`).
- [ ] Cookie-/privacybanner indien nodig.
- [ ] `metadataBase` en canonicals naar het definitieve domein zetten (`app/layout.tsx`).
