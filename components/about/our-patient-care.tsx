import Link from "next/link"
import {
  ClipboardList,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react"

const carePrinciples = [
  {
    step: "01",
    title: "Understanding Individual Concerns",
    description:
      "Appointments begin with listening closely to what prompted your visit—whether a skin concern, hair thinning, unwanted hair, or an aesthetic or reconstructive surgical question.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Consultation Before Treatment",
    description:
      "We conduct an in-clinic evaluation and review relevant medical history before recommending any procedure, medication, or care schedule.",
    icon: Stethoscope,
  },
  {
    step: "03",
    title: "Personalized Treatment Planning",
    description:
      "Recommendations are shaped around your individual skin type, hair concern, health suitability, and practical recovery expectations rather than standardized packages.",
    icon: ClipboardList,
  },
  {
    step: "04",
    title: "Explaining Relevant Options Clearly",
    description:
      "Appropriate surgical and non-surgical choices, session pacing, limitations, and post-care guidance are explained plainly so you can decide comfortably.",
    icon: UserCheck,
  },
  {
    step: "05",
    title: "Comfortable Clinical Environment",
    description:
      "Private consultation rooms and dedicated recovery areas are organized so visits feel calm, respectful, and unhurried.",
    icon: Sparkles,
  },
  {
    step: "06",
    title: "Cleanliness & Sterilization Practices",
    description:
      "Our consultation rooms, laser suites, recovery areas, and operating rooms follow appropriate clinical hygiene and sterilization practices.",
    icon: ShieldCheck,
  },
]

export default function OurPatientCare() {
  return (
    <section
      aria-labelledby="patient-care-heading"
      className="py-16 sm:py-20 bg-[#F7F1E7] border-y border-[#E5D9C8]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5949] mb-2">
            PATIENT-CENTERED CARE
          </p>
          <h2
            id="patient-care-heading"
            className="text-3xl md:text-4xl font-bold text-[#4B3024] mb-3"
          >
            Our Approach to Patient Care
          </h2>
          <p className="text-base md:text-lg text-[#5E4539] leading-relaxed">
            Whether visiting our dermatology clinic in Hyderabad for ongoing skin care or exploring hair restoration or surgery, patient decisions always start with diagnosis and clear conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {carePrinciples.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.step}
                className="bg-[#FAF8F3] rounded-2xl border border-[#E2D0B9] p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B6A56]">
                      {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#F1E3D0] flex items-center justify-center text-[#4B3024]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#4B3024] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5E4539] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-medium text-[#4B3024]">
          <Link href="/faq" className="underline underline-offset-4 hover:text-amber-800">
            Read Patient FAQs →
          </Link>
          <Link href="/appointment" className="underline underline-offset-4 hover:text-amber-800">
            Schedule a Consultation →
          </Link>
        </div>
      </div>
    </section>
  )
}
