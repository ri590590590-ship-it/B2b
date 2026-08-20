'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Users, Target, Award, TrendingUp } from 'lucide-react'
import Background3D from '@/components/Background3D'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'

const founders = [
  {
    name: 'Ahmed Khan',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Visionary leader with 20+ years in industrial supply chain management.',
  },
  {
    name: 'Fatima Nasrullah',
    role: 'Co-Founder & COO',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    bio: 'Operations expert ensuring seamless logistics and quality control.',
  },
  {
    name: 'Rashid Ali',
    role: 'Chief Technology Officer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Tech innovator driving digital transformation in B2B commerce.',
  },
]

const milestones = [
  { year: '2010', title: 'Company Founded', desc: 'Started with a small warehouse and 5 employees' },
  { year: '2013', title: 'First Major Contract', desc: 'Secured partnership with regional construction giant' },
  { year: '2016', title: 'Expanded Product Range', desc: 'Added electronics and tools categories' },
  { year: '2019', title: 'Digital Transformation', desc: 'Launched online B2B ordering platform' },
  { year: '2022', title: 'National Expansion', desc: 'Extended services across the country' },
  { year: '2024', title: 'AI Integration', desc: 'Implementing AI for inventory and customer service' },
]

const stats = [
  { icon: Users, value: '50+', label: 'Team Members' },
  { icon: Target, value: '500+', label: 'Business Partners' },
  { icon: Award, value: '14+', label: 'Years Experience' },
  { icon: TrendingUp, value: '10K+', label: 'Products' },
]

export default function FoundersPage() {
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
              className="text-center"
            >
              <span className="chip mb-5">Leadership</span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Our <span className="gradient-text">Founders</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
                Meet the visionaries behind Nasrullah Enterprises
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-white/10 bg-dark-900/50 py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07} className="text-center">
                <stat.icon className="mx-auto mb-2 h-8 w-8 text-store-glow" />
                <div className="font-display text-3xl font-bold text-white lg:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-gray-400">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Founders grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              {founders.map((founder, i) => (
                <Reveal key={founder.name} delay={i * 0.1} className="h-full">
                  <div className="card-surface group h-full p-8 text-center">
                    <div className="relative mx-auto mb-6 h-32 w-32">
                      <span className="absolute inset-0 rounded-full bg-store-glow/20 blur-xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={founder.image}
                        alt={founder.name}
                        loading="lazy"
                        className="relative h-32 w-32 rounded-full border-4 border-store-glow/30 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{founder.name}</h3>
                    <p className="mt-1 text-store-glow">{founder.role}</p>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">{founder.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-dark-900/50 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Our Journey" title="Milestones" />
            <div className="relative">
              <div className="absolute left-1/2 h-full w-0.5 -translate-x-px bg-gradient-to-b from-store-glow/50 via-store-blue/40 to-transparent" aria-hidden />
              <div className="space-y-12">
                {milestones.map((milestone, i) => (
                  <Reveal key={milestone.year} delay={i * 0.05}>
                    <div
                      className={`relative flex items-center ${
                        i % 2 === 0 ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      <div
                        className={`w-5/12 ${
                          i % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                        }`}
                      >
                        <div className="card-surface p-6">
                          <div className="font-display text-2xl font-bold text-store-glow">
                            {milestone.year}
                          </div>
                          <h3 className="mt-1 font-semibold text-white">{milestone.title}</h3>
                          <p className="mt-1 text-sm text-gray-400">{milestone.desc}</p>
                        </div>
                      </div>
                      <span className="absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-dark-950 bg-store-glow shadow-glow-green" aria-hidden />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
