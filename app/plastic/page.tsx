import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { serviceCategories } from "@/lib/services-data"
import Image from "next/image"
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
    title: "Expert Plastic & Cosmetic Surgery | Tru Glow Clinic Hyderabad",
    description: "Transform your appearance with expert plastic surgery at Tru Glow Clinic. Botox, fillers, rhinoplasty, and body contouring procedures in Hyderabad.",
    keywords: "plastic surgery Hyderabad, cosmetic surgery Hyderabad, botox Hyderabad, botox cost Hyderabad, dermal fillers Hyderabad, lip fillers Hyderabad, rhinoplasty Hyderabad, nose job Hyderabad, tummy tuck Hyderabad, liposuction Hyderabad, body contouring Hyderabad, facelift Hyderabad, eyelid surgery Hyderabad, chin correction surgery, breast surgery Hyderabad, anti-wrinkle treatment Hyderabad, best plastic surgeon Hyderabad, cosmetic surgeon Manikonda, cosmetic surgeon HITEC City",
    path: "/plastic",
    ogImage: "/plastic-hero.webp",
})

export default function PlasticPage() {
    const plasticServices = serviceCategories.plastic

    return (
        <div className="min-h-screen bg-gray-50">
            <JsonLd
                data={buildBreadcrumbSchema([
                    { name: "Home", path: "/" },
                    { name: "Plastic Surgery", path: "/plastic" },
                ])}
            />
            {/* Hero Section */}
            <div className="relative bg-amber-900 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/plastic-hero.webp"
                        alt="Plastic Surgery"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">🏥 Plastic Surgery</h1>
                        <p className="text-xl md:text-2xl mb-8">
                            Expert cosmetic and reconstructive surgery solutions
                        </p>
                        <p className="text-lg opacity-90">
                            Transform your appearance with precision surgical care and artistic vision
                        </p>
                    </div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {plasticServices.map((service, index) => (
                            <Card key={index} className="flex flex-col h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform">
                                <CardHeader>
                                    <div className="mb-4 relative w-16 h-16">
                                        <Image
                                            src={service.icon}
                                            alt={service.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <CardTitle className="text-2xl text-primary">{service.title}</CardTitle>
                                    <p className="text-gray-600 mt-2">{service.description}</p>
                                </CardHeader>
                                <CardContent className="flex flex-col flex-grow">
                                    <div className="space-y-4 flex-grow">
                                        {service.details.slice(0, 2).map((detail, idx) => (
                                            <p key={idx} className="text-sm text-gray-700">
                                                • {detail}
                                            </p>
                                        ))}
                                    </div>
                                    <div className="mt-8 flex flex-col space-y-3">
                                        <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary/5 transition-colors">
                                            <Link href="/procedure?tab=plastic">
                                                Learn More
                                            </Link>
                                        </Button>
                                        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all">
                                            <Link href={`/appointment?category=plastic&service=${encodeURIComponent(service.title)}`}>
                                                Schedule Now
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6 italic">Ready to Transform?</h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                        Book your consultation today and discover how we can help you achieve your aesthetic goals
                    </p>
                    <Link href="/appointment">
                        <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-10 py-7 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95">
                            Book Your Consultation
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
