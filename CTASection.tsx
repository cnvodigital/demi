import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface CTASectionProps {
  title: string
  description: string
  buttonText: string
  compact?: boolean
}

export function CTASection({ title, description, buttonText, compact = false }: CTASectionProps) {
  if (compact) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        <Button asChild className="bg-secondary hover:bg-secondary/90">
          <Link href="/contact">
            {buttonText}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl p-12 md:p-16 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            {title}
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl mx-auto text-pretty">
            {description}
          </p>
          <Button 
            size="lg" 
            asChild 
            className="bg-background text-foreground hover:bg-background/90 text-lg px-8"
          >
            <Link href="/contact">
              {buttonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
