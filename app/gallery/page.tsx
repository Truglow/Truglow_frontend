import type { Metadata } from "next"
import GalleryHero from "@/components/gallery/gallery-hero"
import GalleryGrid from "@/components/gallery/gallery-grid"
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Patient Gallery & Results | Tru Glow Clinic Hyderabad",
  description: "View real results from our patients at Tru Glow Clinic. Browse our gallery of hair transplant, skin rejuvenation, and cosmetic surgery transformations.",
  keywords: "hair transplant results Hyderabad, before after hair transplant, skin treatment results, cosmetic surgery before after, patient testimonials Hyderabad, Tru Glow Clinic results, hair transplant gallery, skin rejuvenation gallery, PRP results, laser treatment results, plastic surgery before after Hyderabad",
  path: "/gallery",
  ogImage: "/gallery-hero-bg.webp",
})

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <GalleryHero />
      <GalleryGrid />
    </div>
  )
}
