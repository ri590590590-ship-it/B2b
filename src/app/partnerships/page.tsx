'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Handshake,
  Target,
  TrendingUp,
  ShieldCheck,
  Users,
  CheckCircle,
  Send,
} from 'lucide-react'
import Background3D from '@/components/Background3D'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { whatsappLink } from '@/data/site'

const benefits = [
  { icon: TrendingUp, title: 'Volume Discounts', desc: 'Exclusive tiered pricing for registered partners' },
  { icon: Target, title: 'Priority Fulfillment', desc: 'Your orders are processed and shipped first' },
  { icon: ShieldCheck, title: 'Extended Warranty', desc: 'Extended warranty coverage on all products' },
  { icon: Users, title: 'Dedicated Support', desc: 'A personal account manager assigned to you' },
]

const tiers = [
  { name: 'Silver Partner', discount: '5%', desc: 'For businesses ordering $10K+/month' },
  { name: 'Gold Partner', discount: '10%', desc: 'For businesses ordering $50K+/month' },
  { name: 'Platinum Partner', discount: '15%', desc: 'For businesses ordering $100K+/month' },
]

export default function PartnershipsPage() {
  const reducedMotion = useReducedMotion()
  const [formState, setFormState] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    monthlyVolume: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    const text = `Partnership application — ${formState.companyName}%0AContact: ${formState.contactName}%0AEmail: ${formState.email}%0APhone: ${formState.phone}%0AEst. monthly volume: ${formState.monthlyVolume}%0A%0A${formState.message}`
    window.open(
      `https://wa.me/${whatsappLink().match(/wa\.me\/(\d+)/)?.[1]}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    )
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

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
              className="text-center"
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-store-glow/30 bg-store-glow/10 shadow-glow-green">
                <Handshake className="h-10 w-10 text-store-glow" />
              </div>
              <span className="chip mb-5">Partner Program</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Grow With <span className="gradient-text">Nasrullah</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
                Join our network of trusted business partners and unlock exclusive wholesale
                benefits, priority service, and dedicated support.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Partner Benefits" title="Why Become a Partner?" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.08} className="h-full">
                  <div className="card-surface group h-full p-6 text-center">
                    <b.icon className="mx-auto mb-4 h-10 w-10 text-store-glow transition-transform duration-300 group-hover:scale-110" />
                    <h3 className="font-display text-lg font-bold text-white">{b.title}</h3>
                    <p className="mt-2 text-sm text-gray-400">{b.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tiers */}
        <section className="border-y border-white/10 bg-dark-900/50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Partnership Tiers" title="Choose Your Level" />
            <div className="grid gap-8 md:grid-cols-3">
              {tiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 0.1} className="h-full">
                  <div
                    className={`card-surface group relative h-full p-8 text-center ${
                      i === 1 ? 'border-store-glow/40 shadow-glow-green' : ''
                    }`}
                  >
                    {i === 1 && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-green to-store-blue px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-glow-green">
                        Most Popular
                      </span>
                    )}
                    <h3 className="font-display text-xl font-bold text-white">{tier.name}</h3>
                    <div className="mt-4 font-display text-5xl font-bold text-store-glow">
                      {tier.discount}
                    </div>
                    <p className="mt-1 text-sm text-gray-500">discount on orders</p>
                    <p className="mt-5 text-gray-400">{tier.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Application form */}
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="card-surface p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-store-glow/15">
                    <CheckCircle className="h-10 w-10 text-store-glow" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Application Submitted!
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-gray-400">
                    Your application has been composed in WhatsApp. Our team will review it and
                    contact you within 2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormState({
                        companyName: '',
                        contactName: '',
                        email: '',
                        phone: '',
                        monthlyVolume: '',
                        message: '',
                      })
                    }}
                    className="mt-6 text-sm font-semibold text-store-glow hover:underline"
                  >
                    Submit another application
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="mb-6 font-display text-2xl font-bold text-white">
                    Apply for Partnership
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <label htmlFor="p-company" className="mb-2 block text-sm text-gray-300">
                          Company Name *
                        </label>
                        <input
                          id="p-company"
                          type="text"
                          required
                          value={formState.companyName}
                          onChange={(e) =>
                            setFormState({ ...formState, companyName: e.target.value })
                          }
                          className="input-field"
                          placeholder="Your Company Ltd."
                        />
                      </div>
                      <div>
                        <label htmlFor="p-contact" className="mb-2 block text-sm text-gray-300">
                          Contact Name *
                        </label>
                        <input
                          id="p-contact"
                          type="text"
                          required
                          value={formState.contactName}
                          onChange={(e) =>
                            setFormState({ ...formState, contactName: e.target.value })
                          }
                          className="input-field"
                          placeholder="John Smith"
                        />
                      </div>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <label htmlFor="p-email" className="mb-2 block text-sm text-gray-300">
                          Email *
                        </label>
                        <input
                          id="p-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="input-field"
                          placeholder="john@company.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="p-phone" className="mb-2 block text-sm text-gray-300">
                          Phone
                        </label>
                        <input
                          id="p-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="input-field"
                          placeholder="+92 300 0000000"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="p-volume" className="mb-2 block text-sm text-gray-300">
                        Estimated Monthly Volume *
                      </label>
                      <select
                        id="p-volume"
                        required
                        value={formState.monthlyVolume}
                        onChange={(e) =>
                          setFormState({ ...formState, monthlyVolume: e.target.value })
                        }
                        className="input-field"
                      >
                        <option value="" className="bg-dark-850">
                          Select volume range
                        </option>
                        <option value="under-10k" className="bg-dark-850">
                          Under $10,000
                        </option>
                        <option value="10k-50k" className="bg-dark-850">
                          $10,000 – $50,000
                        </option>
                        <option value="50k-100k" className="bg-dark-850">
                          $50,000 – $100,000
                        </option>
                        <option value="over-100k" className="bg-dark-850">
                          Over $100,000
                        </option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="p-message" className="mb-2 block text-sm text-gray-300">
                        Additional Information
                      </label>
                      <textarea
                        id="p-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="input-field resize-none"
                        placeholder="Tell us about your business and partnership goals…"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full gap-2 px-8 py-4 text-base disabled:opacity-60"
                    >
                      <Send className="h-5 w-5" />
                      {isSubmitting ? 'Opening WhatsApp…' : 'Submit Application via WhatsApp'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
