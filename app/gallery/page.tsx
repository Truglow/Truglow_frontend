import type { Metadata } from "next"
import Link from "next/link"
import GalleryHero from "@/components/gallery/gallery-hero"
import GalleryGrid from "@/components/gallery/gallery-grid"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Clinic Facilities & Patient Results Gallery | Tru Glow",
  description: "Explore Tru Glow Clinic's sterile treatment rooms, consultation spaces, and patient care gallery across Manikonda and HITEC City, Hyderabad.",
  keywords: "Tru Glow Clinic gallery, skin clinic in HITEC City, skin clinic in Manikonda, hair restoration results Hyderabad, cosmetic treatment gallery",
  path: "/gallery",
  ogImage: "/gallery-hero-bg.webp",
  ogImageAlt: "Tru Glow Clinic consultation rooms, facilities, and patient treatment gallery in Hyderabad",
})

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={buildWebPageSchema({
          path: "/gallery",
          name: "Clinic Facilities & Patient Results Gallery | Tru Glow",
          description:
            "Explore Tru Glow Clinic's sterile treatment rooms, consultation spaces, and patient care gallery across Manikonda and HITEC City, Hyderabad.",
          pageType: "CollectionPage",
        })}
      />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ],
          "/gallery"
        )}
      />
      <GalleryHero />
      <GalleryGrid />
      <section aria-labelledby="gallery-next-steps" className="py-12 bg-[#FAF8F3] border-t border-amber-100">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
          <h2 id="gallery-next-steps" className="text-2xl font-bold text-gray-900">
            Explore Specialists, Treatments &amp; Clinic Visits
          </h2>
          <p className="text-sm md:text-base text-gray-600">
            Learn about our dermatologists and surgeons, review treatment procedures, or plan an in-clinic visit in Manikonda or HITEC City.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-sm font-medium">
            <Link href="/doctors" className="rounded-full border border-amber-300 bg-white px-5 py-2 text-amber-900 hover:border-amber-600 transition-colors">
              Meet Our Doctors
            </Link>
            <Link href="/procedure" className="rounded-full border border-amber-300 bg-white px-5 py-2 text-amber-900 hover:border-amber-600 transition-colors">
              Browse Treatments
            </Link>
            <Link href="/contact" className="rounded-full border border-amber-300 bg-white px-5 py-2 text-amber-900 hover:border-amber-600 transition-colors">
              Locations &amp; Contact
            </Link>
            <Link href="/appointment" className="rounded-full bg-amber-900 text-white px-5 py-2 hover:bg-amber-800 transition-colors">
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
