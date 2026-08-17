import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getProducts } from "@/lib/db";
import { siteConfig } from "@/lib/config";
import ProductGrid from "@/components/products/ProductGrid";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let category;
  try {
    category = await getCategoryBySlug(slug);
  } catch {
    // Supabase not configured
  }

  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${category.name} | ${siteConfig.name}`,
    description: category.description || `Browse ${category.name} at ${siteConfig.name}`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  let category;
  let products;
  let error: string | null = null;

  try {
    category = await getCategoryBySlug(slug);
    if (category) {
      const result = await getProducts({ category: slug, limit: 50 });
      products = result.products;
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load category";
  }

  if (!category && !error) {
    notFound();
  }

  return (
    <div className="container-custom section-padding">
      <nav className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900">{category?.name || "Category"}</span>
      </nav>

      {error && (
        <div className="mb-8 rounded-lg bg-accent-50 p-6 text-center">
          <p className="text-accent-800">{error}</p>
          <p className="mt-2 text-sm text-accent-600">
            Configure Supabase credentials in .env.local to view categories.
          </p>
        </div>
      )}

      {category && (
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900">
              {category.name}
            </h1>
            {category.description && (
              <p className="mt-2 text-neutral-500">{category.description}</p>
            )}
          </div>

          {products && products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="py-12 text-center text-neutral-500">
              <p>No products in this category yet.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
