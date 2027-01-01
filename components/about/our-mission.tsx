import Image from "next/image"
import Link from "next/link"
import { Eye, Target } from "lucide-react"

export default function OurMission() {
  return (
    <section
      aria-labelledby="about-clinic-purpose-heading"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clinic Identity + Mission & Vision */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5949] mb-2">
                CLINIC IDENTITY &amp; PURPOSE
              </p>
              <h2
                id="about-clinic-purpose-heading"
                className="text-3xl md:text-4xl font-bold text-[#4B3024] mb-4"
              >
                Medical Precision for Skin, Hair &amp; Aesthetic Care
              </h2>
              <p className="text-base text-[#5E4539] leading-relaxed mb-4">
                Tru Glow Clinic brings together clinical dermatology, aesthetic{" "}
                <Link href="/skin" className="text-amber-800 underline underline-offset-4 font-medium">
                  skin treatments
                </Link>
                ,{" "}
                <Link href="/hair" className="text-amber-800 underline underline-offset-4 font-medium">
                  hair restoration treatments
                </Link>
                ,{" "}
                <Link href="/laser" className="text-amber-800 underline underline-offset-4 font-medium">
                  laser procedures
                </Link>
                , and{" "}
                <Link href="/plastic" className="text-amber-800 underline underline-offset-4 font-medium">
                  plastic and cosmetic surgery
                </Link>{" "}
                under organized clinical oversight in Hyderabad.
              </p>
              <p className="text-base text-[#5E4539] leading-relaxed">
                Rather than offering preset spa packages or hasty recommendations, our clinics prioritize careful evaluation first so patients understand suitable surgical and non-surgical options, realistic timelines, and proper post-care.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2">
              <article className="rounded-2xl bg-[#FAF8F3] border border-[#E5D9C8] p-5 sm:p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#F1E3D0] flex items-center justify-center text-[#4B3024]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#4B3024]">Our Mission</h3>
                </div>
                <p className="text-sm sm:text-base text-[#5E4539] leading-relaxed">
                  To deliver hair restoration, skin, laser, and plastic and cosmetic surgery treatments through personalized consultation, individualized treatment planning, patient comfort, safety practices, and available clinical techniques and technology.
                </p>
              </article>

              <article className="rounded-2xl bg-[#FAF8F3] border border-[#E5D9C8] p-5 sm:p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#F1E3D0] flex items-center justify-center text-[#4B3024]">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#4B3024]">Our Vision</h3>
                </div>
                <p className="text-sm sm:text-base text-[#5E4539] leading-relaxed">
                  To be a trusted clinic in Hyderabad for dermatology, aesthetics, and cosmetic surgery—focused on continuous refinement of treatment approaches, clear communication, patient confidence, and responsible clinical care.
                </p>
              </article>
            </div>
          </div>

          {/* Right: Clinic Interior Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative w-full h-[200px] sm:h-[260px] overflow-hidden rounded-xl shadow-md border border-[#E5D9C8]">
                <Image
                  src="/clinic-reception-real.webp"
                  alt="Tru Glow Clinic reception and check-in area in Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-[200px] sm:h-[260px] overflow-hidden rounded-xl shadow-md border border-[#E5D9C8]">
                <Image
                  src="/clinic-waiting-area-real.webp"
                  alt="Patient waiting lounge inside Tru Glow Skin and Hair Clinic Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-[260px] sm:h-[360px] overflow-hidden rounded-xl shadow-md border border-[#E5D9C8] col-span-2">
                <Image
                  src="/real-photos/9.webp"
                  alt="Private consultation room at Tru Glow Dermatology Clinic Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
