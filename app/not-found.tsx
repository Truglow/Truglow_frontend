import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, Home } from "lucide-react"

export const metadata: Metadata = {
  title: "Page Not Found | Tru Glow Clinic",
  description:
    "The page you are looking for could not be found. Explore Tru Glow dermatology, hair transplant, laser treatments, and specialists in Hyderabad.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <section className="min-h-[65vh] bg-[#FAF8F3] text-[#4B3024] flex items-center py-20 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6A56]">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#4B3024]">
          This page could not be found
        </h1>
        <p className="text-base sm:text-lg text-[#5E4539] leading-relaxed">
          The link may have moved or is no longer available. You can continue exploring our clinics, doctors, and treatments below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#4B3024] hover:bg-[#3A241B] text-[#FAF8F3] px-7 py-3 text-sm font-semibold transition-colors"
          >
            <Home className="h-4 w-4" />
            Back to Homepage
          </Link>
          <Link
            href="/appointment"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#4B3024] text-[#4B3024] hover:bg-[#F1E3D0] px-7 py-3 text-sm font-semibold transition-colors"
          >
            <Calendar className="h-4 w-4" />
            Book Appointment
          </Link>
        </div>

        <nav
          aria-label="Helpful clinic links"
          className="pt-8 border-t border-[#E5D9C8] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#7A5949]"
        >
          <Link href="/doctors" className="hover:text-[#4B3024] hover:underline inline-flex items-center gap-1">
            Our Doctors <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/procedure" className="hover:text-[#4B3024] hover:underline inline-flex items-center gap-1">
            Our Services <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/blog" className="hover:text-[#4B3024] hover:underline inline-flex items-center gap-1">
            Blogs <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/contact" className="hover:text-[#4B3024] hover:underline inline-flex items-center gap-1">
            Contact Us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </section>
  )
}
