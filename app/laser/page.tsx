import type { Metadata } from "next"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { serviceCategories } from "@/lib/services-data"
import Image from "next/image"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildServicesListSchema,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { DepartmentSpecialists } from "@/components/doctors/department-specialists"

export const metadata: Metadata = buildPageMetadata({
    title: "Laser Hair Removal & Laser Care in Hyderabad | Tru Glow",
    description: "Full body and targeted laser hair removal for face, underarms, and bikini plus laser scar care at Tru Glow in Manikonda & HITEC City, Hyderabad.",
    keywords: "laser hair removal Hyderabad, full body laser hair removal Hyderabad, laser clinic Manikonda, laser clinic HITEC City, diode laser hair reduction, laser scar treatment Hyderabad",
    path: "/laser",
    ogImage: "/laser-hero.webp",
    ogImageAlt: "Laser hair removal and scar care treatments at Tru Glow Hyderabad",
})

export default function LaserPage() {
    const laserServices = serviceCategories.laser

    return (
        <div className="min-h-screen bg-gray-50">
            <JsonLd
                data={buildWebPageSchema({
                    path: "/laser",
                    name: "Laser Hair Removal & Laser Care in Hyderabad | Tru Glow",
                    description:
                        "Full body and targeted laser hair removal for face, underarms, and bikini plus laser scar care at Tru Glow in Manikonda & HITEC City, Hyderabad.",
                    pageType: "MedicalWebPage",
                })}
            />
            <JsonLd data={buildOrganizationSchema()} />
            <JsonLd
                data={buildServicesListSchema({
                    path: "/laser",
                    listName: "Laser Hair Removal & Laser Services at Tru Glow Clinic Hyderabad",
                    serviceType: "Laser Dermatology",
                    services: laserServices,
                })}
            />
            <JsonLd
                data={buildBreadcrumbSchema(
                    [
                        { name: "Home", path: "/" },
                        { name: "Laser Treatments", path: "/laser" },
                    ],
                    "/laser"
                )}
            />
            {/* Hero Section */}
            <div className="relative bg-amber-900 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/laser-hero.webp"
                        alt="Laser hair removal and laser skin care at Tru Glow Clinic Hyderabad"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6"><span aria-hidden="true">⚡ </span>Laser Treatments</h1>
                        <p className="text-xl md:text-2xl mb-8">
                            Advanced laser technology for skin perfection
                        </p>
                        <p className="text-lg opacity-90">
                            Safe, effective laser solutions for hair removal, skin rejuvenation, and scar reduction
                        </p>
                    </div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {laserServices.map((service, index) => (
                            <Card key={index} className="flex flex-col h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform">
                                <CardHeader>
                                    <div className="mb-4 relative w-16 h-16">
                                        <Image
                                            src={service.icon}
                                            alt={service.title}
                                            fill
                                            sizes="64px"
                                            className="object-contain"
                                        />
                                    </div>
                                    <h2 className="text-2xl font-semibold leading-none tracking-tight text-primary">{service.title}</h2>
                                    <p className="text-gray-600 mt-2">{service.description}</p>
                                </CardHeader>
                                <CardContent className="flex flex-col flex-grow">
                                    <ul className="space-y-3 flex-grow list-disc pl-5 text-sm text-gray-700">
                                        {service.details.map((detail, idx) => (
                                            <li key={idx}>{detail}</li>
                                        ))}
                                    </ul>
                                    <div className="mt-8 flex flex-col space-y-3">
                                        <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary/5 transition-colors">
                                            <Link href="/procedure?tab=laser">
                                                Learn More
                                            </Link>
                                        </Button>
                                        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all">
                                            <Link href={`/appointment?category=laser&service=${encodeURIComponent(service.title)}`}>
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

            {/* Department Specialists */}
            <DepartmentSpecialists
                category="laser"
                heading="Doctors Overseeing Laser Treatments"
                subheading="Laser wavelengths, patch testing, and skin-type settings calibrated under dermatologist supervision."
            />

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6 italic">Ready for Smooth, Hair-Free Skin?</h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                        Book your consultation today and start your journey to permanent hair reduction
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
