import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/db";
import { siteConfig } from "@/lib/config";
import ProductDetailClient from "./ProductDetailClient";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let product;
  try {
    product = await getProductBySlug(slug);
  } catch {
    // Supabase not configured
  }

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | ${siteConfig.name}`,
    description: product.description?.slice(0, 160) || `${product.name} - ${siteConfig.name}`,
    openGraph: {
      title: product.name,
      description: product.description?.slice(0, 160) || "",
      images: product.images?.[0]?.url ? [{ url: product.images[0].url }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  let product;
  let relatedProducts;
  let error: string | null = null;

  try {
    product = await getProductBySlug(slug);
    if (product) {
      relatedProducts = await getRelatedProducts(
        product.id,
        product.category_id || ""
      );
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load product";
  }

  if (!product && !error) {
    notFound();
  }

  return (
    <div className="container-custom section-padding">
      <nav className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900">{product?.name || "Product"}</span>
      </nav>

      {error && (
        <div className="rounded-lg bg-accent-50 p-6 text-center">
          <p className="text-accent-800">{error}</p>
          <p className="mt-2 text-sm text-accent-600">
            Configure Supabase credentials in .env.local to view products.
          </p>
        </div>
      )}

      {product && (
        <ProductDetailClient
          product={product}
          relatedProducts={relatedProducts || []}
        />
      )}
    </div>
  );
}
