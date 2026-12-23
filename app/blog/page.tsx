import { Playfair_Display } from "next/font/google"
import { buildBreadcrumbSchema } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { BlogJournalClient } from "@/components/blog/blog-journal-client"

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
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blog" },
        ])}
      />
      <div className="flex-1">
        <BlogJournalClient />
      </div>
    </div>
  )
}
