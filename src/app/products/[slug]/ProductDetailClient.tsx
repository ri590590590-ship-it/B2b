"use client";

import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, getWhatsAppLink } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import type { Product } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(product.moq);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  const imageUrl = product.images?.[0]?.url || null;
  const unitPrice = Number(product.unit_price);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      product_id: product.id,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      image_url: imageUrl,
      unit_price: unitPrice,
      quantity,
      moq: product.moq,
      unit: product.unit,
      stock: product.stock,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const whatsappMessage = `Hello! I am interested in ${product.name} (SKU: ${product.sku}). I would like to order ${quantity} ${product.unit}. Can you provide more information?`;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Image */}
      <div className="aspect-square overflow-hidden rounded-2xl bg-neutral-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">
            <svg className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Details */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {product.category && (
            <span className="badge-brand">{product.category.name}</span>
          )}
          {product.is_featured && (
            <span className="badge-accent">Featured</span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-bold text-neutral-900">
          {product.name}
        </h1>

        <p className="mt-2 text-sm text-neutral-500">SKU: {product.sku}</p>

        {/* Pricing */}
        <div className="mt-6 rounded-xl bg-brand-50 p-5">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-brand-800">
              {formatPrice(unitPrice)}
            </span>
            <span className="text-sm text-brand-600">/{product.unit}</span>
          </div>
          <p className="mt-1 text-sm text-brand-600">
            Minimum order: {product.moq} {product.unit}
          </p>
        </div>

        {/* Stock */}
        <div className="mt-4 flex items-center gap-2">
          {product.stock !== null && product.stock > 0 ? (
            <>
              <span className="flex h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm text-green-700">
                In Stock ({product.stock} available)
              </span>
            </>
          ) : product.stock === null ? (
            <>
              <span className="flex h-2 w-2 rounded-full bg-brand-500" />
              <span className="text-sm text-brand-700">
                Available on request
              </span>
            </>
          ) : (
            <>
              <span className="flex h-2 w-2 rounded-full bg-red-500" />
              <span className="text-sm text-red-700">Out of Stock</span>
            </>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-neutral-900">
              Description
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
          </div>
        )}

        {/* Quantity Selector */}
        <div className="mt-8">
          <label className="input-label">Quantity ({product.unit})</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setQuantity(Math.max(product.moq, quantity - product.moq))
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
              disabled={quantity <= product.moq}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => {
                const val = Math.max(
                  product.moq,
                  parseInt(e.target.value) || product.moq
                );
                setQuantity(val);
              }}
              className="input-field w-20 text-center"
              min={product.moq}
              step={product.moq}
            />
            <button
              onClick={() => setQuantity(quantity + product.moq)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
            >
              +
            </button>
            <span className="text-sm text-neutral-500">
              Total: {formatPrice(totalPrice)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleAddToCart}
            className={`btn-primary btn-lg flex-1 rounded-xl ${
              addedToCart ? "bg-green-600 hover:bg-green-700" : ""
            }`}
          >
            {addedToCart ? (
              <>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart!
              </>
            ) : (
              <>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
          <a
            href={getWhatsAppLink(siteConfig.whatsapp, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-lg rounded-xl border-green-500 text-green-700 hover:bg-green-50"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Inquire on WhatsApp
          </a>
        </div>

        {/* Product Info */}
        <div className="mt-8 space-y-3 rounded-xl border border-neutral-200 p-5">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">SKU</span>
            <span className="font-medium text-neutral-900">{product.sku}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Category</span>
            <span className="font-medium text-neutral-900">
              {product.category?.name || "General"}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Minimum Order</span>
            <span className="font-medium text-neutral-900">
              {product.moq} {product.unit}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Unit Price</span>
            <span className="font-medium text-neutral-900">
              {formatPrice(unitPrice)}/{product.unit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
