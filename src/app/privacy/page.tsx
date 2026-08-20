'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Background3D from '@/components/Background3D'
import { site } from '@/data/site'

const sections = [
  {
    title: '1. Information We Collect',
    body: 'Nasrullah Enterprises values your privacy. This website does not store personal data on its own servers. When you use the contact form, your message is composed locally and opened in WhatsApp — we only receive the information you choose to send us (name, company, email, phone, and message).',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Information you send us through WhatsApp, email, or phone is used solely to respond to your inquiry, prepare quotes, process orders, and provide customer support. We do not sell, rent, or trade your personal information to third parties.',
  },
  {
    title: '3. Analytics & Cookies',
    body: 'The site may use basic, privacy-respecting analytics to understand aggregate traffic patterns (pages viewed, approximate region). We do not use cross-site advertising trackers.',
  },
  {
    title: '4. Data Security',
    body: 'We apply appropriate technical and organizational measures to protect the information you share with us, including restricted access to business systems and secure communication channels.',
  },
  {
    title: '5. Your Rights',
    body: `You may request access to, correction of, or deletion of your personal information at any time by contacting us at ${site.email}. We will respond within a reasonable timeframe.`,
  },
  {
    title: '6. Contact',
    body: `For any privacy-related questions, reach us at ${site.email} or ${site.phoneDisplay}.`,
  },
]

export default function PrivacyPage() {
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
                Privacy <span className="gradient-text">Policy</span>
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
