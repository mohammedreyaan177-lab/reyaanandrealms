import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";
import type { RealmDefinition } from "@/types/realm";

/**
 * Site-wide Person + WebSite JSON-LD graph anchored on https://reyaan.me.
 */
export function GlobalPersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: PROFILE.brand,
        url: SITE_URL,
        email: `mailto:${PROFILE.email}`,
        jobTitle: "Automation Engineer, Backend Developer & Graphic Designer",
        description: PROFILE.tagline,
        sameAs: [PROFILE.github, PROFILE.linkedin],
        knowsAbout: [
          "Automation Engineering",
          "Backend Development",
          "n8n Workflows",
          "Express.js",
          "Django",
          "REST APIs",
          "PostgreSQL",
          "Supabase",
          "Docker",
          "AWS",
          "AI Applications",
          "Graphic Design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "REYAAN — The Six Realms",
        description: PROFILE.tagline,
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Per-realm BreadcrumbList JSON-LD for clean Google rich-snippet paths.
 */
export function RealmBreadcrumbSchema({ realm }: { realm: RealmDefinition }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "REYAAN — The Six Realms",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${realm.number} — ${realm.title}`,
        item: `${SITE_URL}${realm.href}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * SoftwareApplication ItemList JSON-LD for The Archives (/realms/archives).
 */
export function ArchivesProjectsSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mohammed Reyaan Software & AI Projects",
    url: `${SITE_URL}/realms/archives`,
    itemListElement: PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        applicationCategory: project.kind,
        operatingSystem: "Web",
        description: project.description,
        url: project.liveUrl || `${SITE_URL}/realms/archives`,
        author: { "@id": `${SITE_URL}/#person` },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
