'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Factory, Package, Truck, ShieldCheck, Handshake, Scale } from 'lucide-react'
import Background3D from '@/components/Background3D'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { site } from '@/data/site'

const values = [
  {
    icon: ShieldCheck,
    title: 'Reliability',
    desc: 'Every order is handled with the same care as our first. Consistency is our brand promise.',
  },
  {
    icon: Scale,
    title: 'Value',
    desc: 'We negotiate aggressively with manufacturers so our customers always get wholesale rates.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    desc: 'We grow when our customers grow. Long-term relationships beat one-off transactions.',
  },
  {
    icon: Factory,
    title: 'Quality',
    desc: 'Every product line is vetted against quality standards before it enters our warehouse.',
  },
]

const flow = [
  { icon: Factory, title: 'Direct Sourcing', desc: 'Products sourced straight from vetted manufacturers' },
  { icon: Package, title: 'Quality Control', desc: 'Batch inspection and secure warehousing' },
  { icon: Truck, title: 'Efficient Distribution', desc: 'Reliable delivery to retailers and businesses' },
]

export default function AboutPage() {
  const reducedMotion = useReducedMotion()
  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        {/* Hero */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <span className="chip mb-5">About Us</span>
              <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                The Business Behind the <span className="gradient-text">Warehouse</span>
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Intro */}
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <div className="relative overflow-hidden rounded-[2rem] border border-store-blue/25">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/store.jpg"
                    alt="Nasrullah Enterprises warehouse showroom"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
                  <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-dark-900/70 px-4 py-3 backdrop-blur-xl">
                    <p className="text-sm font-semibold text-white">Our Distribution Center</p>
                    <p className="text-xs text-gray-400">Where quality meets scale</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-3xl font-bold text-white">Who We Are</h2>
                <p className="mt-5 text-lg leading-relaxed text-gray-300">{site.description}</p>
                <p className="mt-4 leading-relaxed text-gray-400">
                  From a single warehouse to a national distribution network, we&apos;ve built our
                  reputation on one simple idea: businesses deserve a supplier they can rely on.
                  Today we serve hundreds of retailers, contractors, and institutions — moving
                  high-quality products from manufacturers directly to the businesses that need
                  them.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {flow.map((step) => (
                    <div key={step.title} className="card-surface p-4 text-center">
                      <step.icon className="mx-auto mb-2 h-6 w-6 text-store-glow" />
                      <p className="text-xs font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-[11px] leading-snug text-gray-400">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="border-y border-white/10 bg-dark-900/50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Our Values" title="What We Stand For" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, index) => (
                <Reveal key={v.title} delay={index * 0.08} className="h-full">
                  <div className="card-surface group h-full p-6">
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-store-glow/10 text-store-glow transition-transform duration-300 group-hover:scale-110">
                      <v.icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{v.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
