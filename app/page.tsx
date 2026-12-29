import type { Metadata } from "next"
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
  buildWebSiteSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Tru Glow Clinic Hyderabad | Dermatology & Hair Transplant",
  description:
    "Tru Glow Hair & Skin Clinic in Manikonda & HITEC City, Hyderabad. Dermatology, FUE/DHI hair transplant, laser care, and cosmetic surgery consultations.",
  path: "/",
  ogImage: "/hero-slide-1.webp",
})

export default function HomePage() {
  const clinicSchemas = buildMedicalClinicsSchema()

  return (
    <div>
      <JsonLd data={buildWebSiteSchema()} />
      <JsonLd data={buildOrganizationSchema()} />
      {clinicSchemas.map((clinic) => (
        <JsonLd key={clinic["@id"]} data={clinic} />
      ))}
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Statistics />
      <ContactCta />
    </div>
  )
}
