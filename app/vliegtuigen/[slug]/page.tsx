import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug, getProductById, getAccessoryById } from "@/lib/products";
import ProductView from "@/components/product/ProductView";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProductBySlug(params.slug);
  if (!p) return { title: "Product niet gevonden" };
  return {
    title: `${p.name} — ${p.shortDescription}`,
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ProductView product={product} accessories={accessories} related={related} />
    </>
  );
}
