/**
 * Central site configuration — single source of truth for brand/contact info.
 * Overridable via environment variables (see .env.example).
 */

export const site = {
  name: 'Nasrullah Enterprises',
  shortName: 'Nasrullah',
  tagline: 'Your Trusted B2B Wholesale & Distribution Partner',
  description:
    'Nasrullah Enterprises is a business-to-business enterprise that efficiently distributes high-quality products directly from manufacturers to retailers, ensuring reliability and value.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@nasrullahenterprises.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+923021433539',
  phoneDisplay: '+92 302 1433539',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '+923021433539',
  address: 'Main Business District, Lahore, Pakistan',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
} as const

/** WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const number = site.whatsapp.replace(/\D/g, '')
  const text = encodeURIComponent(
    message || 'Hello Nasrullah Enterprises! I would like to inquire about your B2B products.'
  )
  return `https://wa.me/${number}?text=${text}`
}
