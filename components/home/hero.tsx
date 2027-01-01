"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import Image from "next/image"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loadAllSlides, setLoadAllSlides] = useState(false)

  const slides = [
    {
      src: "/hero-slide-1.webp",
      alt: "Tru Glow Dermatology, Hair Transplant and Plastic Surgery Clinic in Hyderabad",
    },
    {
      src: "/hero-slide-2.webp",
      alt: "Dermatologist skin care and aesthetic consultation room at Tru Glow Hyderabad",
    },
    {
      src: "/hero-slide-3.webp",
      alt: "Modern hair restoration and FUE/DHI transplant facility at Tru Glow Hyderabad",
    },
    {
      src: "/hero-slide-4.webp",
      alt: "Advanced laser hair removal and aesthetic treatment suite at Tru Glow Hyderabad",
    },
  ]

  // Defer secondary carousel slide images cleanly until after initial LCP paint
  useEffect(() => {
    const preloadTimer = setTimeout(() => {
      setLoadAllSlides(true)
    }, 1500)

    const interval = setInterval(() => {
      setLoadAllSlides(true)
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => {
      clearTimeout(preloadTimer)
      clearInterval(interval)
    }
  }, [slides.length])

  return (
    <div className="relative text-white overflow-hidden min-h-[580px] md:min-h-[680px]">
      {/* Background Images Carousel */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          if (index > 0 && !loadAllSlides && index !== currentSlide) {
            return null
          }
          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
            />
          )
        })}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10 flex items-center min-h-[580px] md:min-h-[680px]">
        <div className="max-w-3xl">
          <div className="bg-black/40 md:bg-black/35 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-xl border border-white/10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-down delay-100 drop-shadow-lg">
              <span className="block">Dermatology &</span>
              <span className="block">Plastic Surgery</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 text-white/90 animate-fade-in-up delay-200 drop-shadow-md">
              Experience renewed confidence through advanced dermatology, aesthetic excellence, and certified cosmetic surgery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Button
                asChild
                size="lg"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <Link href="/contact">Book Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/80 text-white rounded-full shadow-md px-8 py-3 font-semibold tracking-widest uppercase transition-all duration-300 bg-white/10 hover:bg-white/20 hover:text-white hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
              ? "bg-white w-8"
              : "bg-white/50 hover:bg-white/75"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
