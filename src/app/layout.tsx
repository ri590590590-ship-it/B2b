import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { site } from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | B2B Wholesale & Distribution`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'B2B',
    'wholesale',
    'distribution',
    'industrial supplies',
    'electronics',
    'tools',
    'safety equipment',
    'plumbing',
    'Pakistan wholesale',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | B2B Wholesale & Distribution`,
    description: site.description,
    url: site.url,
    locale: 'en_US',
    images: [{ url: `${site.url}/images/store.jpg`, width: 1920, height: 1280, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | B2B Wholesale & Distribution`,
    description: site.description,
    images: [`${site.url}/images/store.jpg`],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/icon.png',
  },
  alternates: {
    canonical: site.url,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Navbar />
        <main className="relative z-10 min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
