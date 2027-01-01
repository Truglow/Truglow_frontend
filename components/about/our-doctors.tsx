"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { doctors } from "@/lib/doctors-data"

export default function OurDoctors() {

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Doctors</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Our team of highly qualified and experienced doctors is dedicated to providing you with the best care and results
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {doctors.map((doctor, index) => (
                        <Card key={index} className="border-none shadow-xl hover:shadow-2xl transition-shadow duration-300">
                            <CardContent className="p-8">
                                <div className="flex flex-col items-center text-center">
                                    {/* Doctor Image */}
                                    <div className="relative w-48 h-48 mb-6 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                                        <Image
                                            src={doctor.image}
                                            alt={`${doctor.name} — ${doctor.specialization} at Tru Glow Clinic Hyderabad`}
                                            fill
                                            sizes="192px"
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Doctor Info */}
                                    <h3 className="text-3xl font-bold text-primary mb-2">
                                        <Link href={`/doctors/${doctor.slug}`} className="hover:underline underline-offset-4">
                                            {doctor.name}
                                        </Link>
                                    </h3>
                                    <p className="text-lg font-semibold text-gray-700 mb-1">{doctor.qualifications}</p>
                                    <p className="text-md text-gray-600 mb-2">{doctor.specialization}</p>
                                    <p className="text-sm font-medium text-primary mb-4">{doctor.experience}</p>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {doctor.description}
                                    </p>

                                    {/* Expertise */}
                                    <div className="w-full">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Areas of Expertise</h4>
                                        <ul className="space-y-2 text-left max-w-md mx-auto">
                                            {doctor.expertise.map((item, idx) => (
                                                <li key={idx} className="flex items-start text-gray-700">
                                                    <svg className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center gap-3">
                                            <Link
                                                href={`/doctors/${doctor.slug}`}
                                                className="text-sm font-semibold text-primary hover:underline underline-offset-4"
                                            >
                                                View Full Profile &amp; Articles →
                                            </Link>
                                            <Link
                                                href={`/appointment?doctor=${doctor.slug}&category=${doctor.defaultAppointmentCategory}`}
                                                className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors"
                                            >
                                                Book with {doctor.shortCtaName}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
