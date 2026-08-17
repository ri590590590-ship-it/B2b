import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our complete catalog of industrial bearings, power transmission components, hydraulic systems, pneumatic equipment, and more.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-custom py-12">
          <div className="skeleton h-8 w-48" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-neutral-200 p-4">
                <div className="skeleton aspect-square rounded-lg" />
                <div className="skeleton mt-4 h-4 w-3/4" />
                <div className="skeleton mt-2 h-3 w-1/2" />
                <div className="skeleton mt-4 h-6 w-1/3" />
              </div>
            ))}
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
