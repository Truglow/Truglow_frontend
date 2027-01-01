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
import { SITE_URL } from "@/lib/seo"

export const metadata = {
  title: "Dermatology, Skin & Hair Clinic in Hyderabad | Tru Glow",
  description: "Tru Glow Hair & Skin Clinic in Manikonda & HITEC City, Hyderabad. Dermatology, FUE & DHI hair transplant, laser care, and plastic surgery consultations.",
  keywords: "dermatology clinic in Hyderabad, skin clinic in Hyderabad, hair transplant clinic in Hyderabad, dermatologist in Manikonda, skin clinic in HITEC City, Tru Glow Clinic",
  authors: [{ name: "Tru Glow Clinic" }],
  creator: "Tru Glow Clinic",
  publisher: "Tru Glow Clinic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Tru Glow Hair & Skin Clinic Hyderabad | Dermatology & Aesthetics",
    description: "Specialist dermatology, FUE/DHI hair restoration, US-FDA approved laser hair removal, and plastic surgery across Manikonda & HITEC City, Hyderabad.",
    url: SITE_URL,
    siteName: 'Tru Glow Clinic',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/hero-slide-1.webp`,
        alt: 'Tru Glow Hair, Skin & Laser Clinic in Hyderabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tru Glow Hair & Skin Clinic Hyderabad",
    description: "Dermatology, Hair Transplant, Laser & Plastic Surgery Clinic in Manikonda & HITEC City, Hyderabad.",
    images: [`${SITE_URL}/hero-slide-1.webp`],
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
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.svg", type: "image/svg+xml", sizes: "32x32" },
      { url: "/favicon-16x16.svg", type: "image/svg+xml", sizes: "16x16" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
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
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://elfsightcdn.com" />
      </head>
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
