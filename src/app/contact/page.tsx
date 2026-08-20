'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react'
import Background3D from '@/components/Background3D'
import Reveal from '@/components/ui/Reveal'
import { site, whatsappLink } from '@/data/site'

export default function ContactPage() {
  const reducedMotion = useReducedMotion()
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Real submission path: open WhatsApp with the composed inquiry
    const text = `New inquiry from ${site.name} website:%0A%0AName: ${encodeURIComponent(formState.name)}%0ACompany: ${encodeURIComponent(formState.company)}%0AEmail: ${encodeURIComponent(formState.email)}%0APhone: ${encodeURIComponent(formState.phone)}%0A%0A${encodeURIComponent(formState.message)}`
    window.open(`https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${text}`, '_blank', 'noopener,noreferrer')
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const infoCards = [
    { icon: MapPin, title: 'Address', body: site.address },
    { icon: Phone, title: 'Phone', body: site.phoneDisplay, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: Mail, title: 'Email', body: site.email, href: `mailto:${site.email}` },
    { icon: Clock, title: 'Business Hours', body: site.hours },
  ]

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
              <span className="chip mb-5">Get in Touch</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Contact <span className="gradient-text">Us</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
                Inquiries, quotes, or partnership opportunities — our B2B team responds within
                business hours.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Info cards */}
              <div className="space-y-5">
                {infoCards.map((card, i) => (
                  <Reveal key={card.title} delay={i * 0.07}>
                    <div className="card-surface group p-6">
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-store-glow/10 text-store-glow transition-all duration-300 group-hover:scale-110 group-hover:bg-store-glow/20">
                          <card.icon className="h-6 w-6" />
                        </span>
                        <div>
                          <h3 className="font-semibold text-white">{card.title}</h3>
                          {card.href ? (
                            <a
                              href={card.href}
                              className="mt-1 text-sm text-gray-400 transition-colors hover:text-store-glow"
                            >
                              {card.body}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm text-gray-400">{card.body}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
                <Reveal delay={0.3}>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full gap-2 px-6 py-4"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Reveal>
              </div>

              {/* Form */}
              <Reveal delay={0.1} className="lg:col-span-2">
                <div className="card-surface p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-14 text-center"
                    >
                      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-store-glow/15">
                        <CheckCircle className="h-10 w-10 text-store-glow" />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-white">Inquiry Ready!</h2>
                      <p className="mx-auto mt-3 max-w-md text-gray-400">
                        Your message has been composed in WhatsApp — just press send. We&apos;ll get
                        back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormState({ name: '', email: '', phone: '', company: '', message: '' })
                        }}
                        className="mt-6 text-sm font-semibold text-store-glow hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="mb-6 font-display text-2xl font-bold text-white">
                        Send us a Message
                      </h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <label htmlFor="c-name" className="mb-2 block text-sm text-gray-300">
                              Your Name *
                            </label>
                            <input
                              id="c-name"
                              type="text"
                              required
                              value={formState.name}
                              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                              className="input-field"
                              placeholder="John Smith"
                            />
                          </div>
                          <div>
                            <label htmlFor="c-email" className="mb-2 block text-sm text-gray-300">
                              Email Address *
                            </label>
                            <input
                              id="c-email"
                              type="email"
                              required
                              value={formState.email}
                              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                              className="input-field"
                              placeholder="john@company.com"
                            />
                          </div>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <label htmlFor="c-phone" className="mb-2 block text-sm text-gray-300">
                              Phone / WhatsApp
                            </label>
                            <input
                              id="c-phone"
                              type="tel"
                              value={formState.phone}
                              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                              className="input-field"
                              placeholder="+92 300 0000000"
                            />
                          </div>
                          <div>
                            <label htmlFor="c-company" className="mb-2 block text-sm text-gray-300">
                              Company Name
                            </label>
                            <input
                              id="c-company"
                              type="text"
                              value={formState.company}
                              onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                              className="input-field"
                              placeholder="Your Company Ltd."
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="c-message" className="mb-2 block text-sm text-gray-300">
                            Your Message *
                          </label>
                          <textarea
                            id="c-message"
                            required
                            rows={5}
                            value={formState.message}
                            onChange={(e) =>
                              setFormState({ ...formState, message: e.target.value })
                            }
                            className="input-field resize-none"
                            placeholder="Tell us about your requirements…"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-primary w-full gap-2 px-8 py-4 text-base disabled:opacity-60"
                        >
                          <Send className="h-5 w-5" />
                          {isSubmitting ? 'Opening WhatsApp…' : 'Send Message via WhatsApp'}
                        </button>
                        <p className="text-center text-xs text-gray-500">
                          Submitting opens a pre-filled WhatsApp message to our sales team — no data
                          is stored on this website.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
