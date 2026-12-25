import type { Metadata } from "next"
import AboutHero from "@/components/about/about-hero"
import OurMission from "@/components/about/our-mission"
import OurDoctors from "@/components/about/our-doctors"
import OurFacility from "@/components/about/our-facility"
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "About Tru Glow Clinic | Dermatology & Surgery in Hyderabad",
  description:
    "Learn about Tru Glow Clinic in Manikonda and HITEC City, our dermatologists, plastic and maxillofacial surgeons, and modern clinical facilities in Hyderabad.",
  keywords: "about Tru Glow Clinic, best dermatologist Hyderabad, Dr Pranay Reddy, Dr Vijay Bhattipolu, Dr Vyshali Reddy, Dr Anusha Vadlapatla, dermatology clinic Hyderabad",
  path: "/about",
  ogImage: "/about-hero-improved.webp",
})

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutHero />
      <OurMission />
      <OurDoctors />
      <OurFacility />
    </div>
  )
}
