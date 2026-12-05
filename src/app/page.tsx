import { OpeningExperience } from "@/components/experience/OpeningExperience";
import { buildRealmMetadata } from "@/lib/seo";

export const metadata = buildRealmMetadata({
  title: "REYAAN — Six Realms of Code, Automation & Design",
  description:
    "Explore the portfolio of Mohammed Reyaan (reyaan.me): backend architecture, 25+ n8n automation pipelines, AI tools, and 100+ graphic design works.",
  path: "/",
  ogKey: "opening",
  imageAlt: "REYAAN — The Six Realms threshold overlooking Nordic mountains",
  keywords: ["Portfolio", "The Six Realms", "Software Engineering"],
});

export default function HomePage() {
  return <OpeningExperience />;
}
