import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Sarah M.",
    initials: "SM",
    rating: 5,
    quote: "Absolutely wonderful experience! The aromatherapy massage was heavenly, and the staff made me feel so welcomed. I left feeling completely renewed.",
  },
  {
    name: "Jessica L.",
    initials: "JL",
    rating: 5,
    quote: "I&apos;ve been to many spas, but Serenity is in a league of its own. The attention to detail and the serene atmosphere make every visit truly special.",
  },
  {
    name: "Amanda R.",
    initials: "AR",
    rating: 5,
    quote: "The facial treatment was incredible! My skin has never looked better. The therapist took the time to understand my skin concerns and customized everything.",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm uppercase tracking-[0.2em] text-secondary mb-4 font-medium">
            Reviews
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hear from our valued guests about their transformative experiences at Serenity.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-8">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-foreground leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="font-serif font-semibold text-foreground">
                      {testimonial.initials}
                    </span>
                  </div>
                  <span className="font-medium text-foreground">
                    {testimonial.name}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
