import { Server, Database, ShieldCheck } from "lucide-react";
import { REALM_MAP } from "@/data/realms";
import { SKILL_GROUPS } from "@/data/skills";
import { buildRealmMetadata } from "@/lib/seo";
import { RealmBreadcrumbSchema } from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { TextReveal } from "@/components/animations/TextReveal";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { SwordSectionDivider } from "@/components/thorgal/SwordSectionDivider";
import { TechConstellation } from "@/components/thorgal/TechConstellation";
import { DiamondMark } from "@/components/ui/Ornaments";

export const metadata = buildRealmMetadata({
  title: "The Bastion — Backend & Data Systems",
  description:
    "Backend architecture by Reyaan (Mohammed Reyaan N): Express.js, Django, REST APIs, PostgreSQL, MySQL, Firestore, Supabase, AWS & Docker on reyaan.me.",
  path: "/realms/bastion",
  ogKey: "bastion",
  imageAlt: "The Bastion — Backend architecture and systems stack by Reyaan (Mohammed Reyaan N)",
  keywords: ["Express.js", "Django", "PostgreSQL", "Supabase", "REST APIs", "Docker", "AWS"],
});

const BASTION_ICONS = [Server, Database, ShieldCheck];

export default function BastionRealmPage() {
  const realm = REALM_MAP.bastion;
  const bastionGroup = SKILL_GROUPS.find((g) => g.realm === "bastion");

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      <div className="space-y-20">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-col gap-y-2">
              <ThorgalBadge>Backend Development</ThorgalBadge>
              <ThorgalBadge delay={0.15}>Server Architecture</ThorgalBadge>
            </div>
            <TextReveal
              as="h2"
              text={bastionGroup?.heading ?? "Backend & Data Systems"}
              className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#22201d] sm:text-4xl"
            />
            <p className="text-sm leading-relaxed text-[#474747]">
              Designing Express.js &amp; Django REST APIs, authentication layers, relational and document persistence, and object storage buckets verified with Postman &amp; Requestly.
            </p>
            <div className="border border-[#22201d]/15 bg-white/60 p-5">
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#474747] uppercase">
                Architectural Focus
              </p>
              <p className="mt-2 font-display text-xl font-bold text-[#22201d]">
                Schema to Storage
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#474747]">
                Clean request validation, role-based access control, relational queries, cloud buckets, and containerized deployments.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <SwordSectionDivider />
          </div>

          <div className="divide-y divide-[#22201d]/15 border-y border-[#22201d]/15 lg:col-span-6">
            {bastionGroup?.items.map((item, idx) => {
              const Icon = BASTION_ICONS[idx % BASTION_ICONS.length];
              return (
                <div key={item.name} className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-[#22201d]" />
                      <h3 className="font-display text-xl font-bold tracking-wide text-[#22201d]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-[#e5e5e5] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#22201d] uppercase">
                      <DiamondMark className="h-2 w-2 text-[#b8a88a]" />
                      <span>{item.level}</span>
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

        <section className="space-y-6 border-t border-[#22201d]/15 pt-16">
          <div>
            <ThorgalBadge>Systems Architecture</ThorgalBadge>
            <TextReveal
              as="h2"
              text="The Technology Constellation"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-[#22201d] sm:text-4xl"
            />
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#474747]">
              Every technology is a node in one working system. Select any category or node below to inspect its role across backend, automation, and design.
            </p>
          </div>
          <TechConstellation />
        </section>
      </div>
    </RealmShell>
  );
}

