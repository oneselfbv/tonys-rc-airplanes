import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PRODUCTS, getProductBySlug, getProductById, getAccessoryById, CATEGORY_LABELS } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { FulfillmentStatus } from "@/components/FulfillmentBadge";
import { deliveryText } from "@/lib/fulfillment";
import ProductGallery from "@/components/product/ProductGallery";
import AddToCart from "@/components/product/AddToCart";
import TrustRow from "@/components/product/TrustRow";
import TonyReview from "@/components/product/TonyReview";
import FulfillmentInfoCard from "@/components/product/FulfillmentInfoCard";
import ProductVideo from "@/components/product/ProductVideo";
import ProductSpecs from "@/components/product/ProductSpecs";
import BoxContents from "@/components/product/BoxContents";
import FrequentlyBoughtTogether from "@/components/product/FrequentlyBoughtTogether";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProductBySlug(params.slug);
  if (!p) return { title: "Product niet gevonden" };
  return {
    title: `${p.name} kopen — ${p.shortDescription}`,
    description: p.description.slice(0, 155),
    alternates: { canonical: `/vliegtuigen/${p.slug}` },
    openGraph: { title: p.name, description: p.shortDescription, type: "website" },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const accessories = product.accessoryProductIds.map(getAccessoryById).filter(Boolean) as NonNullable<ReturnType<typeof getAccessoryById>>[];
  const related = product.relatedProductIds.map(getProductById).filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Vliegtuigen", item: "/vliegtuigen" },
      { "@type": "ListItem", position: 3, name: product.name },
    ],
  };

  return (
    <div className="container py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* Breadcrumb */}
      <nav className="mb-4 text-sm text-ink-soft" aria-label="Kruimelpad">
        <Link href="/" className="hover:text-ink">Home</Link> ›{" "}
        <Link href="/vliegtuigen" className="hover:text-ink">Vliegtuigen</Link> ›{" "}
        <Link href={`/vliegtuigen?categorie=${product.category}`} className="hover:text-ink">{CATEGORY_LABELS[product.category]}</Link> ›{" "}
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Bovenste sectie */}
      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} hasVideo={!!product.video} />

        <div>
          <h1 className="font-head text-2xl font-bold text-ink md:text-3xl">{product.name}</h1>
          <p className="mt-1 text-ink-soft">{product.shortDescription} · {product.buildType}</p>

          <div className="mt-4 font-head text-3xl font-bold text-ink">{formatPrice(product.price)}</div>
          <p className="text-xs text-ink-soft">{product.vatIncluded ? "inclusief btw" : "exclusief btw"} · excl. verzending</p>

          <div className="mt-3">
            <FulfillmentStatus info={product.fulfillment} />
            <p className="mt-1 text-sm text-ink-soft">
              Verwachte levertijd: {deliveryText(product.fulfillment.estimatedDeliveryMinDays, product.fulfillment.estimatedDeliveryMaxDays)}
            </p>
          </div>

          <div className="mt-5">
            <AddToCart productId={product.id} productName={product.name} />
          </div>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-stock-600" aria-hidden /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Zekerheden */}
      <div className="mt-6">
        <TrustRow fulfillment={product.fulfillment} />
      </div>

      {/* Tony's oordeel + levering */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <TonyReview product={product} />
        <FulfillmentInfoCard info={product.fulfillment} />
      </div>

      {/* Video */}
      {product.video && (
        <div className="mt-8">
          <ProductVideo url={product.video.url} poster={product.video.poster} title={product.name} />
        </div>
      )}

      {/* Specs + In de doos */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-head text-lg font-bold text-ink">Specificaties</h2>
          <ProductSpecs product={product} />
        </div>
        <div>
          <h2 className="mb-3 font-head text-lg font-bold text-ink">In de doos</h2>
          <BoxContents items={product.boxContents} />
        </div>
      </div>

      {/* Vaak samen gekocht */}
      {accessories.length > 0 && (
        <div className="mt-10">
          <FrequentlyBoughtTogether accessories={accessories} />
        </div>
      )}

      {/* Gerelateerd */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 font-head text-xl font-bold text-ink">Misschien ook interessant</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {related.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
