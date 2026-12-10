import { Workflow, Cpu, GitBranch } from "lucide-react";
import { REALM_MAP } from "@/data/realms";
import { SKILL_GROUPS } from "@/data/skills";
import { buildRealmMetadata } from "@/lib/seo";
import { RealmBreadcrumbSchema } from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { TextReveal } from "@/components/animations/TextReveal";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { SwordSectionDivider } from "@/components/thorgal/SwordSectionDivider";
import { WorkflowPipelineSvg } from "@/components/thorgal/WorkflowPipelineSvg";
import { DiamondMark } from "@/components/ui/Ornaments";

export const metadata = buildRealmMetadata({
  title: "Automation Sanctuary — n8n & Workflows",
  description:
    "25+ workflow automation pipelines by Reyaan (Mohammed Reyaan N) built with n8n, Selenium, Beautiful Soup, Python & Google Apps Script on reyaan.me.",
  path: "/realms/automation",
  ogKey: "automation",
  imageAlt: "Automation Sanctuary — Workflow engineering and scripting by Reyaan (Mohammed Reyaan N)",
  keywords: ["n8n", "Selenium", "Beautiful Soup", "Google Apps Script", "Workflow Automation"],
});

const AUTO_ICONS = [Workflow, Cpu, GitBranch];

const AUTOMATION_CAPABILITIES = [
  "Webhook triggers & multi-step n8n workflows",
  "Browser automation with Selenium",
  "HTML parsing & scraping with Beautiful Soup",
  "Workspace & spreadsheet automation via Google Apps Script",
  "Cross-API synchronization & automated Git workflows",
  "Structured data cleaning & transformation with Pandas",
];

export default function AutomationRealmPage() {
  const realm = REALM_MAP.automation;
  const autoGroup = SKILL_GROUPS.find((g) => g.realm === "automation");

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      <div className="space-y-20">
        {/* Section 1: 3-Column Editorial Split + Live BUILD -> AUTOMATE -> SHIP Pipeline */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-col gap-y-2">
              <ThorgalBadge>25+ Automation Pipelines</ThorgalBadge>
              <ThorgalBadge delay={0.15}>n8n · Python · Apps Script</ThorgalBadge>
            </div>
            <TextReveal
              as="h2"
              text="Connecting Services & Removing Manual Friction"
              className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#22201d] sm:text-4xl"
            />
            <p className="text-sm leading-relaxed text-[#474747]">
              Turning multi-step developer workflows, web extraction, and cross-API synchronization into repeatable, zero-touch pipelines.
            </p>
            <WorkflowPipelineSvg />
          </div>

          <div className="lg:col-span-1">
            <SwordSectionDivider />
          </div>

          <div className="divide-y divide-[#22201d]/15 border-y border-[#22201d]/15 lg:col-span-6">
            {autoGroup?.items.map((item, idx) => {
              const Icon = AUTO_ICONS[idx % AUTO_ICONS.length];
              return (
                <div key={item.name} className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-[#22201d]" />
                      <h3 className="font-display text-xl font-bold tracking-wide text-[#22201d]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="bg-[#e5e5e5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#22201d] uppercase">
                      {item.level}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#474747]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Automation Capabilities Matrix (no projects mentioned outside Archives) */}
        <section className="border-t border-[#22201d]/15 pt-16">
          <div className="border border-[#22201d]/15 bg-white/70 p-5 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <ThorgalBadge>Core Automation Practice</ThorgalBadge>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#22201d] sm:text-3xl">
                  From Repetitive Steps to Single Triggers
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["n8n", "Selenium", "Beautiful Soup", "Google Apps Script"].map(
                  (tool) => (
                    <span
                      key={tool}
                      className="bg-[#e5e5e5] px-3 py-1 font-mono text-xs font-bold text-[#22201d]"
                    >
                      {tool}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {AUTOMATION_CAPABILITIES.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-3 border border-[#22201d]/15 bg-[#efeeed] px-4 py-3 font-mono text-xs text-[#22201d]"
                >
                  <DiamondMark className="h-2.5 w-2 shrink-0 text-[#b8a88a]" />
                  <span>
                    0{idx + 1} · {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </RealmShell>
  );
}
