import Link from "next/link";
import { getFeaturedProducts } from "@/lib/db";
import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/types";

export default async function FeaturedProducts() {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    products = await getFeaturedProducts(8);
  } catch (e) {
    error =
      e instanceof Error ? e.message : "Failed to load featured products";
    products = [];
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle mx-auto">
            Explore our selection of high-quality industrial and B2B products
          </p>
        </div>

        {error && (
          <div className="mt-8 rounded-lg bg-accent-50 p-6 text-center">
            <p className="text-accent-800">
              {error}
            </p>
            <p className="mt-2 text-sm text-accent-600">
              Configure Supabase credentials in .env.local to load products.
            </p>
          </div>
        )}

        {!error && products.length > 0 && (
          <div className="mt-10">
            <ProductGrid products={products} />
          </div>
        )}

        {!error && products.length === 0 && (
          <div className="mt-10 text-center text-neutral-500">
            <p>No products available yet.</p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="btn-secondary btn-lg"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
