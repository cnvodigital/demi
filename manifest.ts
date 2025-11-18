import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Niche Accounting - Professional Accounting Services',
    short_name: 'Niche Accounting',
    description: 'Expert accounting, bookkeeping, payroll, and tax consulting services for South African businesses',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0A1A3F',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
