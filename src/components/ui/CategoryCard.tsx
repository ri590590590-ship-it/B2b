'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Category } from '@/data/products'
import { getProductsByCategory } from '@/data/products'
import { iconMap } from '@/data/icons'

/**
 * Premium category card — layered depth, image zoom on hover, gradient
 * overlay, subtle 3D tilt and a glowing accent border.
 */
export default function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  const reducedMotion = useReducedMotion()
  const count = getProductsByCategory(category.slug).length
  const Icon = iconMap[category.icon] ?? null

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      className="group relative h-full"
    >
      <Link
        href={`/products/${category.slug}`}
        className="card-surface flex h-full flex-col overflow-hidden"
        aria-label={`View ${category.name}`}
      >
        {/* Image layer */}
        <div className="relative h-52 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
          {/* HUD-style count badge */}
          <span className="hud-badge absolute right-4 top-4 h-9 min-w-9 px-1 text-sm">
            {count}
          </span>
          {Icon && (
            <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-dark-900/60 text-store-glow backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1">
              <Icon className="h-5 w-5" />
            </span>
          )}
        </div>

        {/* Content layer */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold text-white transition-colors duration-300 group-hover:text-store-glow">
            {category.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{category.description}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-store-glow">
            View Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>

        {/* Glow accent line */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-green via-store-glow to-store-blue transition-transform duration-500 group-hover:scale-x-100"
        />
      </Link>
    </motion.div>
  )
}
