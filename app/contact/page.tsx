import type { Metadata } from "next"
import ContactHero from "@/components/contact/contact-hero"
import ContactForm from "@/components/contact/contact-form"
import ContactInfo from "@/components/contact/contact-info"
import ContactMap from "@/components/contact/contact-map"
import {
  buildBreadcrumbSchema,
  buildMedicalClinicsSchema,
  buildOrganizationSchema,
  buildPageMetadata,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Tru Glow Clinic | Manikonda & HITEC City, Hyderabad",
  description:
    "Contact Tru Glow Clinic in Manikonda and HITEC City, Hyderabad for hair transplant, dermatology, laser, and cosmetic surgery consultations. Call +91 7799427273.",
  keywords: "contact Tru Glow Clinic, Tru Glow Clinic Manikonda, Tru Glow Clinic HITEC City, dermatologist near me Hyderabad, Alkapur Township clinic, SMR Vinay Technopolis clinic",
  path: "/contact",
  ogImage: "/contact-hero-bg.webp",
})

export default function ContactPage() {
  const clinicSchemas = buildMedicalClinicsSchema()

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={buildOrganizationSchema()} />
      {clinicSchemas.map((clinic) => (
        <JsonLd key={clinic["@id"]} data={clinic} />
      ))}
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <ContactHero />
      <div className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
        <ContactForm />
        <div>
          <ContactInfo />
          <ContactMap />
        </div>
      </div>
    </div>
  )
}
