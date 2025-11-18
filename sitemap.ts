import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://your-domain.com'

  // Static pages
  const routes = [
    '',
    '/about',
    '/services',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Service pages
  const services = [
    'accounting-bookkeeping',
    'payroll',
    'tax-consulting',
    'business-administration',
    'virtual-accounting',
    'medical-professionals',
    'vat-services',
    'financial-consulting',
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Blog posts
  const blogPosts = [
    'tax-tips-small-businesses-south-africa',
    'virtual-accounting-future',
    'medical-professionals-reduce-tax-liability',
    'understanding-vat-south-african-businesses',
    'payroll-best-practices-2024',
    'financial-planning-entrepreneurs',
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...routes, ...services, ...blogPosts]
}
