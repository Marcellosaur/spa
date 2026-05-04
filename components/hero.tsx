"use client"

import { Button } from "@/components/ui/button"

interface HeroProps {
  onBookNow: () => void
}

export function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <span className="inline-block text-sm uppercase tracking-[0.3em] text-card/90 mb-6 font-medium">
          Welcome to Serenity
        </span>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-card mb-6 text-balance leading-tight">
          Restore. Renew. Rejuvenate.
        </h1>
        <p className="text-lg md:text-xl text-card/90 max-w-2xl mx-auto mb-10 text-pretty font-light">
          Discover a sanctuary of tranquility where expert therapists and luxurious treatments 
          come together to nurture your body, mind, and soul.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onBookNow}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-8 py-6 text-base"
          >
            Book an Appointment
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-card text-black hover:bg-card/10 font-medium px-8 py-6 text-base"
          >
            <a href="#services">Explore Services</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-card/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-card/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
