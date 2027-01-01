import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { doctorsOrderedForDirectory } from "@/lib/doctors-data"

interface DepartmentSpecialistsProps {
  category: "skin" | "hair" | "laser" | "plastic"
  heading: string
  subheading?: string
}

export function DepartmentSpecialists({
  category,
  heading,
  subheading,
}: DepartmentSpecialistsProps) {
  const targetPath = `/${category}`
  const matchingDoctors = doctorsOrderedForDirectory.filter((doctor) =>
    doctor.departments.some((dept) => dept.href === targetPath)
  )

  if (matchingDoctors.length === 0) return null

  return (
    <section
      aria-labelledby={`specialists-${category}-heading`}
      className="py-14 bg-white border-t border-gray-200"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 mb-1.5">
              TRU GLOW MEDICAL TEAM · HYDERABAD
            </p>
            <h2
              id={`specialists-${category}-heading`}
              className="text-2xl md:text-3xl font-bold text-gray-900"
            >
              {heading}
            </h2>
            {subheading && (
              <p className="text-sm md:text-base text-gray-600 mt-1.5 max-w-2xl">
                {subheading}
              </p>
            )}
          </div>
          <Link
            href="/doctors"
            className="text-sm font-semibold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            View All Specialists <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingDoctors.map((doctor) => (
            <article
              key={doctor.slug}
              className="rounded-xl border border-gray-200 bg-gray-50/70 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border border-amber-200">
                  <Image
                    src={doctor.image}
                    alt={`${doctor.name} — ${doctor.specialization} at Tru Glow Hyderabad`}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base text-gray-900">
                    <Link
                      href={`/doctors/${doctor.slug}`}
                      className="hover:text-primary hover:underline underline-offset-4"
                    >
                      {doctor.name}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-primary mt-0.5">
                    {doctor.specialization}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {doctor.qualifications}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-200 text-xs">
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="font-semibold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  Profile &amp; Articles <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/appointment?doctor=${doctor.slug}&category=${category}`}
                  className="inline-flex items-center gap-1 rounded-full bg-primary hover:bg-primary/90 text-white px-3.5 py-1.5 font-medium transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book with {doctor.shortCtaName}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
