import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, Clock, ChevronLeft, Phone, CheckCircle, ArrowRight } from "lucide-react"
import { blogPosts } from "@/lib/blogs-data"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static paths for Next.js builds
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return {
      title: "Article Not Found | Tru Glow Clinic",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return buildPageMetadata({
    title: post.seoTitle || `${post.title} | Tru Glow Hyderabad`,
    description: post.seoDescription || post.excerpt,
    keywords: `${post.categoryLabel}, Tru Glow Hyderabad, dermatologist in Hyderabad, hair clinic in Hyderabad, ${post.author}`,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    ogImageAlt: `${post.title} — Tru Glow Clinic Hyderabad`,
    ogType: "article",
    publishedTime: post.isoDate || "2024-06-15",
    modifiedTime: post.lastReviewedIso || post.isoDate || "2024-06-15",
    authors: [post.author],
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3)

  const categoryHrefMap: Record<string, string> = {
    skin: "/skin",
    hair: "/hair",
    laser: "/laser",
    plastic: "/plastic",
    drips: "/skin",
  }
  const authorSlugMap: Record<string, string> = {
    "Dr. Vijay Bhattipolu": "dr-vijay-bhattipolu",
    "Dr. Pranay Reddy": "dr-pranay-reddy",
    "Dr. Vyshali Reddy": "dr-vyshali-reddy",
    "Dr. Anusha Vadlapatla": "dr-anusha-vadlapatla",
  }
  const categoryHref = categoryHrefMap[post.category] || "/procedure"
  const authorSlug = authorSlugMap[post.author]
  const authorHref = authorSlug ? `/doctors/${authorSlug}` : "/doctors"
  const reviewerSlug =
    post.reviewedBySlug ||
    (post.reviewedBy ? authorSlugMap[post.reviewedBy] : undefined)
  const reviewerHref = reviewerSlug ? `/doctors/${reviewerSlug}` : "/doctors"

  const blogPostingSchema = buildBlogPostingSchema(post)
  const webPageSchema = buildWebPageSchema({
    path: `/blog/${post.slug}`,
    name: `${post.title} | Tru Glow Hyderabad`,
    description: post.excerpt,
    pageType: "MedicalWebPage",
    ...(post.lastReviewedIso ? { lastReviewedIso: post.lastReviewedIso } : {}),
    ...(post.reviewedBy && reviewerSlug
      ? { reviewedById: `https://truglow.co.in/doctors#${reviewerSlug}` }
      : {}),
  })
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Blogs", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
    `/blog/${post.slug}`
  )

  return (
    <article className="min-h-screen bg-gray-50/50 pb-20">
      <JsonLd data={webPageSchema} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      {/* Blog Article Hero */}
      <div className="relative bg-amber-900 text-white overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/90 via-amber-900/85 to-amber-950/90"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-200 hover:text-white transition-colors mb-6 group"
            >
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Articles
            </Link>

            {/* Category label */}
            <Link
              href={categoryHref}
              className="inline-block bg-amber-500/90 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4 transition-colors"
            >
              {post.categoryLabel}
            </Link>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-md">
              {post.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-amber-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-amber-800 border-2 border-amber-600 flex items-center justify-center font-bold text-sm">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <Link href={authorHref} className="font-semibold text-white block hover:underline underline-offset-4">
                    {post.author}
                  </Link>
                  <span className="text-xs text-amber-200">{post.authorRole}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-amber-200 border-l border-amber-800 pl-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Published:{" "}
                  <time dateTime={post.isoDate || "2024-06-15"}>{post.date}</time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {post.lastReviewed && post.reviewedBy ? (
                    <>
                      Last reviewed:{" "}
                      <time dateTime={post.lastReviewedIso || post.isoDate}>
                        {post.lastReviewed}
                      </time>{" "}
                      by {post.reviewedBy}
                    </>
                  ) : (
                    "Clinical review: Pending independent sign-off"
                  )}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content Layout */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Main Body Column */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
            {/* Render block items dynamically */}
            <div className="prose prose-amber max-w-none space-y-6 text-gray-700 leading-relaxed prose-a:text-amber-800 prose-a:underline prose-a:underline-offset-2 prose-a:font-medium hover:prose-a:text-amber-900">
              {post.content.map((block, idx) => {
                switch (block.type) {
                  case "paragraph":
                    return <p key={idx} className="text-base md:text-lg" dangerouslySetInnerHTML={{ __html: block.text }} />

                  case "heading":
                    return (
                      <h2 key={idx} className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4 border-b border-gray-100 pb-3" dangerouslySetInnerHTML={{ __html: block.text }} />
                    )

                  case "list":
                    return (
                      <ul key={idx} className="space-y-3 pl-2 my-6">
                        {block.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex gap-3 items-start">
                            <CheckCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm md:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    )

                  case "quote":
                    return (
                      <div key={idx} className="relative my-8 p-6 bg-amber-50/50 rounded-r-xl border-l-4 border-amber-600 italic">
                        <p className="text-gray-800 text-base md:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: `"${block.text}"` }} />
                      </div>
                    )

                  default:
                    return null
                }
              })}
            </div>

            <aside
              aria-labelledby="medical-disclaimer-heading"
              className="mt-10 pt-5 border-t border-gray-200 bg-gray-50 rounded-xl p-5"
            >
              <h2 id="medical-disclaimer-heading" className="text-sm font-bold text-gray-900 mb-1.5">
                Medical &amp; Editorial Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                This article provides general patient education from Tru Glow Hair &amp; Skin Clinic and is not a medical diagnosis, prescription, or substitute for an in-person clinical consultation. Individual candidacy, timelines, and treatment outcomes vary. Consult a qualified specialist at our Manikonda or HITEC City clinic before starting any medical, laser, or surgical procedure.
              </p>
            </aside>

            {post.references && post.references.length > 0 && (
              <section
                aria-labelledby="medical-references-heading"
                className="mt-10 pt-6 border-t border-gray-200 bg-amber-50/40 rounded-xl p-5"
              >
                <h2 id="medical-references-heading" className="text-lg font-bold text-gray-900 mb-2">
                  Clinical &amp; Patient Education References
                </h2>
                <p className="text-xs text-gray-600 mb-3">
                  For independent background reading on the dermatology and surgical topics discussed above, consult these medical association resources:
                </p>
                <ul className="space-y-2 text-sm">
                  {post.references.map((refItem) => (
                    <li key={refItem.url} className="text-gray-700">
                      <span className="font-semibold text-gray-900">{refItem.publisher}:</span>{" "}
                      <a
                        href={refItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-800 hover:text-amber-900 underline underline-offset-2"
                      >
                        {refItem.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav
              aria-label="Related clinic pages"
              className="mt-8 p-5 rounded-xl bg-gray-50 border border-gray-200 flex flex-wrap items-center gap-3 text-sm"
            >
              <span className="font-semibold text-gray-900">Explore Tru Glow Hyderabad:</span>
              <Link href={categoryHref} className="text-amber-800 hover:underline font-medium">
                {post.categoryLabel} Treatments
              </Link>
              <span aria-hidden="true" className="text-gray-400">·</span>
              <Link href="/doctors" className="text-amber-800 hover:underline font-medium">
                Our Specialists
              </Link>
              <span aria-hidden="true" className="text-gray-400">·</span>
              <Link href="/faq" className="text-amber-800 hover:underline font-medium">
                Treatment FAQs
              </Link>
              <span aria-hidden="true" className="text-gray-400">·</span>
              <Link href="/contact" className="text-amber-800 hover:underline font-medium">
                Manikonda &amp; HITEC City Clinics
              </Link>
            </nav>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Action Booking Card */}
            <div className="bg-gradient-to-br from-amber-900 to-amber-950 text-white rounded-2xl p-6 shadow-lg border border-amber-800/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-800/20 rounded-full -mr-16 -mt-16 pointer-events-none"></div>

              <h2 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                <span aria-hidden="true">📅</span> Book a Consultation
              </h2>
              <p className="text-sm text-amber-200 mb-6 leading-relaxed">
                Ready to take the next step? Connect with our expert medical team for a personalized treatment plan in skin, hair, or laser care.
              </p>

              <div className="space-y-3">
                <Button
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-5 text-sm rounded-lg"
                  asChild
                >
                  <Link
                    href={
                      authorSlug
                        ? `/appointment?doctor=${authorSlug}`
                        : "/appointment"
                    }
                  >
                    {authorSlug
                      ? `Book with ${post.author}`
                      : "Book Appointment Online"}
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  className="w-full border-amber-700 hover:bg-amber-900/40 text-amber-200 hover:text-white font-semibold py-5 text-sm rounded-lg"
                  asChild
                >
                  <a href="tel:+917799427273" className="flex items-center justify-center gap-1">
                    <Phone className="h-4 w-4" /> Call: +91 7799427273
                  </a>
                </Button>
              </div>
            </div>

            {/* Author Card Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-base font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                {post.reviewedBy ? "Clinical & Medical Reviewer" : "Author & Editorial Status"}
              </h2>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 border border-amber-200 flex-shrink-0 text-lg font-bold">
                  {(post.reviewedBy ?? post.author).charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    <Link
                      href={post.reviewedBy ? reviewerHref : authorHref}
                      className="hover:text-amber-700 hover:underline underline-offset-2"
                    >
                      {post.reviewedBy ?? post.author}
                    </Link>
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{post.reviewedRole ?? post.authorRole}</p>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    {post.reviewedBy
                      ? `Written by ${post.author} and clinically reviewed by ${post.reviewedBy}${post.lastReviewed ? ` (${post.lastReviewed})` : ""} for procedural accuracy and patient safety guidance.`
                      : `Attributed author: ${post.author}. Published ${post.date}. Independent specialist peer-review log is pending confirmation; for personalized medical advice, please book an in-clinic evaluation.`}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={authorHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline"
                    >
                      View Specialist Profile <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-amber-800 hover:underline"
                    >
                      All Doctors
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles Navigation */}
        {relatedPosts.length > 0 && (
          <div className="max-w-6xl mx-auto mt-14 pt-10 border-t border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Related Articles</h2>
              <Link
                href="/blog"
                className="text-sm font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
              >
                All Articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-amber-200 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded mb-3">
                      {related.categoryLabel}
                    </span>
                    <h3 className="font-bold text-gray-900 group-hover:text-amber-700 transition-colors line-clamp-2 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-4">
                      {related.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-amber-600 inline-flex items-center gap-1">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
