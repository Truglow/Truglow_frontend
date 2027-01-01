import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Playfair_Display } from "next/font/google"
import {
  ArrowRight,
  Calendar,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  DoorClosed,
} from "lucide-react"
import {
  concernRecommendations,
  doctors,
  doctorsOrderedForDirectory,
} from "@/lib/doctors-data"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildPhysicianSchema,
  buildWebPageSchema,
  SITE_URL,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { DoctorNavPills } from "@/components/doctors/doctor-nav-pills"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = buildPageMetadata({
  title: "Dermatologists & Cosmetic Surgeons in Hyderabad | Tru Glow",
  description:
    "Meet Tru Glow specialists in Manikonda & HITEC City, Hyderabad: Dr. Vijay Bhattipolu, Dr. Pranay Reddy, Dr. Vyshali Reddy, and Dr. Anusha Vadlapatla.",
  keywords:
    "dermatologist in Hyderabad, hair transplant surgeon Hyderabad, plastic surgeon Hyderabad, maxillofacial surgeon Hyderabad, Dr Vijay Bhattipolu, Dr Pranay Reddy, Dr Vyshali Reddy, Dr Anusha Vadlapatla",
  path: "/doctors",
  ogImage: "/doctor-vijay.webp",
  ogImageAlt: "Medical specialists and dermatologists at Tru Glow Clinic Hyderabad",
})

const careSteps = [
  {
    number: "01",
    title: "Meet a specialist",
    description:
      "Your first visit is with a doctor in a private consultation room, not a sales coordinator.",
  },
  {
    number: "02",
    title: "Get a clear diagnosis",
    description:
      "We find the cause first, then explain your options, timelines and costs plainly.",
  },
  {
    number: "03",
    title: "Treatment by the right doctor",
    description:
      "Dermatologists and surgeons work together so your plan is shared and each step is done by the right specialist.",
  },
  {
    number: "04",
    title: "Follow-up & aftercare",
    description:
      "Clear post-care guidance, reviews and answers until you feel well.",
  },
]

const clinicStandards = [
  {
    title: "Modern operating rooms",
    description:
      "State-of-the-art operating rooms maintained with strict sterilization and hygiene protocols.",
    icon: ShieldCheck,
  },
  {
    title: "US-FDA approved technology",
    description:
      "Advanced US-FDA approved laser and dermatological equipment selected for Indian skin and hair.",
    icon: Sparkles,
  },
  {
    title: "Private consultation rooms",
    description:
      "Dedicated private consultation rooms for unhurried, discreet doctor evaluations.",
    icon: DoorClosed,
  },
  {
    title: "Comfortable recovery areas",
    description:
      "Calm, comfortable recovery spaces designed for patient rest and attentive post-procedure support.",
    icon: HeartHandshake,
  },
]

export default function DoctorsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Our Doctors", path: "/doctors" },
    ],
    "/doctors"
  )

  const doctorsWebPageSchema = buildWebPageSchema({
    path: "/doctors",
    name: "Dermatologists & Cosmetic Surgeons in Hyderabad | Tru Glow",
    description:
      "Meet Tru Glow specialists in Manikonda & HITEC City, Hyderabad: Dr. Vijay Bhattipolu, Dr. Pranay Reddy, Dr. Vyshali Reddy, and Dr. Anusha Vadlapatla.",
    pageType: "CollectionPage",
  })

  const medicalTeamSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/doctors#team`,
    name: "Tru Glow Clinic Doctors",
    url: `${SITE_URL}/doctors`,
    itemListElement: doctorsOrderedForDirectory.map((doctor, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: buildPhysicianSchema(doctor),
    })),
  }

  const navItems = [
    ...doctorsOrderedForDirectory.map((doctor) => ({
      id: doctor.slug,
      label: doctor.name,
    })),
    { id: "which-doctor", label: "Which doctor should I see?" },
  ]

  const doctorsBySlug = new Map(doctors.map((d) => [d.slug, d]))

  return (
    <div
      className={`${playfair.variable} min-h-screen bg-[#FAF8F3] text-[#4B3024]`}
    >
      <JsonLd data={doctorsWebPageSchema} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={medicalTeamSchema} />

      {/* Section 2: Warm Light Beige Hero */}
      <section className="w-full bg-[#F1E3D0] border-b border-[#E2D0B9] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#7A5949] mb-4">
            OUR DOCTORS
          </p>

          <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-4xl sm:text-5xl md:text-[56px] font-medium leading-[1.12] tracking-tight text-[#4B3024] mb-6">
            <span className="block">The specialists behind every</span>
            <span className="block">Tru Glow result</span>
          </h1>

          <p className="text-base sm:text-lg text-[#5E4539] max-w-2xl mx-auto leading-relaxed mb-8">
            Dermatologists, a plastic and cosmetic surgeon and a maxillofacial
            surgeon, working as one team across two clinics, for laser and
            surgery. Meet them, see what each one treats, and find the right
            doctor for your concern.
          </p>

          {/* Information Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center rounded-full bg-[#FAF8F3] border border-[#DECBAE] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#4B3024]">
              4 specialist doctors
            </span>
            <span className="inline-flex items-center rounded-full bg-[#FAF8F3] border border-[#DECBAE] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#4B3024]">
              Manikonda &amp; HITEC City
            </span>
            <span className="inline-flex items-center rounded-full bg-[#FAF8F3] border border-[#DECBAE] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#4B3024]">
              Open every day
            </span>
          </div>
        </div>
      </section>

      {/* Section 3: Doctor Navigation Bar */}
      <section className="w-full bg-[#FAF8F3] border-b border-[#E7DAC9] py-5">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <DoctorNavPills items={navItems} />
        </div>
      </section>

      {/* Section 4: Four Large Alternating Doctor Profile Sections */}
      <section className="w-full bg-[#FAF8F3]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          {doctorsOrderedForDirectory.map((doctor, index) => {
            const sequenceNumber = String(index + 1).padStart(2, "0")
            const imageOnRight = index % 2 === 1

            return (
              <article
                key={doctor.slug}
                id={doctor.slug}
                className={`scroll-mt-36 py-14 sm:py-18 md:py-20 ${
                  index < doctorsOrderedForDirectory.length - 1
                    ? "border-b border-[#E5D9C8]"
                    : ""
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-14 items-center">
                  {/* Portrait Column */}
                  <div
                    className={`md:col-span-5 flex justify-center ${
                      imageOnRight ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div
                      className="relative w-full max-w-[340px] aspect-[3/4] overflow-hidden bg-[#F4ECE0] ring-1 ring-[#E5D7C4] shadow-sm"
                      style={{
                        borderRadius: "50% 50% 14px 14px / 37.5% 37.5% 14px 14px",
                      }}
                    >
                      <Image
                        src={doctor.image}
                        alt={`${doctor.name} - ${doctor.specialization} at Tru Glow Clinic`}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 768px) 90vw, 340px"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-start">
                        <span className="inline-block bg-white/95 backdrop-blur-xs text-[#4B3024] text-[11px] font-medium px-3 py-1.5 rounded-full shadow-xs border border-[#E7DAC9]">
                          {doctor.specialization}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Information Column */}
                  <div
                    className={`md:col-span-7 space-y-5 ${
                      imageOnRight ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6A56]">
                        {sequenceNumber} · {doctor.categoryLabel}
                      </p>
                      <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-[36px] font-medium leading-tight text-[#4B3024]">
                        {doctor.name}
                      </h2>
                      <p className="text-sm sm:text-[15px] font-medium text-[#7A5949]">
                        {doctor.specialization}
                      </p>
                      <p className="text-xs sm:text-sm text-[#6C5447]">
                        {doctor.qualifications}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-[1.72] text-[#554238]">
                      {doctor.description}
                    </p>

                    {/* Specialization Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {doctor.expertise.map((item) => (
                        <span
                          key={item}
                          className="inline-block rounded-full bg-[#F3E9DB] border border-[#E4D3BC] px-3 py-1 text-xs font-medium text-[#4B3024]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Three-Column Metadata Row */}
                    <div className="border-y border-[#E5D9C8] py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                          EXPERIENCE
                        </p>
                        <p className="text-xs sm:text-[13px] font-medium text-[#4B3024] leading-snug">
                          {doctor.experience}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                          LANGUAGES
                        </p>
                        <p
                          className={`text-xs sm:text-[13px] leading-snug ${
                            doctor.languages
                              ? "font-medium text-[#4B3024]"
                              : "text-[#8C7768]"
                          }`}
                        >
                          {doctor.languages ?? "Awaiting confirmation"}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                          CONSULTS AT
                        </p>
                        <p
                          className={`text-xs sm:text-[13px] leading-snug ${
                            doctor.consultsAt
                              ? "font-medium text-[#4B3024]"
                              : "text-[#8C7768]"
                          }`}
                        >
                          {doctor.consultsAt ?? "Awaiting confirmation"}
                        </p>
                      </div>
                    </div>

                    {/* Appointment & Profile Links */}
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/appointment?doctor=${doctor.slug}&category=${doctor.defaultAppointmentCategory}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4B3024] hover:bg-[#3A241B] text-[#FAF8F3] px-7 py-3 text-sm font-medium transition-colors shadow-xs"
                      >
                        <Calendar className="h-4 w-4" />
                        Book with {doctor.shortCtaName}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/doctors/${doctor.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#BFA891] hover:border-[#4B3024] bg-white/80 text-[#4B3024] px-5 py-3 text-sm font-medium transition-colors"
                      >
                        Full Profile &amp; Articles
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Section 5: Which doctor should I see? */}
      <section
        id="which-doctor"
        className="scroll-mt-36 w-full bg-[#FAF8F3] border-t border-[#E5D9C8] py-16 sm:py-20"
      >
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Side */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6A56]">
                CONSULTATION GUIDE
              </p>
              <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl font-medium leading-tight text-[#4B3024]">
                Which doctor should I see?
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5E4539]">
                Not sure where to begin? Match your concern in the table to the
                right, or book a consultation and our clinic team will schedule
                you with the appropriate specialist.
              </p>
              <div className="pt-1">
                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4B3024] hover:bg-[#3A241B] text-[#FAF8F3] px-7 py-3 text-sm font-medium transition-colors"
                >
                  Book a consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Side: Two-Column Table */}
            <div className="lg:col-span-7 bg-white/80 rounded-2xl border border-[#E5D9C8] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5D9C8] bg-[#F5EDE2]">
                      <th className="py-3.5 px-4 sm:px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5949]">
                        YOUR CONCERN
                      </th>
                      <th className="py-3.5 px-4 sm:px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5949]">
                        SEE
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {concernRecommendations.map((row, idx) => (
                      <tr
                        key={row.concern}
                        className={`${
                          idx < concernRecommendations.length - 1
                            ? "border-b border-[#EDE3D5]"
                            : ""
                        } hover:bg-[#FAF8F3] transition-colors`}
                      >
                        <td className="py-3.5 px-4 sm:px-6 text-sm font-medium text-[#4B3024] align-top">
                          {row.concern}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-sm text-[#5E4539] align-top">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                            {row.doctorSlugs.map((slug, docIdx) => {
                              const doc = doctorsBySlug.get(slug)
                              if (!doc) return null
                              return (
                                <span key={slug} className="inline-flex items-center">
                                  <Link
                                    href={`/doctors/${doc.slug}`}
                                    className="font-medium text-[#4B3024] hover:underline underline-offset-4"
                                  >
                                    {doc.name}
                                  </Link>
                                  {docIdx < row.doctorSlugs.length - 1 && (
                                    <span className="text-[#9E8778] ml-1.5">·</span>
                                  )}
                                </span>
                              )
                            })}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: One team, one plan (Light Cream Section) */}
      <section className="w-full bg-[#F7F1E7] border-t border-[#E5D9C8] py-16 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6A56] mb-2">
              HOW WE WORK
            </p>
            <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl font-medium text-[#4B3024]">
              One team, one plan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {careSteps.map((step) => (
              <div
                key={step.number}
                className="bg-[#FAF8F3] border border-[#E5D9C8] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#8B6A56] mb-4">
                    {step.number}
                  </span>
                  <h3 className="[font-family:var(--font-playfair),Georgia,serif] text-xl font-medium text-[#4B3024] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#5E4539] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Built for safe, comfortable care (Beige Section) */}
      <section className="w-full bg-[#F1E3D0] border-t border-[#E2D0B9] py-16 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A5949]">
                OUR CLINIC
              </p>
              <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl font-medium leading-[1.15] text-[#4B3024]">
                <span className="block">Built for safe,</span>
                <span className="block">comfortable care</span>
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5E4539]">
                Our aim is to be a trusted name in dermatology, aesthetics and
                cosmetic surgery, known for reliable procedures, personalised
                care and clear communication. Treatment recommendations and
                results depend on an individual in-person diagnosis; no clinical
                outcomes are guaranteed.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {clinicStandards.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="bg-[#FAF8F3] border border-[#E0CEB7] rounded-2xl p-5 sm:p-6 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#F1E3D0] flex items-center justify-center text-[#4B3024]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-[#4B3024]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5E4539] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Final Consultation CTA (Dark Chocolate Brown) */}
      <section className="w-full bg-[#4B3024] text-[#FAF8F3] py-16 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl font-medium text-[#FAF8F3] mb-4">
            Book a consultation with our doctors
          </h2>
          <p className="text-sm sm:text-base text-[#EBDCCD] max-w-2xl mx-auto mb-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <MapPin className="h-4 w-4 inline flex-shrink-0" />
            <span>
              Alkapur Township, Manikonda &amp; SMR Vinay Technopolis, HITEC
              City, Hyderabad · Open every day
            </span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F3] hover:bg-[#F1E3D0] text-[#4B3024] px-8 py-3.5 text-sm font-semibold transition-colors"
            >
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Link>
            <a
              href="https://wa.me/917799427273"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F3]/40 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 px-8 py-3.5 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
