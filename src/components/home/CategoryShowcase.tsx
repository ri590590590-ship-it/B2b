import Link from "next/link";
import { getCategories } from "@/lib/db";
import type { Category } from "@/types";

export default async function CategoryShowcase() {
  let categories: Category[] = [];
  let error: string | null = null;

  try {
    categories = await getCategories();
  } catch (e) {
    error =
      e instanceof Error ? e.message : "Failed to load categories";
    categories = [];
  }

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle mx-auto">
            Browse our extensive range of industrial products by category
          </p>
        </div>

        {error && (
          <div className="mt-8 rounded-lg bg-accent-50 p-6 text-center">
            <p className="text-accent-800">{error}</p>
            <p className="mt-2 text-sm text-accent-600">
              Configure Supabase credentials in .env.local to load categories.
            </p>
          </div>
        )}

        {!error && categories.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="card-glass card-hover group p-6 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-2xl text-brand-600 transition-transform group-hover:scale-110">
                  {category.icon || "📦"}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="mt-2 text-sm text-neutral-500 line-clamp-2">
                    {category.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}

        {!error && categories.length === 0 && (
          <div className="mt-10 text-center text-neutral-500">
            <p>No categories available yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
