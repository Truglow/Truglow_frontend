import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
    title: "Book Dermatology & Hair Consultation Hyderabad | Tru Glow",
    description: "Schedule your dermatology, hair restoration, laser, or cosmetic surgery consultation online at Tru Glow Manikonda or HITEC City, Hyderabad.",
    keywords: "book dermatologist appointment Hyderabad, hair transplant consultation Hyderabad, skin clinic appointment Manikonda, HITEC City dermatologist booking",
    path: "/appointment",
    ogImage: "/hero-slide-1.webp",
    ogImageAlt: "Book an appointment at Tru Glow Clinic in Manikonda or HITEC City, Hyderabad",
})

export default function AppointmentLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
