'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import Background3D from '@/components/Background3D'
import ProductCard from '@/components/ui/ProductCard'
import { categories, searchProducts } from '@/data/products'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'name', label: 'Name: A → Z' },
]

const priceOf = (p: string) => parseFloat(p.replace(/[^0-9.]/g, '')) || 0

export default function ProductsPage() {
  const reducedMotion = useReducedMotion()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState<SortKey>('featured')
  const [showFilters, setShowFilters] = useState(false)

  const results = useMemo(() => {
    let list = searchProducts(query)
    if (category !== 'all') list = list.filter((p) => p.category === category)
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => priceOf(a.price) - priceOf(b.price))
        break
      case 'price-desc':
        list = [...list].sort((a, b) => priceOf(b.price) - priceOf(a.price))
        break
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        list = [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    }
    return list
  }, [query, category, sort])

  const activeCategory = category !== 'all'

  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="chip mb-5">Product Catalogue</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Our <span className="gradient-text">Products</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-400">
                Search, filter and sort the full wholesale catalogue. Every product is available
                for B2B ordering — request a quote on WhatsApp.
              </p>
            </motion.div>

            {/* Search + filters */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, SKU, brand…"
                  aria-label="Search products"
                  className="input-field pl-12"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-white"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowFilters((v) => !v)}
                className="btn-ghost gap-2 px-4 py-3 text-sm lg:hidden"
                aria-expanded={showFilters}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>

              <div className="hidden flex-wrap items-center gap-2 lg:flex">
                <FilterChips category={category} setCategory={setCategory} />
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort products"
                className="input-field w-full px-4 py-3 lg:w-56"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value} className="bg-dark-850">
                    {o.label}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Mobile filter panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden lg:hidden"
                >
                  <div className="mt-4 flex flex-wrap gap-2">
                    <FilterChips category={category} setCategory={setCategory} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Results */}
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-6 text-sm text-gray-500" role="status">
              {results.length} product{results.length === 1 ? '' : 's'}
              {activeCategory && ` in ${categories.find((c) => c.slug === category)?.name ?? ''}`}
            </p>

            {results.length === 0 ? (
              <div className="card-surface flex flex-col items-center gap-4 px-6 py-20 text-center">
                <span className="text-5xl" aria-hidden>
                  📦
                </span>
                <h2 className="font-display text-2xl font-bold text-white">No products found</h2>
                <p className="max-w-md text-gray-400">
                  We couldn&apos;t find anything matching your search. Try a different keyword or
                  clear the filters.
                </p>
                <button
                  onClick={() => {
                    setQuery('')
                    setCategory('all')
                  }}
                  className="btn-outline px-6 py-3 text-sm"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {results.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}

function FilterChips({
  category,
  setCategory,
}: {
  category: string
  setCategory: (v: string) => void
}) {
  const chips = [{ slug: 'all', name: 'All Products' }, ...categories]
  return (
    <>
      {chips.map((c) => (
        <button
          key={c.slug}
          onClick={() => setCategory(c.slug)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
            category === c.slug
              ? 'bg-store-glow/15 text-store-glow shadow-glow-green'
              : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
          }`}
          aria-pressed={category === c.slug}
        >
          {c.name}
        </button>
      ))}
    </>
  )
}
