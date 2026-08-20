import Link from 'next/link'
import { MapPin, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react'
import { site, whatsappLink } from '@/data/site'
import { categories } from '@/data/products'

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/founders', label: 'Our Founders' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/contact', label: 'Contact' },
]

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-dark-950/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-5 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="Nasrullah Enterprises"
                className="h-16 w-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">{site.description}</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline gap-2 px-5 py-2.5 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-6 font-display text-sm font-bold uppercase tracking-widest text-white">
              Products
            </h3>
            <ul className="space-y-3">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-store-glow"
                  >
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-sm font-semibold text-white transition-colors hover:text-store-glow"
                >
                  View All Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 font-display text-sm font-bold uppercase tracking-widest text-white">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-store-glow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 font-display text-sm font-bold uppercase tracking-widest text-white">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-store-glow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-display text-sm font-bold uppercase tracking-widest text-white">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-store-glow" />
                <span className="text-gray-400">{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-store-glow" />
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="text-gray-400 transition-colors hover:text-store-glow"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-store-glow" />
                <a
                  href={`mailto:${site.email}`}
                  className="text-gray-400 transition-colors hover:text-store-glow"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-store-glow" />
                <span className="text-gray-400">{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs uppercase tracking-widest text-gray-600">
              Wholesale
            </span>
            <span className="text-gray-600">•</span>
            <span className="mr-1 text-xs uppercase tracking-widest text-gray-600">
              B2B
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-xs uppercase tracking-widest text-gray-600">
              Distribution
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
