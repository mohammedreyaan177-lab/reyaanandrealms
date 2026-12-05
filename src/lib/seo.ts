import type { Metadata } from "next";

export const SITE_URL = "https://reyaan.me";
export const SITE_NAME = "Mohammed Reyaan — REYAAN";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogKey?: string;
  imageAlt?: string;
  keywords?: string[];
}

export function buildRealmMetadata({
  title,
  description,
  path,
  ogKey = "opening",
  imageAlt = "REYAAN — The Six Realms portfolio by Mohammed Reyaan",
  keywords = [],
}: PageSeoInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const ogImageUrl = `${SITE_URL}/og?realm=${encodeURIComponent(ogKey)}`;
  const socialTitle = title.includes("REYAAN") ? title : `${title} | REYAAN`;

  return {
    title,
    description,
    keywords: [
      "Mohammed Reyaan",
      "REYAAN",
      "reyaan.me",
      "Automation Engineer",
      "Backend Developer",
      "Graphic Designer",
      "n8n Automation",
      "Express.js",
      "Django",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      title: socialTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}
