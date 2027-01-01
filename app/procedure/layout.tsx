import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
    title: "Skin, Hair, Laser & Plastic Surgery Procedures | Tru Glow",
    description: "Explore dermatology, FUE & DHI hair restoration, laser hair reduction, and cosmetic surgery procedures offered at Tru Glow Clinic in Hyderabad.",
    keywords: "dermatology clinic in Hyderabad, hair restoration in Hyderabad, aesthetic clinic in Hyderabad, plastic surgery clinic in Hyderabad, FUE DHI hair transplant, laser hair removal Hyderabad",
    path: "/procedure",
    ogImage: "/procedure-hero-bg.webp",
    ogImageAlt: "Skin, hair, laser, and plastic surgery procedures at Tru Glow Hyderabad",
})

export default function ProcedureLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
