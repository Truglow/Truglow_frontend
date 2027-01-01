import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative bg-[#4B3024] text-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-25">
        <Image
          src="/about-hero-improved.webp"
          alt="Tru Glow Hair, Skin, Laser and Plastic Surgery Clinic in Hyderabad"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#3A241B]/75 via-[#4B3024]/70 to-[#3A241B]/85" />

      <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24 relative z-10 max-w-5xl text-center">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#EBDCCD] mb-4">
          ABOUT TRU GLOW CLINIC · HYDERABAD
        </p>

        <h1
          id="about-hero-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-sm"
        >
          About Tru Glow Clinic: Dermatology, Skin, Hair &amp; Aesthetic Surgery in Hyderabad
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-[#FAF8F3]/95 max-w-3xl mx-auto leading-relaxed mb-8">
          Tru Glow Clinic is a dedicated dermatology clinic, skin and hair clinic, and aesthetic and cosmetic surgery clinic operating in Manikonda and HITEC City, Hyderabad. Every visit centers on individualized medical consultation, thoughtful treatment planning, modern clinical facilities, and responsible standards of safety and patient comfort.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F3] hover:bg-[#F1E3D0] text-[#4B3024] px-7 py-3 text-sm font-semibold transition-colors shadow-md"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
          <Link
            href="/procedure"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F3]/45 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 px-7 py-3 text-sm font-medium transition-colors"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
