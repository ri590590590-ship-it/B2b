'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Background3D from '@/components/Background3D'
import CategoryCard from '@/components/ui/CategoryCard'
import { categories } from '@/data/products'

export default function CategoriesPage() {
  const reducedMotion = useReducedMotion()
  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="chip mb-5">Departments</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Product <span className="gradient-text">Categories</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-400">
                Step into each department of our digital showroom and explore the full wholesale
                catalogue.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c, i) => (
                <CategoryCard key={c.id} category={c} index={i} />
              ))}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categories.length * 0.06, duration: 0.5 }}
              >
                <Link
                  href="/products"
                  className="card-surface flex h-full min-h-[260px] flex-col items-center justify-center gap-4 p-8 text-center"
                >
                  <span className="text-4xl" aria-hidden>
                    🛒
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    Browse Everything
                  </span>
                  <span className="text-sm text-gray-400">
                    Search the full catalogue with filters & sorting
                  </span>
                  <span className="btn-primary gap-2 px-6 py-3 text-sm">
                    All Products
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
