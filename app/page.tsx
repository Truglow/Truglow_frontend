import type { Metadata } from "next"
import Link from "next/link"
import Hero from "@/components/home/hero"
import Services from "@/components/home/services"
import WhyChooseUs from "@/components/home/why-choose-us"
import Testimonials from "@/components/home/testimonials"
import ContactCta from "@/components/home/contact-cta"
import Statistics from "@/components/home/statistics"
import {
  buildBreadcrumbSchema,
  buildMedicalClinicsSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
  buildWebSiteSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Dermatology, Skin & Hair Clinic in Hyderabad | Tru Glow",
  description:
    "Visit Tru Glow Clinic in Manikonda & HITEC City, Hyderabad for dermatologist care, FUE & DHI hair transplant, laser hair removal, and plastic surgery.",
  keywords:
    "dermatology clinic in Hyderabad, skin clinic in Hyderabad, dermatologist in Hyderabad, hair transplant clinic in Hyderabad, aesthetic clinic in Hyderabad, skin clinic in HITEC City, dermatologist in Manikonda",
  path: "/",
  ogImage: "/hero-slide-1.webp",
  ogImageAlt: "Tru Glow Dermatology, Hair Transplant & Aesthetic Clinic in Hyderabad",
})

export default function HomePage() {
  const clinicSchemas = buildMedicalClinicsSchema()

  return (
    <div>
      <JsonLd data={buildWebSiteSchema()} />
      <JsonLd
        data={buildWebPageSchema({
          path: "/",
          name: "Dermatology, Skin & Hair Clinic in Hyderabad | Tru Glow",
          description:
            "Visit Tru Glow Clinic in Manikonda & HITEC City, Hyderabad for dermatologist care, FUE & DHI hair transplant, laser hair removal, and plastic surgery.",
          pageType: "WebPage",
        })}
      />
      <JsonLd data={buildOrganizationSchema()} />
      {clinicSchemas.map((clinic) => (
        <JsonLd key={clinic["@id"]} data={clinic} />
      ))}
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }], "/")} />
      <Hero />
      <Services />
      <section
        aria-labelledby="truglow-clinic-overview-heading"
        className="py-14 bg-[#F9F5F1] border-y border-amber-100"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-2">
              Hyderabad Dermatology, Hair Restoration &amp; Plastic Surgery
            </p>
            <h2
              id="truglow-clinic-overview-heading"
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
            >
              Specialist Care Across Manikonda &amp; HITEC City, Hyderabad
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              Tru Glow Hair &amp; Skin Clinic is a doctor-led dermatology, hair transplant, US-FDA approved laser,
              and cosmetic &amp; plastic surgery practice operating exclusively across two clinics in Hyderabad,
              Telangana (Manikonda and HITEC City).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <Link
              href="/skin"
              className="bg-white rounded-xl p-5 border border-amber-200/80 hover:border-amber-500 transition-colors shadow-sm"
            >
              <h3 className="font-semibold text-gray-900 mb-1.5">Clinical Skin &amp; Aesthetics</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Dermatologist treatments for acne scars, melasma, pigmentation, chemical peels, Hydrafacial, Botox,
                and HIFU skin tightening.
              </p>
            </Link>
            <Link
              href="/hair"
              className="bg-white rounded-xl p-5 border border-amber-200/80 hover:border-amber-500 transition-colors shadow-sm"
            >
              <h3 className="font-semibold text-gray-900 mb-1.5">Hair Restoration &amp; Transplants</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                FUE, Sapphire FUE, and DHI hair transplantation, PRP therapy, Growth Factor Concentrate (GFC),
                and scalp loss evaluations.
              </p>
            </Link>
            <Link
              href="/laser"
              className="bg-white rounded-xl p-5 border border-amber-200/80 hover:border-amber-500 transition-colors shadow-sm"
            >
              <h3 className="font-semibold text-gray-900 mb-1.5">US-FDA Laser Treatments</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Doctor-supervised laser hair reduction for Indian skin tones, laser skin rejuvenation, tattoo
                removal, and carbon laser peels.
              </p>
            </Link>
            <Link
              href="/plastic"
              className="bg-white rounded-xl p-5 border border-amber-200/80 hover:border-amber-500 transition-colors shadow-sm"
            >
              <h3 className="font-semibold text-gray-900 mb-1.5">Plastic &amp; Facial Surgery</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Rhinoplasty, gynecomastia correction, liposuction, blepharoplasty, dermal fillers, and maxillofacial
                reconstructive procedures.
              </p>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white rounded-2xl p-6 md:p-8 border border-amber-200/80 shadow-sm">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Answers About Tru Glow Hyderabad</h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-gray-900">Where is Tru Glow located?</dt>
                  <dd className="text-gray-700 mt-1">
                    Tru Glow operates two clinics in Hyderabad, Telangana: in Alkapur Township, Manikonda and SMR Vinay
                    Technopolis, Kothaguda, HITEC City. View both locations on our{" "}
                    <Link href="/contact" className="text-amber-800 underline underline-offset-2 font-medium">
                      Contact &amp; Directions page
                    </Link>
                    .
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">Who leads consultations and procedures?</dt>
                  <dd className="text-gray-700 mt-1">
                    Our medical team includes{" "}
                    <Link href="/doctors/dr-vijay-bhattipolu" className="text-amber-800 underline underline-offset-2 font-medium">
                      Dr. Vijay Bhattipolu
                    </Link>{" "}
                    (Plastic &amp; Cosmetic Surgeon),{" "}
                    <Link href="/doctors/dr-pranay-reddy" className="text-amber-800 underline underline-offset-2 font-medium">
                      Dr. Pranay Reddy
                    </Link>{" "}
                    (Dermatologist &amp; Hair Transplant Surgeon),{" "}
                    <Link href="/doctors/dr-vyshali-reddy" className="text-amber-800 underline underline-offset-2 font-medium">
                      Dr. Vyshali Reddy
                    </Link>{" "}
                    (Consultant Dermatologist), and{" "}
                    <Link href="/doctors/dr-anusha-vadlapatla" className="text-amber-800 underline underline-offset-2 font-medium">
                      Dr. Anusha Vadlapatla
                    </Link>{" "}
                    (Maxillofacial Surgeon).{" "}
                    <Link href="/doctors" className="text-amber-800 underline underline-offset-2 font-medium">
                      Meet All Doctors
                    </Link>
                    .
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">How can patients book a consultation?</dt>
                  <dd className="text-gray-700 mt-1">
                    Book directly via our{" "}
                    <Link href="/appointment" className="text-amber-800 underline underline-offset-2 font-medium">
                      online appointment scheduler
                    </Link>
                    , browse{" "}
                    <Link href="/faq" className="text-amber-800 underline underline-offset-2 font-medium">
                      patient FAQs
                    </Link>
                    , or call +91 77994 27273 / +91 77991 27273.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4 border-t lg:border-t-0 lg:border-l border-amber-100 pt-5 lg:pt-0 lg:pl-6">
              <h3 className="text-lg font-semibold text-gray-900">Verified Hyderabad Clinic Addresses</h3>
              <address className="not-italic text-sm text-gray-700 space-y-3">
                <div>
                  <strong className="text-gray-900 block">Tru Glow Hair &amp; Skin Clinic — Manikonda</strong>
                  <span>Tru Glow, Alkapur Township, Manikonda, Hyderabad, Telangana 500075</span>
                </div>
                <div>
                  <strong className="text-gray-900 block">Tru Glow Hair &amp; Skin Clinic — HITEC City</strong>
                  <span>
                    Tru Glow, 1st floor, SMR Vinay Technopolis, beside Google Office, Kothaguda, HITEC City, Hyderabad,
                    Telangana 500084
                  </span>
                </div>
                <div>
                  <strong className="text-gray-900 block">Appointments &amp; Enquiries</strong>
                  <span>
                    Phone:{" "}
                    <a href="tel:+917799427273" className="text-amber-800 underline underline-offset-2">
                      +91 77994 27273
                    </a>{" "}
                    /{" "}
                    <a href="tel:+917799127273" className="text-amber-800 underline underline-offset-2">
                      +91 77991 27273
                    </a>{" "}
                    · Email:{" "}
                    <a href="mailto:truglowcs@gmail.com" className="text-amber-800 underline underline-offset-2">
                      truglowcs@gmail.com
                    </a>
                  </span>
                </div>
              </address>
              <div className="pt-1 flex flex-wrap gap-3 text-sm">
                <Link
                  href="/appointment"
                  className="inline-flex items-center px-4 py-2 rounded-full bg-amber-900 text-white font-medium hover:bg-amber-800 transition-colors"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-amber-300 text-amber-950 font-medium hover:bg-amber-50 transition-colors"
                >
                  Read Patient Guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WhyChooseUs />
      <Testimonials />
      <Statistics />
      <ContactCta />
    </div>
  )
}
