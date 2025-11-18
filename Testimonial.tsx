import { Star } from 'lucide-react'

interface TestimonialProps {
  name: string
  role: string
  content: string
  rating: number
}

export function Testimonial({ name, role, content, rating }: TestimonialProps) {
  return (
    <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
      {/* Rating stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
        ))}
      </div>

      {/* Testimonial content */}
      <p className="text-muted-foreground leading-relaxed mb-6">
        "{content}"
      </p>

      {/* Author info */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
          <span className="text-lg font-semibold text-primary">
            {name.charAt(0)}
          </span>
        </div>
        <div>
          <div className="font-semibold text-foreground">{name}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
        </div>
      </div>
    </div>
  )
}
