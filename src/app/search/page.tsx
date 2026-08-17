import type { Metadata } from "next";
import { Suspense } from "react";
import SearchContent from "./SearchContent";

export const metadata: Metadata = {
  title: "Search Products",
  description: "Search our catalog of industrial products.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container-custom py-12">
          <div className="skeleton h-8 w-48" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-neutral-200 p-4">
                <div className="skeleton aspect-square rounded-lg" />
                <div className="skeleton mt-4 h-4 w-3/4" />
                <div className="skeleton mt-2 h-3 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
