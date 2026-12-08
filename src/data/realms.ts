import type { RealmDefinition, SixRealmSlug } from "@/types/realm";

export const REALMS: RealmDefinition[] = [
  {
    id: "origin",
    number: "01",
    title: "The Origin",
    subtitle: "Mohammed Reyaan",
    domain: "About Me",
    href: "/realms/origin",
    accentColor: "#C99D5A",
    atmosphereNote: "Mountain Sanctuary",
    summary:
      "Second-year B.E. Computer Science & Engineering student working across automation, backend development, graphic design, writing, and music — turning identity into deliberate digital craft.",
    manifestKey: "origin",
  },
  {
    id: "bastion",
    number: "02",
    title: "The Bastion",
    subtitle: "Backend & Data Systems",
    domain: "Backend Development",
    href: "/realms/bastion",
    accentColor: "#E28B34",
    atmosphereNote: "Molten Basalt Stronghold",
    summary:
      "Express.js, Django, REST APIs, authentication, PostgreSQL, MySQL, Firestore, Supabase, AWS, and Docker — engineered cleanly from schema to storage.",
    manifestKey: "bastion",
  },
  {
    id: "automation",
    number: "03",
    title: "Automation Sanctuary",
    subtitle: "Workflows & Scripting",
    domain: "Automation Engineering",
    href: "/realms/automation",
    accentColor: "#D9A05B",
    atmosphereNote: "Subterranean Clockwork",
    summary:
      "Automated pipelines built with n8n, Selenium, Beautiful Soup, and Google Apps Script to connect services, process data, and eliminate repetitive manual work.",
    manifestKey: "automation",
  },
  {
    id: "archives",
    number: "04",
    title: "The Archives",
    subtitle: "Selected Works",
    domain: "AI & Projects",
    href: "/realms/archives",
    accentColor: "#7FA6C2",
    atmosphereNote: "Colossal Stone Library",
    summary:
      "Selected software worlds taken from idea to working product — spanning social platforms, AI ecosystems, developer automation, natural-language SQL, and interactive cinema.",
    manifestKey: "archives",
  },
  {
    id: "creative",
    number: "05",
    title: "Creative Wilds",
    subtitle: "Design, Writing & Music",
    domain: "Graphic Design & Creative",
    href: "/realms/creative",
    accentColor: "#6EA89A",
    atmosphereNote: "Nordic Fjord Sanctuary",
    summary:
      "Over 100 graphic designs, 50+ scripts, 50+ poems, and 25+ original music compositions played by ear — crafted alongside software engineering.",
    manifestKey: "creative",
  },
  {
    id: "gateway",
    number: "06",
    title: "The Gateway",
    subtitle: "Start a Conversation",
    domain: "Contact",
    href: "/realms/gateway",
    accentColor: "#C99D5A",
    atmosphereNote: "Fjord Cliff Threshold",
    summary:
      "Software engineering, automation workflows, backend systems, design, or something entirely new. If you have an idea in mind, step through and start a conversation.",
    manifestKey: "gateway",
  },
];

export const REALM_MAP: Record<SixRealmSlug, RealmDefinition> = REALMS.reduce(
  (acc, realm) => {
    acc[realm.id] = realm;
    return acc;
  },
  {} as Record<SixRealmSlug, RealmDefinition>
);
