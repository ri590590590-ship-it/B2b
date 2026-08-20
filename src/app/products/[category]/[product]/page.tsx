'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  Package,
  ShieldCheck,
  Truck,
  MessageCircle,
  ChevronDown,
} from 'lucide-react'
import Background3D from '@/components/Background3D'
import Card from '@/components/ui/Card'
import ProductCard from '@/components/ui/ProductCard'
import Reveal from '@/components/ui/Reveal'
import { getProductBySlug, getCategoryBySlug, getRelatedProducts } from '@/data/products'
import { whatsappLink } from '@/data/site'

const availabilityLabel: Record<string, string> = {
  'in-stock': 'In Stock',
  limited: 'Limited Stock',
  'out-of-stock': 'Out of Stock',
}

export default function ProductPage() {
  const params = useParams<{ category: string; product: string }>()
  const { category: categorySlug, product: productSlug } = params
  const reducedMotion = useReducedMotion()
  const [quantity, setQuantity] = useState(1)

  const product = getProductBySlug(productSlug)
  const category = getCategoryBySlug(categorySlug)

  if (!product) {
    return (
      <>
        <Background3D />
        <div className="flex min-h-screen items-center justify-center pt-20">
          <div className="card-surface mx-4 max-w-md p-10 text-center">
            <h1 className="font-display text-3xl font-bold text-white">Product Not Found</h1>
            <p className="mt-3 text-gray-400">This product doesn&apos;t exist or was removed.</p>
            <Link href="/products" className="btn-primary mt-6 gap-2 px-6 py-3 text-sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </div>
        </div>
      </>
    )
  }

  const related = getRelatedProducts(product)
  const images = product.gallery?.length ? [product.image, ...product.gallery] : [product.image]

  const orderMessage = `Hello Nasrullah Enterprises! I'd like to order:\n\n• ${product.name}\n  Qty: ${quantity} (MOQ: ${product.minOrder})\n  Price: ${product.price}\n\nPlease share availability and delivery details.`

  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        {/* Breadcrumb */}
        <section className="border-b border-white/10 bg-dark-900/40 py-5">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 text-sm sm:px-6 lg:px-8"
          >
            <Link href="/" className="text-gray-400 transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <Link href="/products" className="text-gray-400 transition-colors hover:text-white">
              Products
            </Link>
            <span className="text-gray-600">/</span>
            <Link
              href={`/products/${categorySlug}`}
              className="text-gray-400 transition-colors hover:text-white"
            >
              {category?.name ?? categorySlug}
            </Link>
            <span className="text-gray-600">/</span>
            <span className="truncate text-white">{product.name}</span>
          </nav>
        </section>

        {/* Product detail */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Gallery */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card hover={false} className="overflow-hidden">
                <div className="relative aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="hud-badge absolute right-4 top-4 h-10 min-w-10 px-1.5 text-base">
                    {product.availability === 'in-stock' ? '✓' : product.availability === 'limited' ? '!' : '✕'}
                  </span>
                </div>
              </Card>
              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {images.map((src, i) => (
                    <div
                      key={i}
                      className={`overflow-hidden rounded-xl border transition-all ${
                        i === 0 ? 'border-store-glow/50' : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`${product.name} view ${i + 1}`} className="aspect-square w-full object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="chip mb-4 capitalize">
                {category?.name} · {product.subcategory.replace(/-/g, ' ')}
              </span>
              <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                SKU: {product.id} · Brand: {product.brand}
              </p>
              <p className="mt-5 text-lg leading-relaxed text-gray-300">{product.description}</p>

              <div className="mt-7 flex flex-wrap items-end gap-x-8 gap-y-4">
                <div>
                  <p className="text-sm text-gray-500">Wholesale Price</p>
                  <p className="font-display text-4xl font-bold text-store-glow">
                    {product.price}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Minimum Order</p>
                  <p className="font-display text-xl font-bold text-white">{product.minOrder}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Availability</p>
                  <p
                    className={`font-display text-xl font-bold ${
                      product.availability === 'in-stock'
                        ? 'text-store-glow'
                        : product.availability === 'limited'
                          ? 'text-yellow-400'
                          : 'text-red-400'
                    }`}
                  >
                    {availabilityLabel[product.availability]}
                  </p>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="mt-8 flex items-center gap-4">
                <span className="text-sm text-gray-400">Quantity</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-white/5">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 text-lg text-gray-300 transition-colors hover:text-store-glow"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="min-w-12 text-center font-display text-lg font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-2.5 text-lg text-gray-300 transition-colors hover:text-store-glow"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary gap-2 px-8 py-4 text-base"
                >
                  <MessageCircle className="h-5 w-5" />
                  Order on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="btn-outline gap-2 px-8 py-4 text-base"
                >
                  Request a Quote
                </Link>
              </div>

              {/* Trust row */}
              <div className="mt-9 grid grid-cols-3 gap-4">
                {[
                  { icon: Package, text: 'Quality Packaging' },
                  { icon: ShieldCheck, text: 'Warranty Included' },
                  { icon: Truck, text: 'Fast Delivery' },
                ].map((item, i) => (
                  <div key={i} className="card-surface p-4 text-center">
                    <item.icon className="mx-auto mb-2 h-6 w-6 text-store-glow" />
                    <span className="text-xs text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Specifications & features */}
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Card hover={false} className="p-8">
              <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-white">
                <ChevronDown className="h-5 w-5 text-store-glow" />
                Specifications
              </h2>
              <dl className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between gap-6 border-b border-white/10 py-3"
                  >
                    <dt className="text-gray-400">{key}</dt>
                    <dd className="text-right font-medium text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Card hover={false} className="p-8">
              <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-white">
                <Check className="h-5 w-5 text-store-glow" />
                Key Features
              </h2>
              <ul className="space-y-4">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-white">
                    <Check className="mr-3 h-5 w-5 shrink-0 text-store-glow" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-xl border border-store-glow/20 bg-store-glow/5 p-4 text-sm text-gray-300">
                <p className="font-semibold text-store-glow">B2B ordering</p>
                <p className="mt-1">
                  Order directly on WhatsApp or send a quote request — our team responds within
                  business hours.
                </p>
              </div>
            </Card>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-20">
              <Reveal className="mb-8">
                <h2 className="font-display text-2xl font-bold text-white">Related Products</h2>
              </Reveal>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
