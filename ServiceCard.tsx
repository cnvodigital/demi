import Link from 'next/link'
import { type LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
}

export function ServiceCard({ title, description, icon: Icon, href }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group block p-8 bg-card rounded-2xl border border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300"
    >
      <div className="mb-6">
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
          <Icon className="h-7 w-7 text-secondary" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors">
        {title}
      </h3>
      
      <p className="text-muted-foreground leading-relaxed mb-4">
        {description}
      </p>
      
      <div className="flex items-center text-secondary font-medium group-hover:gap-2 transition-all">
        <span>Learn more</span>
        <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  )
}
