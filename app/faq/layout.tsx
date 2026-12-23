import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions | Tru Glow Clinic Hyderabad",
  description: "Find answers to frequently asked questions about dermatology consultations, timing, hair transplants, laser treatments, and safety at Tru Glow Clinic.",
  keywords: "Tru Glow FAQ, dermatology questions, hair transplant cost Hyderabad, laser hair removal safety, booking clinic Hyderabad, Manikonda skin clinic, HITEC City dermatologist",
  path: "/faq",
  ogImage: "/procedure-hero-bg.webp",
})

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
