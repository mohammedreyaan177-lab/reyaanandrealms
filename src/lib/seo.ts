import type { Metadata } from "next";

export const SITE_URL = "https://reyaan.me";
export const SITE_NAME = "Reyaan · Mohammed Reyaan N";

export interface PageSeoInput {
  title: string | { absolute: string };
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
  imageAlt = "Reyaan (Mohammed Reyaan N) — REYAAN: The Six Realms portfolio",
  keywords = [],
}: PageSeoInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const ogImageUrl = `${SITE_URL}/og?realm=${encodeURIComponent(ogKey)}`;
  const rawTitle = typeof title === "string" ? title : title.absolute;
  const socialTitle =
    typeof title !== "string" || rawTitle.toLowerCase().includes("reyaan")
      ? rawTitle
      : `${rawTitle} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords: [
      "Reyaan",
      "REYAAN",
      "Mohammed Reyaan",
      "Mohammed Reyaan N",
      "Reyaan N",
      "Reyaan portfolio",
      "Mohammed Reyaan portfolio",
      "Mohammed Reyaan N portfolio",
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
