"use client"

import { Button } from "@/components/ui/button"

interface BookingBannerProps {
  onBookNow: () => void
}

export function BookingBanner({ onBookNow }: BookingBannerProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with subtle texture */}
      <div className="absolute inset-0 bg-secondary" />
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary-foreground mb-4">
          Ready to Unwind?
        </h2>
        <p className="text-secondary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Reserve your experience today and let us guide you on a journey of relaxation and renewal.
        </p>
        <Button
          onClick={onBookNow}
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-10 py-6 text-base shadow-lg"
        >
          Book Your Session
        </Button>
      </div>
    </section>
  )
}
