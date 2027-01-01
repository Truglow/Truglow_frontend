import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Hair, Skin & Laser Treatment FAQs Hyderabad | Tru Glow",
  description: "Answers to common patient questions on dermatology consultations, GFC, PRP, hair transplants, chemical peels, and laser hair removal in Hyderabad.",
  keywords: "Tru Glow FAQ, dermatology questions Hyderabad, hair transplant FAQ, GFC vs PRP hair treatment, laser hair removal safety, Manikonda clinic, HITEC City clinic",
  path: "/faq",
  ogImage: "/procedure-hero-bg.webp",
  ogImageAlt: "Frequently asked questions about Tru Glow Clinic Hyderabad treatments",
})

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
