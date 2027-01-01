"use client"

import React, { Component, memo, useEffect, useRef, useState } from "react"
import Link from "next/link"

// ==========================================
// PASTE YOUR ELFSIGHT WIDGET ID HERE:
// ==========================================
const ELFSIGHT_WIDGET_ID: string = "36bbd19a-497d-4010-a9b7-415fadbc7c25"
const ELFSIGHT_SCRIPT_ID = "elfsight-platform-script"
const ELFSIGHT_SCRIPT_SRC = "https://elfsightcdn.com/platform.js"

class TestimonialsErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error("Testimonials widget render error:", error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

const ElfsightWidgetEmbed = memo(function ElfsightWidgetEmbed({
  widgetId,
}: {
  widgetId: string
}) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Elfsight widget injection point */}
      <div
        className={`elfsight-app-${widgetId}`}
        data-elfsight-app-lazy
        suppressHydrationWarning
      />
    </div>
  )
})

export default function Testimonials() {
  const [scriptFailed, setScriptFailed] = useState(false)
  const [shouldLoadWidget, setShouldLoadWidget] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadWidget(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadWidget(true)
          observer.disconnect()
        }
      },
      { rootMargin: "400px 0px" }
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Only load the script once near the viewport and if a valid widget ID exists
    if (!shouldLoadWidget || !ELFSIGHT_WIDGET_ID || ELFSIGHT_WIDGET_ID === "YOUR_WIDGET_ID_HERE") {
      return
    }

    const existingScript =
      document.getElementById(ELFSIGHT_SCRIPT_ID) as HTMLScriptElement | null ||
      document.querySelector<HTMLScriptElement>(
        `script[src="${ELFSIGHT_SCRIPT_SRC}"]`
      )
    const script = existingScript ?? document.createElement("script")

    const handleError = () => {
      setScriptFailed(true)
    }

    script.addEventListener("error", handleError)

    if (!existingScript) {
      script.id = ELFSIGHT_SCRIPT_ID
      script.src = ELFSIGHT_SCRIPT_SRC
      script.async = true
      script.defer = true
      document.body.appendChild(script)
    }

    return () => {
      script.removeEventListener("error", handleError)
    }
  }, [shouldLoadWidget])

  const fallbackCard = (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl border border-amber-200 text-center shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        Patient Experiences at Tru Glow
      </h2>
      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
        Live external review feed is currently unavailable. You can view clinic contact details and schedule an in-person consultation at our Manikonda or HITEC City branches.
      </p>
      <Link
        href="/contact"
        className="inline-flex items-center justify-center rounded-full bg-amber-700 hover:bg-amber-800 text-white px-5 py-2 text-sm font-medium transition-colors"
      >
        Contact Our Clinics
      </Link>
    </div>
  )

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-white to-amber-50/30 overflow-hidden min-h-[320px]">
      <div className="container mx-auto px-4 text-center">

        {(!ELFSIGHT_WIDGET_ID || ELFSIGHT_WIDGET_ID === "YOUR_WIDGET_ID_HERE") ? (
          <div className="max-w-xl mx-auto p-8 bg-white rounded-2xl border-2 border-dashed border-amber-300 text-center shadow-sm">
            <span className="text-4xl mb-4 block animate-bounce">🔌</span>
            <h3 className="font-bold text-gray-800 text-lg mb-2">Live Google Reviews Widget Ready</h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              We have set up the live reviews structure for you. To fetch your Google reviews live every day:
            </p>
            <ol className="text-left text-xs text-gray-600 space-y-2.5 max-w-sm mx-auto mb-6">
              <li className="flex items-start gap-2">
                <span className="bg-amber-100 text-amber-800 font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">1</span>
                <span>Go to <a href="https://elfsight.com/google-reviews-widget/" target="_blank" rel="noopener noreferrer" className="text-amber-600 underline font-semibold hover:text-amber-700">Elfsight Google Reviews</a> and create a free account.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-amber-100 text-amber-800 font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">2</span>
                <span>Select your clinic layout and connect your Google Business listing.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-amber-100 text-amber-800 font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">3</span>
                <span>Click "Publish" and copy your **Widget ID** (the characters after `elfsight-app-` in the code).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-amber-100 text-amber-800 font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">4</span>
                <span>Paste the ID in the file [testimonials.tsx](file:///c:/Users/Balu4/Downloads/truglow-hair-clinic/components/home/testimonials.tsx) at line 9.</span>
              </li>
            </ol>
            <p className="text-xs text-gray-400">
              *While configuring, your static Google Reviews display can remain visible by reverting this commit.
            </p>
          </div>
        ) : scriptFailed ? (
          fallbackCard
        ) : (
          <TestimonialsErrorBoundary fallback={fallbackCard}>
            <ElfsightWidgetEmbed widgetId={ELFSIGHT_WIDGET_ID} />
          </TestimonialsErrorBoundary>
        )}
      </div>
    </section>
  )
}
