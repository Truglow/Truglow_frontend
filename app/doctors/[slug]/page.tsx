import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Playfair_Display } from "next/font/google"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react"
import { doctors } from "@/lib/doctors-data"
import { blogPosts } from "@/lib/blogs-data"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildPhysicianSchema,
  buildWebPageSchema,
  SITE_URL,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
})

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return doctors.map((doctor) => ({
    slug: doctor.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const doctor = doctors.find((d) => d.slug === slug)

  if (!doctor) {
    return {
      title: "Doctor Profile Not Found | Tru Glow Clinic",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return buildPageMetadata({
    title: `${doctor.name} (${doctor.qualifications}) | ${doctor.specialization} in Hyderabad | Tru Glow`,
    description: `${doctor.name}, ${doctor.specialization} at Tru Glow Hair & Skin Clinic in Manikonda & HITEC City, Hyderabad. Qualifications: ${doctor.qualifications}. View treatments, clinical articles, and book a consultation.`,
    keywords: `${doctor.name}, ${doctor.specialization} Hyderabad, ${doctor.categoryLabel} Hyderabad, Tru Glow doctors, Manikonda, HITEC City`,
    path: `/doctors/${doctor.slug}`,
    ogImage: doctor.image,
    ogImageAlt: `${doctor.name} — ${doctor.specialization} at Tru Glow Clinic Hyderabad`,
  })
}

export default async function DoctorProfilePage({ params }: PageProps) {
  const { slug } = await params
  const doctor = doctors.find((d) => d.slug === slug)

  if (!doctor) {
    notFound()
  }

  const authoredPosts = blogPosts.filter((post) => post.author === doctor.name)
  const otherDoctors = doctors.filter((d) => d.slug !== doctor.slug)
  const profilePath = `/doctors/${doctor.slug}`

  const physicianSchema = buildPhysicianSchema(doctor, {
    isStandaloneProfile: true,
  })
  const webPageSchema = buildWebPageSchema({
    path: profilePath,
    name: `${doctor.name} | ${doctor.specialization} | Tru Glow Hyderabad`,
    description: doctor.description,
    pageType: "ProfilePage",
    mainEntityId: `${SITE_URL}/doctors#${doctor.slug}`,
  })
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Our Doctors", path: "/doctors" },
      { name: doctor.name, path: profilePath },
    ],
    profilePath
  )

  return (
    <div
      className={`${playfair.variable} min-h-screen bg-[#FAF8F3] text-[#4B3024]`}
    >
      <JsonLd data={webPageSchema} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...physicianSchema,
        }}
      />
      <JsonLd data={breadcrumbSchema} />

      {/* Header Breadcrumb & Specialist Overview */}
      <section className="w-full bg-[#F1E3D0] border-b border-[#E2D0B9] py-12 sm:py-16">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs sm:text-sm text-[#6C5447]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/doctors" className="hover:underline underline-offset-4">
                  Our Doctors
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#4B3024]" aria-current="page">
                {doctor.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Arch Portrait */}
            <div className="md:col-span-5 flex justify-center">
              <div
                className="relative w-full max-w-[330px] aspect-[3/4] overflow-hidden bg-[#F4ECE0] ring-1 ring-[#DECBAE] shadow-sm"
                style={{
                  borderRadius: "50% 50% 14px 14px / 37.5% 37.5% 14px 14px",
                }}
              >
                <Image
                  src={doctor.image}
                  alt={`${doctor.name} — ${doctor.specialization} at Tru Glow Hair & Skin Clinic Hyderabad`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 330px"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-start">
                  <span className="inline-block bg-white/95 text-[#4B3024] text-[11px] font-medium px-3 py-1.5 rounded-full shadow-xs border border-[#E7DAC9]">
                    {doctor.specialization}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Details */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A5949]">
                  {doctor.categoryLabel} · TRU GLOW HYDERABAD
                </p>
                <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl md:text-[44px] font-medium leading-[1.15] text-[#4B3024]">
                  {doctor.name}
                </h1>
                <p className="text-base sm:text-lg font-medium text-[#7A5949]">
                  {doctor.specialization}
                </p>
                <p className="text-sm font-semibold text-[#4B3024]">
                  {doctor.qualifications}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#554238]">
                {doctor.description}
              </p>

              {/* Key Clinical Metadata Grid */}
              <div className="bg-[#FAF8F3] rounded-2xl border border-[#E2D0B9] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[13px]">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                    TRAINING &amp; EXPERIENCE
                  </p>
                  <p className="font-medium text-[#4B3024] leading-snug">
                    {doctor.experience}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                    LANGUAGES
                  </p>
                  <p className="text-[#4B3024] leading-snug">
                    {doctor.languages ?? "Confirmed upon appointment scheduling"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                    PRACTICE CLINICS
                  </p>
                  <p className="text-[#4B3024] leading-snug">
                    {doctor.consultsAt ??
                      "Tru Glow Hair & Skin Clinic — Manikonda & HITEC City, Hyderabad"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6A56] mb-1">
                    REGISTRATION VERIFICATION
                  </p>
                  <p className="text-[#6C5447] leading-snug">
                    {doctor.registrationNumber ??
                      "Medical council registration verified in clinic; public registry entry pending display confirmation"}
                  </p>
                </div>
              </div>

              {/* Direct Booking & Contact CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/appointment?doctor=${doctor.slug}&category=${doctor.defaultAppointmentCategory}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4B3024] hover:bg-[#3A241B] text-[#FAF8F3] px-7 py-3 text-sm font-medium transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  Book Consultation with {doctor.shortCtaName}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://wa.me/917799427273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#BFA891] bg-[#FAF8F3] hover:bg-white text-[#4B3024] px-6 py-3 text-sm font-medium transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        {/* Qualifications & Areas of Clinical Focus */}
        <section aria-labelledby="credentials-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5D9C8] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#4B3024]">
              <GraduationCap className="h-5 w-5 text-[#8B6A56]" />
              <h2
                id="credentials-heading"
                className="[font-family:var(--font-playfair),Georgia,serif] text-2xl font-medium"
              >
                Verified Qualifications
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#554238]">
              {(doctor.education && doctor.education.length > 0
                ? doctor.education
                : [doctor.qualifications]
              ).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#7A5949] mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#ECE1D3]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6A56] mb-2.5">
                Clinical Departments
              </p>
              <div className="flex flex-wrap gap-2">
                {doctor.departments.map((dept) => (
                  <Link
                    key={dept.href}
                    href={dept.href}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F3E9DB] hover:bg-[#EAE0D0] border border-[#E4D3BC] px-3.5 py-1.5 text-xs font-medium text-[#4B3024] transition-colors"
                  >
                    {dept.label}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5D9C8] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#4B3024]">
              <Stethoscope className="h-5 w-5 text-[#8B6A56]" />
              <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-2xl font-medium">
                Treatments &amp; Procedures Provided
              </h2>
            </div>
            <p className="text-sm text-[#5E4539]">
              Select a clinical treatment area to read complete procedure details or pre-fill your consultation request with {doctor.name}:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doctor.treatmentsProvided.map((treatment) => (
                <div
                  key={treatment.label}
                  className="rounded-xl bg-[#FAF8F3] border border-[#E5D9C8] p-3.5 flex flex-col justify-between gap-2"
                >
                  <Link
                    href={treatment.href}
                    className="font-semibold text-sm text-[#4B3024] hover:underline underline-offset-4"
                  >
                    {treatment.label}
                  </Link>
                  <div className="flex items-center justify-between text-xs">
                    <Link
                      href={treatment.href}
                      className="text-[#7A5949] hover:text-[#4B3024] underline underline-offset-2"
                    >
                      Treatment info
                    </Link>
                    <Link
                      href={`/appointment?doctor=${doctor.slug}&category=${treatment.category}&service=${encodeURIComponent(treatment.serviceTitle || treatment.label)}`}
                      className="font-semibold text-[#4B3024] hover:underline inline-flex items-center gap-1"
                    >
                      Book <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6A56] mb-2">
                Additional Areas of Clinical Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {doctor.expertise.map((item) => (
                  <span
                    key={item}
                    className="inline-block rounded-full bg-[#F7F1E7] border border-[#E4D3BC] px-3 py-1 text-xs text-[#4B3024]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Authored Articles & Clinical Guides */}
        <section aria-labelledby="authored-articles-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6A56] mb-1.5">
                PATIENT EDUCATION
              </p>
              <h2
                id="authored-articles-heading"
                className="[font-family:var(--font-playfair),Georgia,serif] text-2xl sm:text-3xl font-medium text-[#4B3024] flex items-center gap-2.5"
              >
                <BookOpen className="h-6 w-6 text-[#8B6A56]" />
                <span>Clinical Guides Authored by {doctor.name}</span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-[#4B3024] hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              Browse All Guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {authoredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {authoredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white rounded-2xl border border-[#E5D9C8] hover:border-[#BFA891] p-5 flex flex-col justify-between transition-colors shadow-xs group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#7A5949] bg-[#F3E9DB] px-2.5 py-1 rounded-full">
                        {post.categoryLabel}
                      </span>
                      <span className="text-xs text-[#8A7060] inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="[font-family:var(--font-playfair),Georgia,serif] text-lg font-medium text-[#4B3024] group-hover:underline underline-offset-4 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5E4539] line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#7A5949] pt-2 border-t border-[#EFE5D8]">
                    <span>Published: {post.date}</span>
                    <span className="font-semibold text-[#4B3024] inline-flex items-center gap-1">
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E5D9C8] p-6 text-sm text-[#5E4539]">
              Explore patient education guides on Tru Glow’s{" "}
              <Link href="/blog" className="text-[#4B3024] font-semibold underline">
                Journal
              </Link>{" "}
              or review treatment questions in our{" "}
              <Link href="/faq" className="text-[#4B3024] font-semibold underline">
                Patient FAQs
              </Link>
              .
            </div>
          )}
        </section>

        {/* Hyderabad Clinic Locations & Consultation Disclaimer */}
        <section
          aria-labelledby="clinical-trust-note"
          className="bg-[#F7F1E7] rounded-2xl border border-[#E2D0B9] p-6 sm:p-8 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2
                id="clinical-trust-note"
                className="text-base font-semibold text-[#4B3024] flex items-center gap-2"
              >
                <FileText className="h-4 w-4 text-[#7A5949]" />
                <span>Medical Evaluation &amp; Patient Care Disclosure</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5E4539] leading-relaxed">
                All medical, laser, hair restoration, and surgical plans at Tru
                Glow Hair &amp; Skin Clinic follow an in-person clinical evaluation
                by a qualified doctor. Individual healing, response timelines,
                and outcomes vary based on diagnosis, skin/hair type, and adherence
                to medical aftercare; no treatment outcomes are guaranteed.
              </p>
            </div>
            <address className="not-italic text-xs sm:text-sm text-[#5E4539] space-y-2 md:min-w-[290px]">
              <p className="font-semibold text-[#4B3024] flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#7A5949]" />
                Hyderabad Clinics
              </p>
              <p>Manikonda: Alkapur Township, Hyderabad, Telangana 500075</p>
              <p>
                HITEC City: 1st floor, SMR Vinay Technopolis, Kothaguda,
                Hyderabad, Telangana 500084
              </p>
              <Link
                href="/contact"
                className="inline-block text-[#4B3024] font-semibold underline underline-offset-4 pt-1"
              >
                View Directions &amp; Clinic Contact
              </Link>
            </address>
          </div>
        </section>

        {/* Other Tru Glow Specialists */}
        <section aria-labelledby="other-doctors-heading" className="pt-4 border-t border-[#E5D9C8]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h2
              id="other-doctors-heading"
              className="[font-family:var(--font-playfair),Georgia,serif] text-2xl font-medium text-[#4B3024]"
            >
              Meet Other Tru Glow Specialists
            </h2>
            <Link
              href="/doctors"
              className="text-sm font-medium text-[#4B3024] hover:underline inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to All Doctors &amp; Concern Guide
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherDoctors.map((other) => (
              <Link
                key={other.slug}
                href={`/doctors/${other.slug}`}
                className="bg-white rounded-2xl border border-[#E5D9C8] hover:border-[#BFA891] p-4 flex items-center gap-4 transition-colors"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border border-[#E5D9C8]">
                  <Image
                    src={other.image}
                    alt={`${other.name} — ${other.specialization}`}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-[#4B3024] truncate">
                    {other.name}
                  </h3>
                  <p className="text-xs text-[#7A5949] truncate">
                    {other.specialization}
                  </p>
                  <p className="text-[11px] text-[#6C5447] truncate">
                    {other.qualifications}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
