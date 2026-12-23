import type { Metadata } from "next"
import Hero from "@/components/home/hero"
import Services from "@/components/home/services"
import WhyChooseUs from "@/components/home/why-choose-us"
import Testimonials from "@/components/home/testimonials"
import ContactCta from "@/components/home/contact-cta"
import Statistics from "@/components/home/statistics"
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Tru Glow Hair & Skin Clinic | Best Dermatology, Hair Transplant & Aesthetic Treatments in Hyderabad",
  description: "Tru Glow Clinic offers expert hair transplant (FUE/DHI), advanced skin treatments, laser hair removal, plastic surgery, and IV drip therapy in Hyderabad. Book your consultation today!",
  path: "/",
  ogImage: "/hero-slide-1.webp",
})

export default function HomePage() {
  return (
    <main>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Statistics />
      <ContactCta />
    </main>
  )
}
