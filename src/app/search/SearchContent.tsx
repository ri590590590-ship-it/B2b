import { getProducts } from "@/lib/db";
import ProductGrid from "@/components/products/ProductGrid";
import Link from "next/link";
import type { Product } from "@/types";

export default async function SearchContent({
  query = "",
}: {
  query?: string;
} = {}) {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    const result = await getProducts({ search: query, limit: 50 });
    products = result.products;
  } catch (e) {
    error = e instanceof Error ? e.message : "Search failed";
    products = [];
  }

  return (
    <div className="container-custom section-padding">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">
          Search Results
        </h1>
        <p className="mt-2 text-neutral-500">
          {error
            ? error
            : `Found ${products.length} result${products.length === 1 ? "" : "s"} for "${query}"`}
        </p>
      </div>

      {error && (
        <div className="mb-8 rounded-lg bg-accent-50 p-6 text-center">
          <p className="text-accent-800">{error}</p>
          <p className="mt-2 text-sm text-accent-600">
            Configure Supabase credentials in .env.local to search products.
          </p>
        </div>
      )}

      {!error && products.length > 0 && (
        <ProductGrid products={products} />
      )}

      {!error && products.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-lg text-neutral-500">
            No products found for &ldquo;{query}&rdquo;.
          </p>
          <Link
            href="/products"
            className="btn-primary btn-md mt-4 inline-block"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </div>
  );
}
