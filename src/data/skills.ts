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
      "50+ scripts, 50+ poetry pieces, and 25+ original compositions played by ear alongside experimental creative software.",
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

export interface TechDetail {
  capabilities: string[];
  role: string;
}

export const CATEGORY_SUMMARIES: Record<string, string> = {
  languages: "Core programming languages powering backends, scripts, and UI logic.",
  backend: "Server architectures, REST contracts, middleware, and access control.",
  database: "Relational schemas, realtime documents, and cloud asset storage.",
  automation: "Workflow orchestration, browser scripting, and HTML data extraction.",
  testing: "API collection verification, HTTP interception, and endpoint debugging.",
  frontend: "Semantic markup, token-driven styling, and interactive React UIs.",
  infra: "Tabular data transformation, cloud hosting, and containerized runtimes.",
  design: "Visual composition, promotional layouts, branding, and motion edits.",
};

export const TECH_DETAILS: Record<string, TechDetail> = {
  JavaScript: {
    capabilities: ["Full-Stack Web Apps", "REST APIs", "Interactive UIs"],
    role: "Primary language across Express.js backends, React interfaces, and API workflows.",
  },
  Python: {
    capabilities: ["Workflow Automation", "Data Processing", "Django Backends"],
    role: "Core scripting language for Django services, scraping pipelines, and Pandas transforms.",
  },
  Java: {
    capabilities: ["Core Computer Science", "Object-Oriented Systems"],
    role: "Object-oriented software engineering foundations and algorithmic problem solving.",
  },
  "Express.js": {
    capabilities: ["REST APIs", "Middleware & Auth", "Server Architecture"],
    role: "Lightweight Node.js server framework for structured APIs, routing, and auth guards.",
  },
  Django: {
    capabilities: ["Backend Services", "ORM & Admin Systems"],
    role: "Batteries-included Python web framework for relational models and rapid server delivery.",
  },
  "REST APIs": {
    capabilities: ["Service Integrations", "Client-Server Contracts"],
    role: "Clean HTTP endpoint design, request validation, pagination, and structured error envelopes.",
  },
  Authentication: {
    capabilities: ["User Accounts", "Session & Token Guards"],
    role: "Protected routes, session verification, and role-based permission boundaries.",
  },
  PostgreSQL: {
    capabilities: ["Relational Schemas", "Structured Persistence"],
    role: "Primary relational datastore for normalized tables, constraints, and indexed queries.",
  },
  MySQL: {
    capabilities: ["Relational Data Modeling"],
    role: "Structured SQL database design for transactional backend applications.",
  },
  Firestore: {
    capabilities: ["Realtime Document Storage"],
    role: "NoSQL document collections synchronized directly with dynamic client views.",
  },
  Supabase: {
    capabilities: ["Managed Postgres", "Auth & APIs"],
    role: "Unified managed PostgreSQL, authentication, and instant data APIs.",
  },
  "Supabase Storage / Buckets": {
    capabilities: ["Media & File Asset Buckets"],
    role: "Structured cloud object buckets for user uploads, media assets, and secure access.",
  },
  n8n: {
    capabilities: ["Multi-Node Orchestration", "25+ Automation Pipelines"],
    role: "Node-based automation orchestrating webhooks, file flows, and multi-service triggers.",
  },
  Selenium: {
    capabilities: ["Browser Automation", "UI Flow Scripting"],
    role: "Automated headless browser navigation, form interaction, and workflow testing.",
  },
  "Beautiful Soup": {
    capabilities: ["HTML Parsing", "Structured Web Extraction"],
    role: "Targeted DOM parsing and extraction pipelines feeding clean downstream datasets.",
  },
  "Google Apps Script": {
    capabilities: ["Workspace Automation", "Sheet & Mail Triggers"],
    role: "Automated spreadsheet, email, and Google Workspace operational bridges.",
  },
  Postman: {
    capabilities: ["Endpoint Verification", "Collection Testing"],
    role: "API request authoring, environment variables, and payload validation.",
  },
  Requestly: {
    capabilities: ["HTTP Interception", "API Mocking & Debugging"],
    role: "Live HTTP rule interception, mock responses, and header/API debugging.",
  },
  HTML: {
    capabilities: ["Semantic Markup", "Accessible Document Structure"],
    role: "Meaningful document landmarks, metadata, and accessible semantic structure.",
  },
  CSS: {
    capabilities: ["Responsive Layouts", "Design Token Systems"],
    role: "Responsive grid systems, typography scale, and deliberate visual polish.",
  },
  React: {
    capabilities: ["Component Architectures", "Interactive Interfaces"],
    role: "Modular client interfaces, stateful flows, and responsive interactive experiences.",
  },
  Pandas: {
    capabilities: ["Tabular Data Cleaning", "Dataset Transformation"],
    role: "Programmatic cleanup, normalization, and restructuring of extracted datasets.",
  },
  AWS: {
    capabilities: ["Cloud Hosting & Storage"],
    role: "Cloud deployment infrastructure and scalable storage services.",
  },
  Docker: {
    capabilities: ["Reproducible Containers", "Service Isolation"],
    role: "Consistent containerized environments across development and deployment.",
  },
  Canva: {
    capabilities: ["Posters, Pamphlets & Branding"],
    role: "Rapid brand compositions across 100+ posters, pamphlets, and promotional graphics.",
  },
  CapCut: {
    capabilities: ["Video & Motion Edits"],
    role: "Short-form pacing, rhythmic transitions, and promotional video storytelling.",
  },
  "Adobe Express": {
    capabilities: ["Promotional Graphics & Visuals"],
    role: "High-contrast typography layouts, campaign cards, and social visual assets.",
  },
};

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
        name: "Scripts, Poetry & Music by Ear",
        detail:
          "50+ scripts, 50+ poems and lyrical works, and 25+ original musical compositions — paired with playing melodies and harmonies directly by ear.",
        level: "50+ / 25+ Works",
      },
    ],
  },
];
