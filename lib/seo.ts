import type { Metadata } from "next"
import type { BlogPost } from "@/lib/blogs-data"
import type { DoctorProfile } from "@/lib/doctors-data"

export const SITE_URL = "https://www.truglow.co.in"
export const SITE_NAME = "Tru Glow Clinic"
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const MANIKONDA_CLINIC_ID = `${SITE_URL}/#clinic-manikonda`
export const HITEC_CLINIC_ID = `${SITE_URL}/#clinic-hitec-city`

export interface BreadcrumbItem {
  name: string
  path: string
}

interface BuildPageMetadataOptions {
  title: string
  description: string
  keywords?: string
  path: string
  ogImage?: string
  ogType?: "website" | "article"
  publishedTime?: string
  authors?: string[]
}

export function buildPageMetadata({
  title,
  description,
  keywords,
  path,
  ogImage = "/hero-slide-1.webp",
  ogType = "website",
  publishedTime,
  authors,
}: BuildPageMetadataOptions): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: ogType,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
      ...(ogType === "article" && publishedTime ? { publishedTime } : {}),
      ...(ogType === "article" && authors?.length ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  }
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Tru Glow Hair & Skin Clinic",
    alternateName: ["Tru Glow", "Tru Glow Clinic"],
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  }
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalOrganization"],
    "@id": ORGANIZATION_ID,
    name: "Tru Glow Hair & Skin Clinic",
    alternateName: ["Tru Glow", "Tru Glow Clinic"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/Asset_logo_2.svg`,
    },
    image: `${SITE_URL}/hero-slide-1.webp`,
    email: "truglowcs@gmail.com",
    telephone: ["+91-7799427273", "+91-7799127273"],
    sameAs: ["https://www.instagram.com/truglow.hyd"],
    medicalSpecialty: [
      "Dermatology",
      "PlasticSurgery",
    ],
    department: [
      { "@id": MANIKONDA_CLINIC_ID },
      { "@id": HITEC_CLINIC_ID },
    ],
  }
}

export function buildMedicalClinicsSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "@id": MANIKONDA_CLINIC_ID,
      name: "Tru Glow Hair & Skin Clinic - Manikonda",
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/hero-slide-1.webp`,
      telephone: ["+91-7799427273", "+91-7799127273"],
      email: "truglowcs@gmail.com",
      parentOrganization: { "@id": ORGANIZATION_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Alkapur Township, Manikonda",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500075",
        addressCountry: "IN",
      },
      medicalSpecialty: ["Dermatology", "PlasticSurgery"],
      isAcceptingNewPatients: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "@id": HITEC_CLINIC_ID,
      name: "Tru Glow Hair & Skin Clinic - HITEC City",
      url: `${SITE_URL}/contact`,
      image: `${SITE_URL}/hero-slide-1.webp`,
      telephone: ["+91-7799427273", "+91-7799127273"],
      email: "truglowcs@gmail.com",
      parentOrganization: { "@id": ORGANIZATION_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "1st Floor, SMR Vinay Technopolis, beside Google Office, Kothaguda, HITEC City",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500084",
        addressCountry: "IN",
      },
      medicalSpecialty: ["Dermatology", "PlasticSurgery"],
      isAcceptingNewPatients: true,
    },
  ]
}

export function buildPhysicianSchema(doctor: DoctorProfile) {
  return {
    "@type": "Physician",
    "@id": `${SITE_URL}/doctors#${doctor.slug}`,
    name: doctor.name,
    image: `${SITE_URL}${doctor.image}`,
    jobTitle: doctor.specialization,
    description: doctor.description,
    url: `${SITE_URL}/doctors#${doctor.slug}`,
    hasCredential: doctor.qualifications,
    ...(doctor.languages
      ? {
          knowsLanguage: doctor.languages.split(",").map((lang) => lang.trim()),
        }
      : {}),
    worksFor: {
      "@id": ORGANIZATION_ID,
      "@type": "MedicalClinic",
      name: "Tru Glow Hair & Skin Clinic",
      url: SITE_URL,
    },
  }
}

export function buildBlogPostingSchema(post: BlogPost) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image}`
  const publishedIso = post.isoDate || "2024-06-15"
  const authorSlugMap: Record<string, string> = {
    "Dr. Vijay Bhattipolu": "dr-vijay-bhattipolu",
    "Dr. Pranay Reddy": "dr-pranay-reddy",
    "Dr. Vyshali Reddy": "dr-vyshali-reddy",
    "Dr. Anusha Vadlapatla": "dr-anusha-vadlapatla",
  }
  const authorSlug = authorSlugMap[post.author]

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: publishedIso,
    dateModified: publishedIso,
    articleSection: post.categoryLabel,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Person",
      ...(authorSlug
        ? {
            "@id": `${SITE_URL}/doctors#${authorSlug}`,
            url: `${SITE_URL}/doctors#${authorSlug}`,
          }
        : {}),
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@id": ORGANIZATION_ID,
      "@type": "MedicalOrganization",
      name: "Tru Glow Hair & Skin Clinic",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Asset_logo_2.svg`,
      },
    },
  }
}
