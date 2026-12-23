import type { Metadata } from "next"
import type { BlogPost } from "@/lib/blogs-data"

export const SITE_URL = "https://truglowclinic.com"
export const SITE_NAME = "Tru Glow Clinic"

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

export function buildBlogPostingSchema(post: BlogPost) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image}`
  const publishedIso = post.isoDate || "2024-06-15"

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
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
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
