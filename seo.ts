export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Niche Accounting',
    description: 'Professional accounting, bookkeeping, payroll, and tax consulting services for South African businesses',
    url: 'https://your-domain.com',
    telephone: '+27-XX-XXX-XXXX',
    email: 'info@nicheaccounting.co.za',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ZA',
      addressRegion: 'South Africa'
    },
    geo: {
      '@type': 'GeoCoordinates',
      addressCountry: 'ZA'
    },
    founder: {
      '@type': 'Person',
      name: 'Niche Accounting Team',
      jobTitle: 'Professional Accountants',
      description: 'Experienced accounting professionals specializing in SMEs, medical professionals, and entrepreneurs'
    },
    priceRange: '$$',
    areaServed: {
      '@type': 'Country',
      name: 'South Africa'
    },
    serviceType: [
      'Accounting Services',
      'Bookkeeping',
      'Payroll Services',
      'Tax Consulting',
      'Business Administration',
      'Virtual Accounting'
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00'
      }
    ]
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Niche Accounting',
      url: 'https://your-domain.com'
    },
    areaServed: {
      '@type': 'Country',
      name: 'South Africa'
    },
    url: service.url
  }
}

export function generateArticleSchema(article: {
  title: string
  description: string
  datePublished: string
  url: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    author: {
      '@type': 'Person',
      name: 'Niche Accounting Team',
      jobTitle: 'Professional Accountants'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Niche Accounting',
      url: 'https://your-domain.com'
    },
    url: article.url,
    ...(article.image && { image: article.image })
  }
}

export function generateBreadcrumbSchema(breadcrumbs: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url
    }))
  }
}
