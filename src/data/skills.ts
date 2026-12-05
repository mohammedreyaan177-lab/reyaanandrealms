import type { DisciplineItem, SkillGroup, TechCategory } from "@/types/realm";

/**
 * Four core disciplines from reyaan.me (XS)
 */
export const DISCIPLINES: DisciplineItem[] = [
  {
    index: "01",
    name: "Automation Engineering",
    realm: "automation",
    focus: [
      "Workflow automation",
      "APIs",
      "Connecting services",
      "Reducing repetitive work",
      "n8n",
    ],
    summary:
      "Designing deterministic n8n pipelines, Python scrapers, and cross-service webhooks that turn multi-step manual chores into single triggers.",
  },
  {
    index: "02",
    name: "Backend Development",
    realm: "bastion",
    focus: [
      "Express.js",
      "REST APIs",
      "Authentication",
      "Databases",
      "Server-side architecture",
      "Git / GitHub",
      "Storage",
    ],
    summary:
      "Architecting Express.js & Django servers, authentication flows, relational & document databases, and object storage buckets.",
  },
  {
    index: "03",
    name: "Graphic Design",
    realm: "creative",
    focus: [
      "Digital design",
      "Visual composition",
      "Posters",
      "Pamphlets",
      "Branding",
      "Promotional graphics",
    ],
    summary:
      "Shipping 100+ design products across posters, pamphlets, branding assets, and promotional layouts with intentional typography.",
  },
  {
    index: "04",
    name: "Creative Work",
    realm: "creative",
    focus: [
      "Writing",
      "Script writing",
      "Music",
      "Storytelling",
      "Creative experimentation",
    ],
    summary:
      "Exploring narrative worlds, script writing, music composition, and experimental interactive web interfaces.",
  },
];

/**
 * Complete 8-category Technology Stack from reyaan.me (Pp)
 */
export const TECH_CONSTELLATION: TechCategory[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["JavaScript", "Python", "Java"],
  },
  {
    id: "backend",
    category: "Backend",
    items: ["Express.js", "Django", "REST APIs", "Authentication"],
  },
  {
    id: "database",
    category: "Database & Storage",
    items: [
      "PostgreSQL",
      "MySQL",
      "Firestore",
      "Supabase",
      "Supabase Storage / Buckets",
    ],
  },
  {
    id: "automation",
    category: "Automation",
    items: ["n8n", "Selenium", "Beautiful Soup", "Google Apps Script"],
  },
  {
    id: "testing",
    category: "API & Testing",
    items: ["Postman", "Requestly"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["HTML", "CSS", "React"],
  },
  {
    id: "infra",
    category: "Data & Infrastructure",
    items: ["Pandas", "AWS", "Docker"],
  },
  {
    id: "design",
    category: "Design & Creative",
    items: ["Canva", "CapCut", "Adobe Express"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    realm: "bastion",
    heading: "Backend & Data Systems",
    items: [
      {
        name: "Express.js & Django Servers",
        detail:
          "RESTful APIs, authentication & session management, role permissions, pagination, and structured error handling.",
        level: "Backend",
      },
      {
        name: "Databases & Storage Buckets",
        detail:
          "PostgreSQL, MySQL, Firestore, and Supabase with relational modeling and media storage buckets.",
        level: "Persistence",
      },
      {
        name: "API Verification & Cloud",
        detail:
          "Postman and Requestly endpoint validation backed by AWS, Docker, and disciplined Git / GitHub workflows.",
        level: "Infrastructure",
      },
    ],
  },
  {
    realm: "automation",
    heading: "Workflow & Automation Pipelines",
    items: [
      {
        name: "n8n Orchestration",
        detail:
          "Multi-node automated workflows linking webhooks, file processing, repository scaffolding, and service APIs.",
        level: "25+ Pipelines",
      },
      {
        name: "Browser & Web Extraction",
        detail:
          "Selenium and Beautiful Soup scripts paired with Pandas to collect, normalize, and transform structured datasets.",
        level: "Automation",
      },
      {
        name: "Google Workspace & API Bridges",
        detail:
          "Google Apps Script and webhook bridges eliminating repetitive operational handoffs between services.",
        level: "Integration",
      },
    ],
  },
  {
    realm: "creative",
    heading: "Design, Writing & Creative Worlds",
    items: [
      {
        name: "Graphic & Brand Design",
        detail:
          "100+ posters, pamphlets, promotional graphics, and branding compositions crafted with Canva, CapCut, and Adobe Express.",
        level: "100+ Works",
      },
      {
        name: "Portfolio Architecture",
        detail:
          "10+ bespoke portfolio websites built to translate personal identity into deliberate, responsive experiences.",
        level: "10+ Shipped",
      },
      {
        name: "Writing, Scripts & Music",
        detail:
          "Storytelling, script writing, and musical experimentation running alongside software engineering.",
        level: "Creative",
      },
    ],
  },
];
