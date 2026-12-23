import type React from "react"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ChatWidget from "@/components/chat-widget"

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  preload: true,
})

import { AuthProvider } from "@/context/auth-context"
import { SiteShell } from "@/components/layout/site-shell"

export const metadata = {
  title: "Tru Glow Hair & Skin Clinic | Best Dermatology, Hair Transplant & Aesthetic Treatments in Hyderabad",
  description: "Tru Glow Clinic offers expert hair transplant (FUE/DHI), advanced skin treatments, laser hair removal, plastic surgery, and IV drip therapy in Hyderabad. Book your consultation today!",
  keywords: "Tru Glow Clinic, TruGlow, best skin clinic Hyderabad, best hair clinic Hyderabad, dermatologist Hyderabad, hair transplant Hyderabad, FUE hair transplant, DHI hair transplant, sapphire hair transplant, laser hair removal Hyderabad, plastic surgery Hyderabad, cosmetic surgery Hyderabad, IV drip therapy Hyderabad, PRP therapy Hyderabad, botox Hyderabad, fillers Hyderabad, anti-aging treatment Hyderabad, acne treatment Hyderabad, skin clinic Manikonda, skin clinic HITEC City, hair clinic Manikonda, hair clinic HITEC City, dermatologist Manikonda, dermatologist HITEC City, Dr Pranay Reddy dermatologist, Dr Vijay Bhattipolu plastic surgeon, Dr Vyshali Reddy dermatologist, Dr Anusha Vadlapatla maxillofacial surgeon, hair loss treatment Hyderabad, hair fall treatment, skin rejuvenation, medifacial Hyderabad, chemical peel Hyderabad, rhinoplasty Hyderabad, tummy tuck Hyderabad, body contouring Hyderabad, best dermatology clinic Telangana, advanced skin care Hyderabad, hair restoration Hyderabad",
  authors: [{ name: "Tru Glow Clinic" }],
  creator: "Tru Glow Clinic",
  publisher: "Tru Glow Clinic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://truglowclinic.com'),
  openGraph: {
    title: "Tru Glow Hair & Skin Clinic | Best Dermatology & Aesthetic Treatments",
    description: "Expert hair transplant, skin treatments, laser procedures & plastic surgery in Hyderabad. Advanced dermatology solutions for all your aesthetic needs.",
    siteName: 'Tru Glow Clinic',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/hero-slide-1.webp',
        alt: 'Tru Glow Hair & Skin Clinic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tru Glow Hair & Skin Clinic",
    description: "Expert Hair, Skin, Laser & Plastic Surgery Treatments in Hyderabad",
    images: ['/hero-slide-1.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here
    // google: 'your-verification-code',
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.svg", type: "image/svg+xml", sizes: "32x32" },
      { url: "/favicon-16x16.svg", type: "image/svg+xml", sizes: "16x16" },
    ],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [
      { url: "/apple-touch-icon.svg", type: "image/svg+xml", sizes: "180x180" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KD5XGZB4"
          height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KD5XGZB4');`}
        </Script>
        {/* End Google Tag Manager */}

        <AuthProvider>
          <SiteShell>{children}</SiteShell>
        </AuthProvider>
      </body>
    </html>
  )
}
