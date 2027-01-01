import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { BlogJournalClient } from "@/components/blog/blog-journal-client"

export const metadata: Metadata = buildPageMetadata({
  title: "Hair, Skin & Laser Guides Hyderabad | Tru Glow Journal",
  description:
    "Patient guides and medical articles on hair transplant, acne scars, melasma, laser hair removal, and aesthetic care from Tru Glow Clinic Hyderabad.",
  keywords:
    "hair transplant guide Hyderabad, hair loss causes, acne scar treatment Hyderabad, melasma treatment Hyderabad, laser hair removal Indian skin, Tru Glow Journal",
  path: "/blog",
  ogImage: "/hair-hero.webp",
  ogImageAlt: "Tru Glow Journal clinical guides for hair, skin, and laser care in Hyderabad",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
})

export default function BlogLandingPage() {
  return (
    <div
      className={`${playfair.variable} flex flex-col min-h-screen bg-[#FBF9F5] text-[#503326]`}
    >
      <JsonLd
        data={buildWebPageSchema({
          path: "/blog",
          name: "Hair, Skin & Laser Guides Hyderabad | Tru Glow Journal",
          description:
            "Patient guides and medical articles on hair transplant, acne scars, melasma, laser hair removal, and aesthetic care from Tru Glow Clinic Hyderabad.",
          pageType: "Blog",
        })}
      />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blog" },
          ],
          "/blog"
        )}
      />
      <div className="flex-1">
        <BlogJournalClient />
      </div>
    </div>
  )
}
