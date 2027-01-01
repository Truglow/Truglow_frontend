import Link from "next/link"
import { ArrowRight } from "lucide-react"

const areasOfCare = [
  {
    category: "Skin",
    title: "Clinical & Aesthetic Dermatology",
    description:
      "Diagnostic and aesthetic dermatology plans addressing active skin concerns, barrier health, uneven pigment, and progressive ageing changes.",
    services: [
      "Acne & scar treatment",
      "Pigmentation correction & hyperpigmentation solutions",
      "Clinical & aesthetic dermatology (Hydrafacial, Medifacial, Vampire Facial, Korean Facial)",
      "Anti-ageing treatments, skin lifting & tightening",
      "Skin rejuvenation & laser scar reduction",
    ],
    primaryHref: "/skin",
    primaryLabel: "Explore Skin Treatments",
    procedureHref: "/procedure?tab=skin",
  },
  {
    category: "Hair",
    title: "Hair Restoration & Scalp Care",
    description:
      "Evaluation and tailored restoration plans for pattern hair thinning, scalp conditions, hair regrowth therapies, and hair transplantation.",
    services: [
      "Hair transplant (FUE, Sapphire FUE, DHI)",
      "Hair loss treatments (GFC, PRP, Mesotherapy, LLLT)",
      "Hair regrowth & restoration therapies",
      "Exosome therapy",
      "Hair patch integration & anti-dandruff / alopecia care",
    ],
    primaryHref: "/hair",
    primaryLabel: "Explore Hair Treatments",
    procedureHref: "/procedure?tab=hair",
  },
  {
    category: "Laser",
    title: "Laser Hair Reduction & Scar Laser Care",
    description:
      "Targeted laser hair reduction calibrated for individual skin and hair characteristics alongside laser skin and scar procedures.",
    services: [
      "Full-body laser hair removal",
      "Face, underarm and bikini laser treatments",
      "Laser scar reduction & laser toning",
      "Laser tanning removal",
    ],
    primaryHref: "/laser",
    primaryLabel: "Explore Laser Treatments",
    procedureHref: "/procedure?tab=laser",
  },
  {
    category: "Aesthetics & Plastic Surgery",
    title: "Aesthetic & Cosmetic Surgery Clinic",
    description:
      "Facial aesthetics, reconstructive procedures, body contouring, and cosmetic surgery planned around anatomy and clear surgical expectations.",
    services: [
      "Botox and dermal fillers",
      "Rhinoplasty (nose surgery)",
      "Breast surgery & gynecomastia correction",
      "Lip augmentation, scar revision & Brazilian Butt Lift",
      "Eyebrow, beard & hair transplantation and cosmetic gynecology",
    ],
    primaryHref: "/plastic",
    primaryLabel: "Explore Plastic Surgery",
    procedureHref: "/procedure?tab=plastic",
  },
]

export default function AreasOfCare() {
  return (
    <section
      aria-labelledby="areas-of-care-heading"
      className="py-16 sm:py-20 bg-[#FAF8F3] border-t border-[#E5D9C8]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5949] mb-2">
              CLINICAL DEPARTMENTS
            </p>
            <h2
              id="areas-of-care-heading"
              className="text-3xl md:text-4xl font-bold text-[#4B3024] mb-3"
            >
              Our Areas of Care
            </h2>
            <p className="text-base md:text-lg text-[#5E4539] leading-relaxed">
              Tru Glow functions as a skin and hair clinic in Hyderabad as well as an aesthetic and cosmetic surgery clinic, uniting dermatology, hair restoration, laser care, and reconstructive procedures across four dedicated departments.
            </p>
          </div>
          <Link
            href="/procedure"
            className="text-sm font-semibold text-[#4B3024] hover:text-amber-800 underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
          >
            View Complete Service Directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areasOfCare.map((area) => (
            <article
              key={area.category}
              className="bg-white rounded-2xl border border-[#E2D0B9] p-6 sm:p-8 shadow-xs flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800 mb-1.5">
                  {area.category}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#4B3024] mb-2.5">
                  {area.title}
                </h3>
                <p className="text-sm text-[#5E4539] leading-relaxed mb-4">
                  {area.description}
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4B3024] mb-6">
                  {area.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#EFE5D8] flex flex-wrap items-center justify-between gap-3 text-sm">
                <Link
                  href={area.primaryHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#4B3024] hover:text-amber-800 underline underline-offset-4"
                >
                  {area.primaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={area.procedureHref}
                  className="text-xs font-medium text-[#7A5949] hover:text-[#4B3024] underline underline-offset-4"
                >
                  See Procedures List
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
