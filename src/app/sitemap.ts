import type { MetadataRoute } from 'next'
import { site } from '@/data/site'
import { categories, products } from '@/data/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes = [
    '',
    '/products',
    '/about',
    '/partnerships',
    '/founders',
    '/contact',
    '/privacy',
    '/terms',
    '/categories',
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const categoryRoutes = categories.map((c) => ({
    url: `${site.url}/products/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const productRoutes = products.map((p) => ({
    url: `${site.url}/products/${p.category}/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...categoryRoutes, ...productRoutes]
}
