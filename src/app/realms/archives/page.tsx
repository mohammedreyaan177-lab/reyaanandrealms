import { REALM_MAP } from "@/data/realms";
import { buildRealmMetadata } from "@/lib/seo";
import {
  ArchivesProjectsSchema,
  RealmBreadcrumbSchema,
} from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { ArchivesExplorer } from "@/components/realms/ArchivesExplorer";

export const metadata = buildRealmMetadata({
  title: "The Archives — AI, Automation & Software Projects",
  description:
    "Explore selected works by Mohammed Reyaan on reyaan.me: Communa, Mo-Kong, TheAiEcosystem, ColdGit V1, VoiceQL & TheDqShowcase.",
  path: "/realms/archives",
  ogKey: "archives",
  imageAlt: "The Archives — Colossal stone library housing software and AI projects",
  keywords: [
    "Communa",
    "Mo-Kong",
    "TheAiEcosystem",
    "ColdGit V1",
    "VoiceQL",
    "TheDqShowcase",
  ],
});

export default function ArchivesRealmPage() {
  const realm = REALM_MAP.archives;

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      <ArchivesProjectsSchema />
      <ArchivesExplorer />
    </RealmShell>
  );
}
