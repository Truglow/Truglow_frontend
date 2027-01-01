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
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Dermatologists in Manikonda & HITEC City | Tru Glow",
  description:
    "Visit Tru Glow Skin & Hair Clinic in Alkapur Township, Manikonda or SMR Vinay Technopolis near Kothaguda, HITEC City, Hyderabad. Call +91 7799427273.",
  keywords:
    "dermatologist in Manikonda, skin clinic in Manikonda, skin clinic in HITEC City, dermatologist near Kothaguda, contact Tru Glow Clinic Hyderabad",
  path: "/contact",
  ogImage: "/contact-hero-bg.webp",
  ogImageAlt: "Tru Glow Clinic contact details for Manikonda and HITEC City, Hyderabad",
})

export default function ContactPage() {
  const clinicSchemas = buildMedicalClinicsSchema()

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={buildWebPageSchema({
          path: "/contact",
          name: "Contact Dermatologists in Manikonda & HITEC City | Tru Glow",
          description:
            "Visit Tru Glow Skin & Hair Clinic in Alkapur Township, Manikonda or SMR Vinay Technopolis near Kothaguda, HITEC City, Hyderabad. Call +91 7799427273.",
          pageType: "ContactPage",
        })}
      />
      <JsonLd data={buildOrganizationSchema()} />
      {clinicSchemas.map((clinic) => (
        <JsonLd key={clinic["@id"]} data={clinic} />
      ))}
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ],
          "/contact"
        )}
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
