import Image from "next/image"
import Link from "next/link"
import { CheckCircle, ArrowRight } from "lucide-react"

const facilityHighlights = [
  {
    title: "Modern Clinical Facilities",
    detail:
      "Purpose-organized spaces designed for outpatient dermatology, laser procedures, hair restoration, and surgical care.",
  },
  {
    title: "Private Consultation Rooms",
    detail:
      "Dedicated consultation rooms offering privacy and unhurried time for clinical evaluations.",
  },
  {
    title: "Dedicated Treatment Equipment",
    detail:
      "Treatment rooms equipped for scheduled skin, hair, laser, and procedural workflows as recommended during consultation.",
  },
  {
    title: "Operating Rooms",
    detail:
      "Equipped operating rooms supporting surgical procedures in controlled, hygienic clinical conditions.",
  },
  {
    title: "Comfortable Recovery Areas",
    detail:
      "Calm recovery spaces arranged for patient rest and observation after procedural sessions.",
  },
  {
    title: "Clean & Sterile Environment",
    detail:
      "Consistent attention to cleanliness, surface hygiene, and sterilization across treatment zones.",
  },
  {
    title: "Patient Comfort Amenities",
    detail:
      "Thoughtful reception and waiting amenities designed to make clinic visits smooth and comfortable.",
  },
]

export default function OurFacility() {
  return (
    <section
      aria-labelledby="about-facility-heading"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5949] mb-2">
            CLINICAL INFRASTRUCTURE
          </p>
          <h2
            id="about-facility-heading"
            className="text-3xl md:text-4xl font-bold text-[#4B3024] mb-3"
          >
            Our Facility &amp; Clinical Environment
          </h2>
          <p className="text-base md:text-lg text-[#5E4539] leading-relaxed">
            Tru Glow Clinic spaces are arranged to support medical cleanliness, patient privacy, and comfort across consultation, treatment, and recovery stages. Specific room and branch scheduling is planned based on your recommended procedure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Verified Clinic Facility Images */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative h-56 sm:h-64 w-full rounded-xl shadow-sm overflow-hidden border border-[#E5D9C8] bg-[#FAF8F3]">
              <Image
                src="/clinic-treatment-room.webp"
                alt="Dermatology and aesthetic procedure room at Tru Glow Clinic Hyderabad"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-56 sm:h-64 w-full rounded-xl shadow-sm overflow-hidden border border-[#E5D9C8] bg-[#FAF8F3]">
              <Image
                src="/clinic-equipment.webp"
                alt="Clinical treatment equipment inside Tru Glow Hyderabad clinic"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-56 sm:h-64 w-full rounded-xl shadow-sm overflow-hidden border border-[#E5D9C8] bg-[#FAF8F3]">
              <Image
                src="/real-photos/2.webp"
                alt="Hair and skin procedure suite at Tru Glow Clinic Hyderabad"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-56 sm:h-64 w-full rounded-xl shadow-sm overflow-hidden border border-[#E5D9C8] bg-[#FAF8F3]">
              <Image
                src="/real-photos/4.webp"
                alt="Sterile medical preparation and treatment area at Tru Glow Clinic Hyderabad"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Structured Facility Highlights */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl font-bold text-[#4B3024]">
              Designed for Privacy, Sterility &amp; Comfort
            </h3>
            <ul className="space-y-4">
              {facilityHighlights.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 pb-3 border-b border-[#EFE5D8] last:border-b-0 last:pb-0"
                >
                  <CheckCircle
                    className="h-5 w-5 text-amber-700 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-[#4B3024]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#5E4539] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-[#4B3024] hover:text-amber-800 underline underline-offset-4"
              >
                View Clinic Photo Gallery <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/appointment"
                className="inline-flex items-center gap-1.5 text-[#4B3024] hover:text-amber-800 underline underline-offset-4"
              >
                Book a Clinic Visit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
