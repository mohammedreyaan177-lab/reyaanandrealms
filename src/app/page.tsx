import { OpeningExperience } from "@/components/experience/OpeningExperience";
import { buildRealmMetadata } from "@/lib/seo";

export const metadata = buildRealmMetadata({
  title: {
    absolute: "Reyaan (Mohammed Reyaan N) — Automation, Backend & Creative Portfolio",
  },
  description:
    "Official portfolio of Reyaan (Mohammed Reyaan N) on reyaan.me — backend systems, 25+ n8n automation pipelines, AI projects, 50+ scripts, poetry & music.",
  path: "/",
  ogKey: "opening",
  imageAlt: "Reyaan (Mohammed Reyaan N) — REYAAN: The Six Realms portfolio",
  keywords: ["Portfolio", "The Six Realms", "Software Engineering"],
});

export default function HomePage() {
  return <OpeningExperience />;
}
