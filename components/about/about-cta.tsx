import Link from "next/link"
import { ArrowRight, Calendar, Mail, Phone } from "lucide-react"

export default function AboutCta() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="py-16 sm:py-20 bg-[#4B3024] text-[#FAF8F3]"
    >
      <div className="container mx-auto px-4 max-w-5xl text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6D4BF]">
          START YOUR CONSULTATION
        </p>
        <h2
          id="about-cta-heading"
          className="text-3xl md:text-4xl font-bold text-[#FAF8F3]"
        >
          Visit Tru Glow Clinic in Manikonda or HITEC City
        </h2>
        <p className="text-base md:text-lg text-[#EAE0D3] max-w-2xl mx-auto leading-relaxed">
          Speak with our clinic team to schedule an in-person consultation for dermatology, hair restoration, laser treatments, or plastic and cosmetic surgery in Hyderabad.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#F1E3D0] pt-1">
          <a
            href="tel:+917799427273"
            className="inline-flex items-center gap-2 hover:text-white underline underline-offset-4"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>+91 7799427273</span>
          </a>
          <a
            href="tel:+917799127273"
            className="inline-flex items-center gap-2 hover:text-white underline underline-offset-4"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>+91 7799127273</span>
          </a>
          <a
            href="mailto:truglowcs@gmail.com"
            className="inline-flex items-center gap-2 hover:text-white underline underline-offset-4"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>truglowcs@gmail.com</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F3] hover:bg-[#F1E3D0] text-[#4B3024] px-8 py-3.5 text-sm font-semibold transition-colors shadow-md"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Appointment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F3]/40 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 px-7 py-3.5 text-sm font-medium transition-colors"
          >
            Contact Us &amp; Locations
          </Link>
        </div>
      </div>
    </section>
  )
}
