import { Hero } from '@/components/Hero'
import { ServiceCard } from '@/components/ServiceCard'
import { Testimonial } from '@/components/Testimonial'
import { CTASection } from '@/components/CTASection'
import { CheckCircle2, TrendingUp, Shield, Users } from 'lucide-react'
import { generateLocalBusinessSchema } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Professional Accounting & Tax Services in South Africa',
  description: 'Expert accounting, bookkeeping, payroll, and tax consulting services for SMEs, medical professionals, and entrepreneurs. Trusted solutions for your business success.',
  openGraph: {
    title: 'Niche Accounting - Your Complete Accounting & Tax Solution',
    description: 'Professional accounting services tailored for South African businesses',
  },
}

const services = [
  {
    title: 'Accounting & Bookkeeping',
    description: 'Comprehensive financial record-keeping and reporting to keep your business compliant and profitable.',
    icon: CheckCircle2,
    href: '/services/accounting-bookkeeping',
  },
  {
    title: 'Payroll Services',
    description: 'Efficient payroll management ensuring your employees are paid accurately and on time.',
    icon: Users,
    href: '/services/payroll',
  },
  {
    title: 'Tax Consulting',
    description: 'Strategic tax planning and compliance services to minimize liability and maximize returns.',
    icon: TrendingUp,
    href: '/services/tax-consulting',
  },
  {
    title: 'Virtual Accounting',
    description: 'Modern, cloud-based accounting solutions for businesses operating in the digital age.',
    icon: Shield,
    href: '/services/virtual-accounting',
  },
]

const testimonials = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Medical Professional',
    content: 'Niche Accounting\'s expertise in accounting for medical professionals has been invaluable. They understand the unique challenges we face and provide solutions that work.',
    rating: 5,
  },
  {
    name: 'James van der Merwe',
    role: 'SME Owner',
    content: 'Working with Niche Accounting has transformed how we manage our finances. Their attention to detail and proactive approach has saved us both time and money.',
    rating: 5,
  },
  {
    name: 'Linda Chen',
    role: 'Entrepreneur',
    content: 'As a startup founder, I needed someone who could grow with my business. Niche Accounting\'s virtual accounting services are exactly what modern businesses need.',
    rating: 5,
  },
]

export default function HomePage() {
  const schema = generateLocalBusinessSchema()
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <Hero />
      
      {/* Services Overview Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete Accounting Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From bookkeeping to tax consulting, we provide comprehensive financial services tailored to your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16">
              Why Choose Niche Accounting?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Expert Knowledge</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Years of experience serving SMEs, medical professionals, and entrepreneurs across South Africa.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Trusted & Compliant</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We ensure your business stays compliant with all South African tax and financial regulations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personalized Service</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every business is unique. We provide tailored solutions that fit your specific needs and goals.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Growth Focused</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We don\'t just manage your books—we help you understand your finances to drive business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Don\'t just take our word for it—hear from the businesses we\'ve helped succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <Testimonial key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <CTASection 
        title="Transform Your Business Finances Today"
        description="Get expert accounting support tailored to your business needs. Book a free consultation to discover how we can help you grow."
        buttonText="Book Your Free Consultation"
      />
    </>
  )
}
