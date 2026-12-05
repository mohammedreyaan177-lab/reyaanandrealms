import type { RealmId } from "./image";

export type SixRealmSlug =
  | "origin"
  | "bastion"
  | "automation"
  | "archives"
  | "creative"
  | "gateway";

export interface RealmDefinition {
  id: SixRealmSlug;
  number: string;
  title: string;
  subtitle: string;
  domain: string;
  href: `/realms/${SixRealmSlug}`;
  accentColor: string;
  atmosphereNote: string;
  summary: string;
  manifestKey: Extract<RealmId, SixRealmSlug>;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kind: string;
  category: "platforms" | "ai" | "automation" | "showcase";
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  note?: string;
  quote?: string;
  coverKey: RealmId;
  liveUrl?: string | null;
  githubUrl?: string | null;
}

export interface DisciplineItem {
  index: string;
  name: string;
  focus: string[];
  realm: SixRealmSlug;
  summary: string;
}

export interface TechCategory {
  id: string;
  category: string;
  items: string[];
}

export interface SkillGroup {
  realm: SixRealmSlug;
  heading: string;
  items: {
    name: string;
    detail: string;
    level: string;
  }[];
}
