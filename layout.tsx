import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'),
  title: {
    default: 'Niche Accounting - Professional Accounting & Tax Services in South Africa',
    template: '%s | Niche Accounting'
  },
  description: 'Expert accounting, bookkeeping, payroll, and tax consulting services for SMEs, medical professionals, and entrepreneurs in South Africa.',
  keywords: ['accounting', 'bookkeeping', 'tax consulting', 'payroll', 'South Africa', 'virtual accounting', 'medical professionals'],
  authors: [{ name: 'Niche Accounting' }],
  alternates: {
    canonical: 'https://your-domain.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://your-domain.com',
    siteName: 'Niche Accounting',
    title: 'Niche Accounting - Professional Accounting & Tax Services',
    description: 'Expert accounting, bookkeeping, payroll, and tax consulting services for SMEs, medical professionals, and entrepreneurs in South Africa.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Niche Accounting - Professional Accounting & Tax Services',
    description: 'Expert accounting services for South African businesses',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
    generator: 'v0.app'
}

export const viewport = {
  themeColor: '#0A1A3F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
