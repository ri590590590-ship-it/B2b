'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, MessageCircle } from 'lucide-react'
import Logo from '@/components/Logo'
import { categories } from '@/data/products'
import { whatsappLink } from '@/data/site'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCatOpen, setIsCatOpen] = useState(false)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)
  const catRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus at render time when the route changes (avoids setState-in-effect)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    if (isMobileOpen) setIsMobileOpen(false)
    if (isCatOpen) setIsCatOpen(false)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setIsCatOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-dark-950/80 to-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-20 items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href)
              if (item.href === '/products') {
                return (
                  <div key={item.href} ref={catRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setIsCatOpen((v) => !v)}
                      className={`nav-link flex items-center gap-1 text-sm ${
                        active ? 'active text-white' : 'text-gray-300 hover:text-white'
                      }`}
                      aria-expanded={isCatOpen}
                      aria-haspopup="true"
                    >
                      Products
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isCatOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isCatOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl border border-white/10 bg-dark-850/95 p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
                        >
                          <Link
                            href="/products"
                            className="mb-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                          >
                            All Products
                            <span className="rounded-full bg-store-glow/15 px-2 py-0.5 text-[10px] font-bold text-store-glow">
                              {categories.length}
                            </span>
                          </Link>
                          {categories.map((c) => (
                            <Link
                              key={c.id}
                              href={`/products/${c.slug}`}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-green/20 text-store-glow">
                                <span className="h-2 w-2 rounded-full bg-store-glow" />
                              </span>
                              {c.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link text-sm ${active ? 'active text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost gap-2 px-4 py-2 text-sm"
            >
              <MessageCircle className="h-4 w-4 text-store-glow" />
              WhatsApp
            </a>
            <Link href="/contact" className="btn-primary px-5 py-2.5 text-sm">
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-dark-900/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-store-glow/10 text-store-glow'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                Product Categories
              </div>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/products/${c.slug}`}
                  className="block rounded-xl px-4 py-2.5 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {c.name}
                </Link>
              ))}
              <div className="flex gap-3 px-4 pt-5">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex-1 gap-2 py-3 text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-store-glow" />
                  WhatsApp
                </a>
                <Link href="/contact" className="btn-primary flex-1 py-3 text-sm">
                  Get a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}