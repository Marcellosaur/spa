"use client"

import { Flower2, Sparkles, Bath, Scissors, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ServicesProps {
  onBookNow: () => void
}

const services = [
  {
    icon: Flower2,
    title: "Massages",
    description: "Aromatherapy, Swedish, Reflexology, Hot Stone — for stress relief and improved circulation.",
    treatments: ["Aromatherapy", "Swedish", "Reflexology", "Hot Stone"],
  },
  {
    icon: Sparkles,
    title: "Facials",
    description: "Purifying, Hydrating, and Rejuvenating treatments tailored to individual skin types.",
    treatments: ["Purifying", "Hydrating", "Rejuvenating", "Anti-Aging"],
  },
  {
    icon: Bath,
    title: "Body Treatments",
    description: "Coffee & sugar scrubs, paraffin wraps to exfoliate and deeply hydrate your skin.",
    treatments: ["Coffee Scrub", "Sugar Scrub", "Paraffin Wrap", "Mud Wrap"],
  },
  {
    icon: Scissors,
    title: "Beauty & Grooming",
    description: "Waxing, eyebrow grooming, gel manicures & pedicures for a polished look.",
    treatments: ["Waxing", "Eyebrow Grooming", "Gel Manicure", "Pedicure"],
  },
  {
    icon: Heart,
    title: "Wellness & Yoga",
    description: "Guided yoga sessions, breathwork, and mindfulness classes for holistic well-being.",
    treatments: ["Yoga Sessions", "Breathwork", "Meditation", "Mindfulness"],
  },
]

export function Services({ onBookNow }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm uppercase tracking-[0.2em] text-secondary mb-4 font-medium">
            Treatments
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Our Signature Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Indulge in our carefully curated selection of premium spa treatments 
            designed to restore balance and enhance your natural beauty.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-card border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <service.icon className="w-7 h-7 text-secondary group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.treatments.map((treatment, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full"
                    >
                      {treatment}
                    </span>
                  ))}
                </div>
                <button
                  onClick={onBookNow}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1 group/link"
                >
                  Book Now
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
