'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Background3D from '@/components/Background3D'
import ProductCard from '@/components/ui/ProductCard'
import Reveal from '@/components/ui/Reveal'
import { getCategoryBySlug, getProductsByCategory, getSubcategories, categories } from '@/data/products'
import { iconMap } from '@/data/icons'

export default function CategoryPage() {
  const params = useParams<{ category: string }>()
  const categorySlug = params.category
  const reducedMotion = useReducedMotion()
  const [sub, setSub] = useState('all')

  const category = getCategoryBySlug(categorySlug)
  const subcategories = useMemo(() => (category ? getSubcategories(category.slug) : []), [category])
  const allProducts = useMemo(
    () => (category ? getProductsByCategory(category.slug) : []),
    [category]
  )
  const products = sub === 'all' ? allProducts : allProducts.filter((p) => p.subcategory === sub)

  if (!category) {
    return (
      <>
        <Background3D />
        <div className="flex min-h-screen items-center justify-center pt-20">
          <div className="card-surface mx-4 max-w-md p-10 text-center">
            <h1 className="font-display text-3xl font-bold text-white">Category Not Found</h1>
            <p className="mt-3 text-gray-400">The category you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/products" className="btn-primary mt-6 gap-2 px-6 py-3 text-sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </div>
        </div>
      </>
    )
  }

  const Icon = iconMap[category.icon] ?? null

  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden py-16">
          <div className="absolute inset-0" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={category.image} alt="" className="h-full w-full object-cover opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-950/85 to-dark-950" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/products"
              className="group mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              All Categories
            </Link>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              {Icon && (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-store-glow/30 bg-dark-850/70 text-store-glow shadow-glow-green">
                  <Icon className="h-8 w-8" />
                </span>
              )}
              <div>
                <span className="chip mb-3">Category</span>
                <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                  {category.name}
                </h1>
                <p className="mt-3 max-w-2xl text-lg text-gray-400">{category.description}</p>
              </div>
            </motion.div>

            {/* Subcategory filter */}
            {subcategories.length > 1 && (
              <div className="mt-8 flex flex-wrap gap-2">
                <button
                  onClick={() => setSub('all')}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    sub === 'all'
                      ? 'bg-store-glow/15 text-store-glow shadow-glow-green'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                  aria-pressed={sub === 'all'}
                >
                  All {category.name}
                </button>
                {subcategories.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSub(s)}
                    className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-all duration-200 ${
                      sub === s
                        ? 'bg-store-glow/15 text-store-glow shadow-glow-green'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                    aria-pressed={sub === s}
                  >
                    {s.replace(/-/g, ' ')}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Products */}
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-6 text-sm text-gray-500" role="status">
              {products.length} product{products.length === 1 ? '' : 's'}
            </p>
            {products.length === 0 ? (
              <div className="card-surface flex flex-col items-center gap-4 px-6 py-20 text-center">
                <span className="text-5xl" aria-hidden>
                  🏭
                </span>
                <h2 className="font-display text-2xl font-bold text-white">No products yet</h2>
                <p className="max-w-md text-gray-400">
                  We&apos;re stocking this department. Check back soon or contact us for availability.
                </p>
                <Link href="/products" className="btn-outline px-6 py-3 text-sm">
                  Browse all products
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}

            {/* More categories */}
            <Reveal className="mt-16">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white">Other Departments</h2>
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-store-glow"
                >
                  View all
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {categories.filter((c) => c.slug !== categorySlug).map((c) => (
                  <Link
                    key={c.id}
                    href={`/products/${c.slug}`}
                    className="card-surface group flex items-center gap-3 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-store-glow/10 text-store-glow">
                      <span className="h-2 w-2 rounded-full bg-store-glow" />
                    </span>
                    <span className="text-sm font-semibold text-white transition-colors group-hover:text-store-glow">
                      {c.name}
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  )
}


