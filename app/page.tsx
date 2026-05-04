"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { BookingBanner } from "@/components/booking-banner"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { BookingModal } from "@/components/booking-modal"

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const openBooking = () => setIsBookingOpen(true)
  const closeBooking = () => setIsBookingOpen(false)

  return (
    <main>
      <Header onBookNow={openBooking} />
      <Hero onBookNow={openBooking} />
      <Services onBookNow={openBooking} />
      <BookingBanner onBookNow={openBooking} />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </main>
  )
}
