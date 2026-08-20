'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Background3D from '@/components/Background3D'
import { site } from '@/data/site'

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing the ${site.name} website, you agree to these Terms of Service. If you do not agree, please do not use this site.`,
  },
  {
    title: '2. B2B Use',
    body: 'This website is intended for business-to-business (B2B) use. Products are offered at wholesale rates to registered businesses, retailers, contractors, and institutions. Minimum order quantities apply per product.',
  },
  {
    title: '3. Pricing & Availability',
    body: 'All prices are indicative wholesale rates and may change without notice. Final pricing, stock availability, and delivery terms are confirmed by our sales team before any order is processed.',
  },
  {
    title: '4. Orders & Payment',
    body: 'Orders are confirmed only after written confirmation from Nasrullah Enterprises. Payment terms are agreed per order and may include bank transfer, JazzCash, or cash on delivery where available. We never process or store card details on this website.',
  },
  {
    title: '5. Intellectual Property',
    body: 'All content on this website — including text, graphics, logos, and the visual identity — is the property of Nasrullah Enterprises and may not be reproduced without permission.',
  },
  {
    title: '6. Limitation of Liability',
    body: 'Nasrullah Enterprises is not liable for indirect or consequential damages arising from the use of this website or the products offered. Our liability is limited to the value of the specific order in question.',
  },
  {
    title: '7. Governing Law',
    body: 'These terms are governed by the laws of the Islamic Republic of Pakistan.',
  },
  {
    title: '8. Contact',
    body: `Questions about these terms? Contact us at ${site.email} or ${site.phoneDisplay}.`,
  },
]

export default function TermsPage() {
  const reducedMotion = useReducedMotion()
  return (
    <>
      <Background3D />
      <div className="min-h-screen pt-20">
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/"
                className="group mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Home
              </Link>
              <span className="chip mb-5">Legal</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Terms of <span className="gradient-text">Service</span>
              </h1>
              <p className="mt-4 text-gray-400">Last updated: August 2026</p>
            </motion.div>

            <div className="mt-12 space-y-6">
              {sections.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="card-surface p-7"
                >
                  <h2 className="font-display text-xl font-bold text-white">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-gray-400">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
