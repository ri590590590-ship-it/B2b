'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ShoppingCart, MessageCircle } from 'lucide-react'
import type { Product } from '@/data/products'
import { whatsappLink } from '@/data/site'

const availabilityStyles: Record<Product['availability'], string> = {
  'in-stock': 'bg-store-glow/15 text-store-glow',
  limited: 'bg-yellow-500/15 text-yellow-400',
  'out-of-stock': 'bg-red-500/15 text-red-400',
}

const availabilityLabel: Record<Product['availability'], string> = {
  'in-stock': 'In Stock',
  limited: 'Limited',
  'out-of-stock': 'Out of Stock',
}

/**
 * Premium product card — image zoom, price, availability badge, MOQ and
 * action buttons (view / WhatsApp inquiry). Consistent across catalogue.
 */
export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      className="group relative h-full"
    >
      <div className="card-surface flex h-full flex-col overflow-hidden">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-dark-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${availabilityStyles[product.availability]}`}
          >
            {availabilityLabel[product.availability]}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
            {product.category} · {product.subcategory}
          </span>
          <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-store-glow">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-400">
            {product.shortDescription}
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <span className="font-display text-xl font-bold text-store-glow">{product.price}</span>
              <p className="mt-0.5 text-xs text-gray-500">MOQ: {product.minOrder}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex gap-2">
            <Link
              href={`/products/${product.category}/${product.slug}`}
              className="btn-primary flex-1 gap-1.5 px-3 py-2.5 text-sm"
            >
              <ShoppingCart className="h-4 w-4" />
              View
            </Link>
            <a
              href={whatsappLink(
                `Hello Nasrullah Enterprises! I'm interested in "${product.name}" (${product.price}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-3 py-2.5 text-sm"
              aria-label={`Inquire about ${product.name} on WhatsApp`}
            >
              <MessageCircle className="h-4 w-4 text-store-glow" />
            </a>
          </div>
        </div>

        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-green via-store-glow to-store-blue transition-transform duration-500 group-hover:scale-x-100"
        />
      </div>
    </motion.div>
  )
}
