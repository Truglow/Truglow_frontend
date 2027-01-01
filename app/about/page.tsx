import type { Metadata } from "next"
import AboutHero from "@/components/about/about-hero"
import OurMission from "@/components/about/our-mission"
import OurPatientCare from "@/components/about/our-patient-care"
import OurFacility from "@/components/about/our-facility"
import AreasOfCare from "@/components/about/areas-of-care"
import ClinicLocations from "@/components/about/clinic-locations"
import AboutCta from "@/components/about/about-cta"
import {
  buildBreadcrumbSchema,
  buildMedicalClinicsSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "About Tru Glow Clinic Hyderabad | Dermatology & Aesthetics",
  description:
    "About Tru Glow Clinic in Manikonda & HITEC City, Hyderabad — a skin, hair restoration, laser, and aesthetic and cosmetic surgery clinic focused on personalized care.",
  keywords:
    "Tru Glow Clinic Hyderabad, dermatology clinic in Hyderabad, skin and hair clinic in Hyderabad, hair restoration treatments in Hyderabad, aesthetic and cosmetic surgery clinic in Hyderabad",
  path: "/about",
  ogImage: "/about-hero-improved.webp",
  ogImageAlt:
    "About Tru Glow Dermatology, Hair Restoration and Cosmetic Surgery Clinic in Hyderabad",
})

export default function AboutPage() {
  const clinicSchemas = buildMedicalClinicsSchema()

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={buildWebPageSchema({
          path: "/about",
          name: "About Tru Glow Clinic Hyderabad | Dermatology & Aesthetics",
          description:
            "About Tru Glow Clinic in Manikonda & HITEC City, Hyderabad — a skin, hair restoration, laser, and aesthetic and cosmetic surgery clinic focused on personalized care.",
          pageType: "AboutPage",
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
            { name: "About", path: "/about" },
          ],
          "/about"
        )}
      />
      <AboutHero />
      <OurMission />
      <OurPatientCare />
      <OurFacility />
      <AreasOfCare />
      <ClinicLocations />
      <AboutCta />
    </div>
  )
}
