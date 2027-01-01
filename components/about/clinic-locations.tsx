"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

const branches = [
  {
    id: "manikonda" as const,
    name: "Manikonda Branch",
    address: "Tru Glow, Alkapur Township, Manikonda, Hyderabad, Telangana 500075",
    notes:
      "Serving patients across Manikonda, Alkapur Township, Puppalaguda, and surrounding areas of West Hyderabad.",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.3240360793543!2d78.36797127368949!3d17.396230302553267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb954fadc49b9b%3A0xb0e529fb031d12e1!2sTruglow%20Skin%20%26%20Hair%20Clinic!5e0!3m2!1sen!2sin!4v1782744971283!5m2!1sen!2sin",
  },
  {
    id: "hitec" as const,
    name: "HITEC City Branch",
    address:
      "Tru Glow, 1st Floor, SMR Vinay Technopolis, beside Google Office, HITEC City, Hyderabad, Kothaguda, Telangana 500084",
    notes:
      "Located near Kothaguda and Kondapur to serve HITEC City, Gachibowli, and nearby Hyderabad corridors.",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3806.022520063684!2d78.3693782!3d17.4586362!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6ab263b5bafaafd%3A0xdcbeac3c20ba7b84!2sTruglow%20Skin%20%26%20Hair%20Clinic!5e0!3m2!1sen!2sin!4v1782746836829!5m2!1sen!2sin",
  },
]

export default function ClinicLocations() {
  const [visibleMapId, setVisibleMapId] = useState<"manikonda" | "hitec" | null>(
    null
  )

  return (
    <section
      aria-labelledby="clinic-locations-heading"
      className="py-16 sm:py-20 bg-[#F1E3D0] border-t border-[#E2D0B9]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5949] mb-2">
            HYDERABAD CLINIC LOCATIONS
          </p>
          <h2
            id="clinic-locations-heading"
            className="text-3xl md:text-4xl font-bold text-[#4B3024] mb-3"
          >
            Two Clinics Across Hyderabad
          </h2>
          <p className="text-base md:text-lg text-[#5E4539] leading-relaxed">
            Tru Glow operates exclusively at two Hyderabad clinic locations in Manikonda and HITEC City. Procedure scheduling and consultation availability are coordinated through our central helpline and appointment team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {branches.map((branch) => {
            const isMapVisible = visibleMapId === branch.id
            return (
              <article
                key={branch.id}
                className="bg-[#FAF8F3] rounded-2xl border border-[#DFCCA9] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-[#4B3024]">
                    <div className="w-9 h-9 rounded-full bg-[#F1E3D0] flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-4 w-4 text-amber-800" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold">{branch.name}</h3>
                  </div>

                  <address className="not-italic text-sm sm:text-base font-medium text-[#4B3024] leading-relaxed">
                    {branch.address}
                  </address>

                  <p className="text-sm text-[#5E4539] leading-relaxed">
                    {branch.notes}
                  </p>
                </div>

                {isMapVisible && (
                  <div className="h-56 w-full rounded-xl overflow-hidden border border-[#E2D0B9] bg-gray-100">
                    <iframe
                      src={branch.embedUrl}
                      title={`Tru Glow Clinic ${branch.name} Location Map`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                )}

                <div className="pt-4 border-t border-[#E6D6C1] flex flex-wrap items-center justify-between gap-3 text-sm">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#4B3024] hover:text-amber-800 underline underline-offset-4"
                  >
                    Visit Contact Page &amp; Maps
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleMapId((prev) =>
                        prev === branch.id ? null : branch.id
                      )
                    }
                    className="rounded-full border border-[#BFA891] hover:border-[#4B3024] bg-white px-4 py-1.5 text-xs font-semibold text-[#4B3024] transition-colors cursor-pointer"
                  >
                    {isMapVisible ? "Hide Clinic Map" : "View Clinic Map"}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
