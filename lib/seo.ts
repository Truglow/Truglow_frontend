import type { Metadata } from "next"
import type { BlogPost } from "@/lib/blogs-data"
import type { DoctorProfile } from "@/lib/doctors-data"
import type { FAQItem } from "@/lib/faq-data"
import type { ServiceDetail } from "@/lib/services-data"

export const SITE_URL = "https://truglow.co.in"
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
  ogImageAlt?: string
  ogType?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
}

export function buildPageMetadata({
  title,
  description,
  keywords,
  path,
  ogImage = "/hero-slide-1.webp",
  ogImageAlt,
  ogType = "website",
  publishedTime,
  modifiedTime,
  authors,
}: BuildPageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`
  const resolvedOgImage = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`
  const resolvedAlt = ogImageAlt || title

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: ogType,
      images: [
        {
          url: resolvedOgImage,
          alt: resolvedAlt,
        },
      ],
      ...(ogType === "article" && publishedTime ? { publishedTime } : {}),
      ...(ogType === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(ogType === "article" && authors?.length ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedOgImage],
    },
  }
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[], pagePath?: string) {
  const resolvedPageUrl = pagePath
    ? pagePath === "/"
      ? SITE_URL
      : `${SITE_URL}${pagePath}`
    : items.length > 0
      ? items[items.length - 1].path === "/"
        ? SITE_URL
        : `${SITE_URL}${items[items.length - 1].path}`
      : SITE_URL

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${resolvedPageUrl}#breadcrumb`,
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

export function buildWebPageSchema({
  path,
  name,
  description,
  pageType = "WebPage",
  includeOrganizationAbout = true,
  lastReviewedIso,
  reviewedById,
  mainEntityId,
}: {
  path: string
  name: string
  description: string
  pageType?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage"
    | "MedicalWebPage"
    | "Blog"
    | "ProfilePage"
  includeOrganizationAbout?: boolean
  lastReviewedIso?: string
  reviewedById?: string
  mainEntityId?: string
}) {
  const pageUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    ...(includeOrganizationAbout ? { about: { "@id": ORGANIZATION_ID } } : {}),
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    ...(lastReviewedIso ? { lastReviewed: lastReviewedIso } : {}),
    ...(reviewedById ? { reviewedBy: { "@id": reviewedById } } : {}),
  }
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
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
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-7799427273",
        email: "truglowcs@gmail.com",
        contactType: "customer service",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-7799127273",
        email: "truglowcs@gmail.com",
        contactType: "customer service",
        areaServed: "IN",
      },
    ],
    sameAs: ["https://www.instagram.com/truglow.hyd"],
    medicalSpecialty: ["Dermatology", "PlasticSurgery"],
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
      description:
        "Tru Glow dermatology, hair transplant, laser, and cosmetic surgery branch in Alkapur Township, Manikonda, Hyderabad.",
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
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "Place", name: "Manikonda" },
        { "@type": "Place", name: "Alkapur Township" },
      ],
      medicalSpecialty: ["Dermatology", "PlasticSurgery"],
      isAcceptingNewPatients: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "@id": HITEC_CLINIC_ID,
      name: "Tru Glow Hair & Skin Clinic - HITEC City",
      description:
        "Tru Glow dermatology, hair restoration, laser, and aesthetic surgery branch at SMR Vinay Technopolis near Kothaguda, HITEC City, Hyderabad.",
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
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "Place", name: "HITEC City" },
        { "@type": "Place", name: "Kothaguda" },
      ],
      medicalSpecialty: ["Dermatology", "PlasticSurgery"],
      isAcceptingNewPatients: true,
    },
  ]
}

const DOCTOR_SPECIALTY_MAP: Record<string, string> = {
  "dr-vijay-bhattipolu": "https://schema.org/PlasticSurgery",
  "dr-pranay-reddy": "https://schema.org/Dermatology",
  "dr-vyshali-reddy": "https://schema.org/Dermatology",
  "dr-anusha-vadlapatla": "https://schema.org/Surgical",
}

export function buildPhysicianSchema(
  doctor: DoctorProfile,
  options?: { isStandaloneProfile?: boolean }
) {
  const credentials = (
    doctor.education && doctor.education.length > 0
      ? doctor.education
      : [doctor.qualifications]
  ).map((cred) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: cred,
  }))

  const specialty = DOCTOR_SPECIALTY_MAP[doctor.slug]
  const profileUrl = `${SITE_URL}/doctors/${doctor.slug}`

  return {
    "@type": ["IndividualPhysician", "Person"],
    "@id": `${SITE_URL}/doctors#${doctor.slug}`,
    name: doctor.name,
    image: `${SITE_URL}${doctor.image}`,
    jobTitle: doctor.specialization,
    description: doctor.description,
    url: profileUrl,
    sameAs: `${SITE_URL}/doctors#${doctor.slug}`,
    ...(options?.isStandaloneProfile
      ? { mainEntityOfPage: { "@id": `${profileUrl}#webpage` } }
      : {}),
    ...(specialty ? { medicalSpecialty: specialty } : {}),
    ...(doctor.registrationNumber ? { identifier: doctor.registrationNumber } : {}),
    knowsAbout: doctor.expertise,
    hasCredential: credentials,
    ...(doctor.languages
      ? {
          knowsLanguage: doctor.languages.split(",").map((lang) => lang.trim()),
        }
      : {}),
    worksFor: { "@id": ORGANIZATION_ID },
  }
}

function slugifySchemaFragment(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function buildServicesListSchema({
  path,
  listName,
  serviceType,
  services,
}: {
  path: string
  listName: string
  serviceType: string
  services: Pick<ServiceDetail, "title" | "description">[]
}) {
  const pageUrl = `${SITE_URL}${path}`
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#services`,
    name: listName,
    url: pageUrl,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${pageUrl}#service-${slugifySchemaFragment(service.title)}`,
        name: service.title,
        description: service.description,
        serviceType,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: {
          "@type": "City",
          name: "Hyderabad",
        },
      },
    })),
  }
}

export function buildFaqPageSchema(items: FAQItem[]) {
  const pageUrl = `${SITE_URL}/faq`
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Hair, Skin & Laser Treatment FAQs Hyderabad | Tru Glow",
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
      },
    })),
  }
}

export function buildBlogPostingSchema(post: BlogPost) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image}`
  const publishedIso = post.isoDate || "2024-06-15"
  const modifiedIso = post.lastReviewedIso || publishedIso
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
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: publishedIso,
    dateModified: modifiedIso,
    inLanguage: "en-IN",
    articleSection: post.categoryLabel,
    mainEntityOfPage: {
      "@id": `${postUrl}#webpage`,
    },
    isPartOf: {
      "@id": `${SITE_URL}/blog#webpage`,
    },
    author: {
      "@type": "Person",
      ...(authorSlug
        ? {
            "@id": `${SITE_URL}/doctors#${authorSlug}`,
            url: `${SITE_URL}/doctors/${authorSlug}`,
          }
        : {}),
      name: post.author,
      jobTitle: post.authorRole,
      worksFor: { "@id": ORGANIZATION_ID },
    },
    ...(post.references && post.references.length > 0
      ? { citation: post.references.map((refItem) => refItem.url) }
      : {}),
    publisher: { "@id": ORGANIZATION_ID },
  }
}
