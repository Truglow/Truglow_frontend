"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  blogGuideFilters,
  blogGuides,
  type BlogGuideFilter,
} from "@/lib/blog-guides-data"
import { blogPosts } from "@/lib/blogs-data"

export function BlogJournalClient() {
  const [activeFilter, setActiveFilter] = useState<"all" | BlogGuideFilter>("all")
  const [openGuideId, setOpenGuideId] = useState<string | null>(null)

  const visibleGuides =
    activeFilter === "all"
      ? blogGuides
      : blogGuides.filter((guide) => guide.filters.includes(activeFilter))

  const handleFilterClick = (value: "all" | BlogGuideFilter) => {
    const nextFilter =
      value !== "all" && activeFilter === value ? "all" : value
    setActiveFilter(nextFilter)

    if (openGuideId) {
      const nextGuides =
        nextFilter === "all"
          ? blogGuides
          : blogGuides.filter((g) => g.filters.includes(nextFilter))
      if (!nextGuides.some((g) => g.id === openGuideId)) {
        setOpenGuideId(null)
      }
    }
  }

  const handleToggleGuide = (guideId: string) => {
    setOpenGuideId((prev) => (prev === guideId ? null : guideId))
  }

  const postsBySlug = new Map(blogPosts.map((post) => [post.slug, post]))

  const headingCountText =
    activeFilter === "all"
      ? `All ${visibleGuides.length} guides`
      : `${visibleGuides.length} ${visibleGuides.length === 1 ? "guide" : "guides"}`

  return (
    <div className="flex flex-col">
      {/* Warm Beige Hero Section */}
      <section className="w-full bg-[#F1E4D2] border-b border-[#E3D3BE] py-14 sm:py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#7D5E4C] mb-4">
            TRU GLOW JOURNAL
          </p>

          <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-[44px] md:text-[52px] font-medium leading-[1.12] tracking-tight text-[#503326] max-w-3xl mx-auto mb-5">
            Honest answers on hair, skin and laser care in Hyderabad
          </h1>

          <p className="text-[15px] sm:text-base text-[#5E473B] max-w-[600px] mx-auto leading-relaxed mb-8">
            The questions patients in Manikonda, HITEC City and Gachibowli ask
            us most, answered by the Tru Glow team of dermatologists and plastic
            surgeons. No hype, just what to look for and what to expect.
          </p>

          {/* Five Category Filter Pills (+ All reset) */}
          <div
            role="group"
            aria-label="Filter guides by treatment category"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {blogGuideFilters.map((filter) => {
              const isSelected = activeFilter === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => handleFilterClick(filter.value)}
                  aria-pressed={isSelected}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium border transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#503326] border-[#503326] text-white"
                      : "bg-transparent border-[#BFA891] text-[#503326] hover:border-[#503326] hover:bg-[#FAF5EE]/60"
                  )}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Single-Column Guides Accordion Section */}
      <section className="w-full bg-[#FBF9F5] py-12 sm:py-16 md:py-20">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6">
          {/* Heading Row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-6">
            <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-2xl sm:text-[26px] font-medium text-[#503326]">
              {headingCountText}
            </h2>
            <p className="text-xs sm:text-[13px] text-[#8A7060]">
              Tap a question to read the answer
            </p>
          </div>

          {/* Vertical Stack of Accordion Cards */}
          <div className="flex flex-col gap-3">
            {visibleGuides.map((guide) => {
              const isOpen = openGuideId === guide.id
              const panelId = `${guide.id}-panel`
              const buttonId = `${guide.id}-button`

              const relatedPosts = guide.relatedSlugs
                .map((slug) => postsBySlug.get(slug))
                .filter((post): post is NonNullable<typeof post> => Boolean(post))

              return (
                <article
                  key={guide.id}
                  className="bg-white border border-[#E5D8C7] rounded-[12px] transition-colors"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggleGuide(guide.id)}
                    className="w-full text-left px-5 py-5 sm:px-6 sm:py-5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#503326] focus-visible:ring-offset-2 rounded-[12px]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E6F5B] mb-1.5">
                        {guide.categoryEyebrow} · GUIDE {guide.guideNumber}
                      </p>
                      <h3 className="[font-family:var(--font-playfair),Georgia,serif] text-lg sm:text-[20px] font-medium leading-[1.35] text-[#503326] break-words">
                        {guide.question}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 mt-1 w-8 h-8 rounded-full flex items-center justify-center border transition-colors",
                        isOpen
                          ? "bg-[#503326] border-[#503326] text-white"
                          : "bg-[#F4EAE0] border-[#E4D5C3] text-[#503326]"
                      )}
                    >
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {/* Smooth Accordion Content */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-in-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7">
                        <div className="border-t border-[#ECE1D3] pt-5 space-y-5">
                          {/* Quick Answer Box */}
                          <div className="bg-[#F6EDE1] border border-[#E6D6C1] rounded-lg p-4 text-[14px] sm:text-[15px] leading-relaxed text-[#3F2B21]">
                            <span className="font-semibold text-[#503326]">
                              Quick answer:{" "}
                            </span>
                            {guide.quickAnswer}
                          </div>

                          {/* Body Paragraphs */}
                          <div className="space-y-3.5 text-[14px] sm:text-[15px] leading-[1.7] text-[#3F312A]">
                            {guide.bodyParagraphs.map((paragraph, pIdx) => (
                              <p key={pIdx}>{paragraph}</p>
                            ))}

                            {guide.subheadings?.map((section) => (
                              <div key={section.title} className="pt-2 space-y-2.5">
                                <h4 className="font-semibold text-[#503326] text-[15px]">
                                  {section.title}
                                </h4>
                                {section.paragraphs?.map((text, idx) => (
                                  <p key={idx}>{text}</p>
                                ))}
                                {section.bullets && section.bullets.length > 0 && (
                                  <ul className="list-disc pl-5 space-y-1.5 text-[#3F312A]">
                                    {section.bullets.map((bullet, bIdx) => (
                                      <li key={bIdx}>{bullet}</li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Verified Clinical Deep-Dive Links */}
                          {relatedPosts.length > 0 && (
                            <div className="pt-2 border-t border-[#EFE5D8] text-[13px] text-[#6E5649] space-y-1.5">
                              <p className="font-semibold text-[#503326]">
                                Related doctor-authored clinical guides:
                              </p>
                              <ul className="list-disc pl-5 space-y-1">
                                {relatedPosts.map((post) => (
                                  <li key={post.slug}>
                                    <Link
                                      href={`/blog/${post.slug}`}
                                      className="text-[#503326] underline underline-offset-4 hover:text-[#3A241B]"
                                    >
                                      {post.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Final Article CTA */}
                          <div className="pt-1">
                            <Link
                              href={guide.bookingHref}
                              className="inline-block text-[14px] sm:text-[15px] font-medium text-[#503326] underline underline-offset-4 hover:text-[#3A241B]"
                            >
                              {guide.bookingLabel}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dark Chocolate-Brown Bottom Consultation CTA Section */}
      <section className="w-full bg-[#503326] text-white py-14 sm:py-18">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl sm:text-4xl font-medium text-white mb-3.5">
            Still have a question? Ask our doctors.
          </h2>
          <p className="text-sm sm:text-base text-[#EAE0D3] mb-4">
            Book a consultation at Manikonda or HITEC City. Open every day, 10 AM
            to 8 PM.
          </p>
          <p className="text-xs text-[#DFCDBA] max-w-xl mx-auto mb-8">
            Medical disclaimer: Journal articles and clinic guides provide general patient information and do not replace an in-clinic diagnosis. Consult our specialists in person before starting any medical or surgical treatment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#FAF5EE] hover:bg-[#F1E4D2] text-[#503326] px-7 py-3 text-sm font-semibold transition-colors"
            >
              Book Consultation
            </Link>
            <a
              href="https://wa.me/917799127273"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/40 text-white hover:bg-white/10 px-7 py-3 text-sm font-medium transition-colors"
            >
              WhatsApp +91 77991 27273
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
