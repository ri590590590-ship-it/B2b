'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Package,
  Truck,
  BadgeCheck,
  Handshake,
  Factory,
  Scale,
} from 'lucide-react'
import Background3D from '@/components/Background3D'
import CategoryCard from '@/components/ui/CategoryCard'
import ProductCard from '@/components/ui/ProductCard'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import { categories, getFeaturedProducts } from '@/data/products'
import { whatsappLink, site } from '@/data/site'

const whyUs = [
  {
    icon: Scale,
    title: 'Bulk Discounts',
    desc: 'Competitive wholesale pricing for large and recurring orders.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Assurance',
    desc: 'ISO-certified products with warranty on every consignment.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Reliable distribution from manufacturer to retailer, on time.',
  },
  {
    icon: Handshake,
    title: 'Expert Support',
    desc: 'Dedicated B2B account support for every business partner.',
  },
]

const stats = [
  { value: '500+', label: 'Business Partners' },
  { value: '10K+', label: 'Products Supplied' },
  { value: '14+', label: 'Years in Distribution' },
  { value: '98%', label: 'On-Time Delivery' },
]

export default function HomePage() {
  const reducedMotion = useReducedMotion()
  const featured = getFeaturedProducts()

  const fade = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: 'easeOut' as const },
  })

  return (
    <>
      <Background3D />

      {/* ═══ HERO — digital showroom ═══ */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20">
        {/* Store image backdrop with parallax feel */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/store.jpg"
            alt=""
            className="h-full w-full scale-105 object-cover opacity-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/60 to-dark-950" />
          <div className="aisle-glow absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Copy */}
            <div className="text-center lg:text-left">
              <motion.div {...fade(0.05)} className="mb-6 flex justify-center lg:justify-start">
                <span className="chip">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-store-glow" />
                  Wholesale · B2B · Reliable Supply
                </span>
              </motion.div>

              <motion.h1
                {...fade(0.12)}
                className="font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
              >
                Nasrullah <span className="gradient-text">Enterprises</span>
                <span className="mt-3 block text-xl font-medium text-gray-300 sm:text-2xl">
                  Your Trusted B2B Wholesale &amp; Distribution Partner
                </span>
              </motion.h1>

              <motion.p
                {...fade(0.2)}
                className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-300 lg:mx-0"
              >
                High-quality products. Reliable distribution. Better value for businesses.
                We connect manufacturers directly to retailers — with quality, reliability,
                and value you can count on.
              </motion.p>

              <motion.div
                {...fade(0.28)}
                className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
              >
                <Link href="/products" className="btn-primary gap-2 px-8 py-4 text-base">
                  Explore Products
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline gap-2 px-8 py-4 text-base"
                >
                  <MessageCircle className="h-5 w-5" />
                  Contact Us on WhatsApp
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                {...fade(0.36)}
                className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start"
              >
                {[
                  { icon: BadgeCheck, text: 'ISO Certified' },
                  { icon: Package, text: '10K+ Products' },
                  { icon: ShieldCheck, text: 'Quality Guaranteed' },
                  { icon: Truck, text: 'Fast Shipping' },
                ].map((item) => (
                  <span key={item.text} className="flex items-center gap-2 text-sm text-gray-300">
                    <item.icon className="h-5 w-5 text-store-glow" />
                    {item.text}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Showroom visual — logo + floating HUD cards */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="relative hidden lg:block"
            >
              <div className="relative mx-auto aspect-square max-w-md">
                {/* Branded frame */}
                <div className="absolute inset-0 rotate-3 rounded-[2rem] border border-store-blue/30 bg-gradient-to-br from-brand-navy/60 to-store-indigo/40 backdrop-blur-sm" />
                <div className="absolute inset-0 -rotate-2 rounded-[2rem] border border-store-glow/20 bg-dark-850/50 backdrop-blur-md">
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/logo.png"
                      alt="Nasrullah Enterprises"
                      className="w-44 animate-float-slow drop-shadow-[0_16px_40px_rgba(0,255,102,0.25)]"
                    />
                    <span className="chip">B2B Showroom</span>
                  </div>
                </div>

                {/* Floating HUD cards */}
                <div className="absolute -left-8 top-10 animate-float-slow rounded-xl border border-white/10 bg-dark-850/80 px-4 py-3 shadow-card backdrop-blur-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                    Wholesale Pricing
                  </p>
                  <p className="font-display text-lg font-bold text-store-glow">Best Rates</p>
                </div>
                <div
                  className="absolute -right-6 top-1/3 animate-float-slow rounded-xl border border-white/10 bg-dark-850/80 px-4 py-3 shadow-card backdrop-blur-xl"
                  style={{ animationDelay: '1.2s' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                    Stock
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    10K+ <span className="text-store-glow">Units</span>
                  </p>
                </div>
                <div
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 animate-float-slow rounded-xl border border-white/10 bg-dark-850/80 px-4 py-3 shadow-card backdrop-blur-xl"
                  style={{ animationDelay: '0.6s' }}
                >
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">
                    <span className="h-2 w-2 rounded-full bg-store-glow" />
                    Manufacturer → Retailer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 flex justify-center"
          >
            <div className="flex flex-col items-center gap-2 text-gray-500">
              <span className="text-xs uppercase tracking-widest">Enter the store</span>
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <ArrowRight className="h-5 w-5 rotate-90 text-store-glow" />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Stats bar ═══ */}
      <section className="border-y border-white/10 bg-dark-900/60 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-3xl font-bold text-store-glow sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-gray-400">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══ Categories ═══ */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product Categories"
          title="Explore Our Digital Warehouse"
          description="Five core departments, one trusted source. Browse the departments of our showroom and step into the catalogue."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryCard key={c.id} category={c} index={i} />
          ))}
          <Reveal delay={0.3} className="h-full">
            <Link
              href="/products"
              className="card-surface flex h-full min-h-[240px] flex-col items-center justify-center gap-4 p-8 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-store-glow/10 text-store-glow">
                <Package className="h-7 w-7" />
              </span>
              <span className="font-display text-lg font-bold text-white">View Full Catalogue</span>
              <span className="text-sm text-gray-400">All products, searchable & sortable</span>
              <span className="btn-outline gap-2 px-5 py-2.5 text-sm">
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══ Featured products ═══ */}
      <section className="border-y border-white/10 bg-dark-900/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Products"
            title="Top Wholesale Picks"
            description="A selection of our most-ordered products — available now at wholesale rates."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.slice(0, 8).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/products" className="btn-primary gap-2 px-8 py-4">
              View All Products
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══ Why choose us ═══ */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built for Businesses, by Distributors"
          description="We're not just a supplier — we're your distribution partner, engineered for reliability."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="h-full">
              <div className="card-surface group h-full p-6">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-store-glow/10 text-store-glow transition-all duration-300 group-hover:scale-110 group-hover:bg-store-glow/20">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══ B2B value chain ═══ */}
      <section className="border-y border-white/10 bg-gradient-to-br from-brand-navy/30 via-dark-900/40 to-store-indigo/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="The Nasrullah Distribution Model"
            description="A straight, dependable chain — we move quality goods from the factory floor to your door."
          />
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[
              { icon: Factory, title: 'Manufacturers', desc: 'Vetted factories & brands' },
              { icon: Package, title: 'Nasrullah Enterprises', desc: 'Quality checks & bulk storage' },
              { icon: Truck, title: 'Your Business', desc: 'Delivered on time, at value' },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-store-glow/30 bg-dark-850/70 text-store-glow shadow-glow-green">
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-store-glow/25 bg-gradient-to-br from-brand-navy/70 via-dark-850/80 to-store-indigo/50 px-8 py-16 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="aisle-glow absolute inset-0" aria-hidden />
            <div className="relative z-10">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Ready to grow your business with reliable B2B supply?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
                Join 500+ businesses that trust {site.name} for quality products at wholesale value.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/products" className="btn-primary gap-2 px-8 py-4">
                  Explore Products
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline gap-2 px-8 py-4"
                >
                  <MessageCircle className="h-5 w-5" />
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
