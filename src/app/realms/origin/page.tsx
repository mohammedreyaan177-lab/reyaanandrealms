import { REALM_MAP } from "@/data/realms";
import { PROFILE } from "@/data/profile";
import { buildRealmMetadata } from "@/lib/seo";
import { RealmBreadcrumbSchema } from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { TextReveal } from "@/components/animations/TextReveal";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { SwordSectionDivider } from "@/components/thorgal/SwordSectionDivider";
import { OriginDisciplinesGrid } from "@/components/realms/OriginDisciplinesGrid";
import { DiamondMark } from "@/components/ui/Ornaments";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = buildRealmMetadata({
  title: "The Origin — About & Disciplines",
  description:
    "About Reyaan (Mohammed Reyaan / Mohammed Reyaan N), B.E. CSE student building backend APIs, 25+ automation pipelines, 10+ portfolios & 100+ design works.",
  path: "/realms/origin",
  ogKey: "origin",
  imageAlt: "The Origin — Engineering craft and disciplines by Reyaan (Mohammed Reyaan N)",
  keywords: ["About Reyaan", "About Mohammed Reyaan", "About Mohammed Reyaan N", "Computer Science", "Engineering Philosophy"],
});

export default function OriginRealmPage() {
  const realm = REALM_MAP.origin;

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      {/* Section 1: Exact thorgal.com 3-Column Editorial Split with Vertical Spear Divider */}
      <section className="space-y-10">
        <div className="max-w-3xl">
          <div className="mb-4 flex flex-col gap-y-2">
            <ThorgalBadge>Chapter 01 · Origin</ThorgalBadge>
            <ThorgalBadge delay={0.15}>{PROFILE.education}</ThorgalBadge>
          </div>
          <TextReveal
            as="h2"
            text={PROFILE.originStatement}
            className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-[#22201d] sm:text-4xl lg:text-5xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 pt-4 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Mantra & Verified Practice Metrics */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#22201d]/15 bg-white/70 p-5 sm:p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#474747] uppercase">
                The Short Version
              </p>
              <p className="mt-3 font-display text-xl font-bold tracking-wide text-[#22201d] sm:text-2xl">
                {PROFILE.mantra}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#22201d]/15 bg-white/55 p-3.5 sm:p-4"
                >
                  <div className="font-display text-2xl font-bold text-[#22201d] sm:text-3xl">
                    {stat.count}
                  </div>
                  <div className="mt-1 font-sans text-[11px] font-bold tracking-wide text-[#474747] uppercase sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Column: Animated Spear Divider */}
          <div className="lg:col-span-1">
            <SwordSectionDivider />
          </div>

          {/* Right Column: Exact reyaan.me Bio + Drop Cap + Exploring Chips */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-5 text-base leading-[1.8] text-[#474747]">
              {PROFILE.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-[0.85] first-letter:font-bold first-letter:text-[#22201d]"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[#22201d]/15 pt-5">
              <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#474747] uppercase">
                Exploring
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.exploring.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-1.5 bg-[#e5e5e5] px-3 py-1.5 font-sans text-xs font-bold text-[#22201d]"
                  >
                    <DiamondMark className="h-2 w-2 text-[#b8a88a]" />
                    <span>{topic}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-[#22201d]/15 pt-5 text-xs font-bold tracking-[0.12em] uppercase">
              <Link
                href="/realms/archives"
                className="inline-flex items-center gap-1.5 text-[#22201d] underline underline-offset-4 hover:text-black"
              >
                <span>Explore Selected Works in The Archives</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#474747] hover:text-[#22201d]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#474747] hover:text-[#22201d]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: thorgal.com starwind-tabs + Double-Framed Tilt Cards */}
      <OriginDisciplinesGrid />
    </RealmShell>
  );
}
