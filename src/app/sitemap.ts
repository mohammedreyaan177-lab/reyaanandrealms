import type { MetadataRoute } from "next";
import { REALMS } from "@/data/realms";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const realmEntries: MetadataRoute.Sitemap = REALMS.map((realm) => ({
    url: `${SITE_URL}${realm.href}`,
    lastModified: now,
    changeFrequency: realm.id === "archives" ? "weekly" : "monthly",
    priority: realm.id === "origin" || realm.id === "archives" ? 0.9 : 0.85,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...realmEntries,
  ];
}
