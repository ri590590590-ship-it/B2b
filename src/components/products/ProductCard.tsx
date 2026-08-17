"use client";

import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = product.images?.[0]?.url || null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      product_id: product.id,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      image_url: imageUrl,
      unit_price: Number(product.unit_price),
      quantity: product.moq,
      moq: product.moq,
      unit: product.unit,
      stock: product.stock,
    });
  };

  return (
    <Link href={`/products/${product.slug}`} className="product-card group">
      {/* Image */}
      <div className="product-card-image">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-neutral-100 text-neutral-400">
            <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* MOQ Badge */}
        <span className="absolute left-2 top-2 badge-neutral">
          MOQ: {product.moq} {product.unit}
        </span>

        {/* Add to Cart Overlay */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-600 opacity-0 shadow-lg backdrop-blur-sm transition-all hover:bg-brand-600 hover:text-white group-hover:opacity-100"
          aria-label="Add to cart"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-brand-600">
          {product.category?.name || "General"}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-neutral-900 line-clamp-2 group-hover:text-brand-700">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-neutral-500">SKU: {product.sku}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-neutral-900">
            {formatPrice(Number(product.unit_price))}
            <span className="text-xs font-normal text-neutral-500">
              /{product.unit}
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
