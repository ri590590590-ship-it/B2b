import { getProducts, getCategories } from "@/lib/db";
import ProductGrid from "@/components/products/ProductGrid";
import Link from "next/link";
import type { Product, Category } from "@/types";

export default async function ProductsContent({
  searchParams: searchParamsProp,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await (searchParamsProp || Promise.resolve({} as Record<string, string | string[] | undefined>));
  const category = (params.category as string) || undefined;
  const search = (params.search as string) || undefined;
  const sort = (params.sort as string) || "name-asc";
  const page = parseInt((params.page as string) || "1", 10);

  let result: { products: Product[]; total: number } = { products: [], total: 0 };
  let categories: Category[] = [];
  let error: string | null = null;

  try {
    [result, categories] = await Promise.all([
      getProducts({ category, search, sort, page }),
      getCategories(),
    ]);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load products";
    result = { products: [], total: 0 };
    categories = [];
  }

  const totalPages = Math.ceil(result.total / 12);

  return (
    <div className="container-custom section-padding">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-brand-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900">Products</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">Our Products</h1>
        <p className="mt-2 text-neutral-500">
          Browse our complete range of industrial and B2B products
        </p>
      </div>

      {error && (
        <div className="mb-8 rounded-lg bg-accent-50 p-6 text-center">
          <p className="text-accent-800">{error}</p>
          <p className="mt-2 text-sm text-accent-600">
            Configure Supabase credentials in .env.local to load products.
          </p>
        </div>
      )}

      {!error && (
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          <aside className="mb-8 lg:mb-0">
            <div className="card-glass p-6">
              <h2 className="text-lg font-semibold text-neutral-900">
                Categories
              </h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    href="/products"
                    className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                      !category
                        ? "bg-brand-50 font-medium text-brand-600"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                        category === cat.slug
                          ? "bg-brand-50 font-medium text-brand-600"
                          : "text-neutral-600 hover:bg-neutral-100"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Sort & Results */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-neutral-500">
                Showing {result.products.length} of {result.total} products
              </p>
              <div className="flex items-center gap-2">
                <label className="text-sm text-neutral-600">Sort by:</label>
                <form>
                  <select
                    name="sort"
                    defaultValue={sort}
                    onChange={(e) => {
                      const url = new URL(window.location.href);
                      url.searchParams.set("sort", e.target.value);
                      url.searchParams.set("page", "1");
                      window.location.href = url.toString();
                    }}
                    className="input-field w-auto"
                  >
                    <option value="name-asc">Name: A-Z</option>
                    <option value="name-desc">Name: Z-A</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </form>
              </div>
            </div>

            {result.products.length > 0 ? (
              <>
                <ProductGrid products={result.products} />
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (p) => (
                        <Link
                          key={p}
                          href={`/products?page=${p}${category ? `&category=${category}` : ""}${sort ? `&sort=${sort}` : ""}`}
                          className={`btn-sm ${
                            p === page ? "btn-primary" : "btn-ghost"
                          }`}
                        >
                          {p}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="py-12 text-center">
                <p className="text-lg text-neutral-500">
                  No products found
                  {search && ` for "${search}"`}.
                </p>
                <Link href="/products" className="btn-primary btn-md mt-4 inline-block">
                  Clear Filters
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
