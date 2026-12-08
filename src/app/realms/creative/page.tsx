import { Sparkles, Eye, Compass } from "lucide-react";
import { REALM_MAP } from "@/data/realms";
import { SKILL_GROUPS } from "@/data/skills";
import { buildRealmMetadata } from "@/lib/seo";
import { RealmBreadcrumbSchema } from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { CreativePracticeSection } from "@/components/realms/CreativePracticeSection";
import { SwordSectionDivider } from "@/components/thorgal/SwordSectionDivider";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { TextReveal } from "@/components/animations/TextReveal";

export const metadata = buildRealmMetadata({
  title: "Creative Wilds — Design, 50+ Scripts, 50+ Poetry & 25+ Music",
  description:
    "100+ graphic design products, 50+ scripts, 50+ poems, and 25+ original musical compositions played by ear by Mohammed Reyaan on reyaan.me.",
  path: "/realms/creative",
  ogKey: "creative",
  imageAlt: "Creative Wilds — Visual design, 50+ scripts, 50+ poetry, and 25+ original compositions",
  keywords: [
    "Graphic Design",
    "Script Writing",
    "Poetry",
    "Music Composition",
    "Playing by Ear",
    "Canva",
    "CapCut",
    "Adobe Express",
  ],
});

const CREATIVE_ICONS = [Sparkles, Eye, Compass];

export default function CreativeRealmPage() {
  const realm = REALM_MAP.creative;
  const creativeGroup = SKILL_GROUPS.find((g) => g.realm === "creative");

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      <div className="space-y-20">
        {/* Section 1: 3-Column Editorial Split matching thorgal.com/auteurs */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-col gap-y-2">
              <ThorgalBadge>100+ Design Products</ThorgalBadge>
              <ThorgalBadge delay={0.15}>10+ Portfolio Websites</ThorgalBadge>
            </div>
            <TextReveal
              as="h2"
              text={creativeGroup?.heading ?? "Design, Writing & Creative Worlds"}
              className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#22201d] sm:text-4xl"
            />
            <p className="text-sm leading-relaxed text-[#474747]">
              Over 100 graphic design works alongside 50+ scripts, 50+ poems, and 25+ original musical compositions played by ear — running in parallel with software engineering.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Canva",
                "CapCut",
                "Adobe Express",
                "50+ Scripts",
                "50+ Poetry",
                "25+ Music",
                "Playing by Ear",
              ].map((tool) => (
                <span
                  key={tool}
                  className="bg-[#e5e5e5] px-3 py-1 font-mono text-xs font-bold text-[#22201d]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <SwordSectionDivider />
          </div>

          <div className="divide-y divide-[#22201d]/15 border-y border-[#22201d]/15 lg:col-span-6">
            {creativeGroup?.items.map((item, idx) => {
              const Icon = CREATIVE_ICONS[idx % CREATIVE_ICONS.length];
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

        <CreativePracticeSection />
      </div>
    </RealmShell>
  );
}
