"use client";

import { useState } from "react";
import { REALMS } from "@/data/realms";
import { DISCIPLINES } from "@/data/skills";
import { DISCIPLINE_ASSETS } from "@/data/image-manifest";
import { TiltCoverCard } from "@/components/thorgal/TiltCoverCard";
import { DiamondMark } from "@/components/ui/Ornaments";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";

const DISCIPLINE_TABS = [
  { id: "all", label: "All Disciplines" },
  { id: "engineering", label: "Engineering" },
  { id: "creative", label: "Design & Creative" },
];

export function OriginDisciplinesGrid() {
  const [tab, setTab] = useState("all");
  const { navigateWithBrush } = useBrushTransition();

  const filtered = DISCIPLINES.filter((d) => {
    if (tab === "all") return true;
    if (tab === "engineering") return d.index === "01" || d.index === "02";
    return d.index === "03" || d.index === "04";
  });

  return (
    <section className="mt-20 space-y-8 border-t border-[#22201d]/15 pt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-[#474747] uppercase">
            Four Disciplines, One Practice
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#22201d] sm:text-4xl">
            Realms of Craft
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter disciplines"
          className="flex w-full flex-wrap items-center gap-x-1 gap-y-0.5 border-b border-[#22201d]/15 sm:inline-flex sm:w-auto sm:flex-nowrap"
        >
          {DISCIPLINE_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center border-b-2 px-2.5 py-2 text-[11px] font-bold tracking-[0.08em] whitespace-nowrap uppercase transition-colors sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
                  active
                    ? "border-[#22201d] text-[#22201d]"
                    : "border-transparent text-[#8c8b89] hover:text-[#22201d]"
                }`}
              >
                <DiamondMark className="mr-1.5 h-2 w-2 shrink-0 sm:mr-2" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const realm = REALMS.find((r) => r.id === item.realm) ?? REALMS[0];
          const asset = DISCIPLINE_ASSETS[item.index];
          return (
            <div key={item.index} className="mx-auto w-full max-w-[320px] sm:max-w-none">
              <TiltCoverCard
                variant="character"
                badge={`Discipline ${item.index}`}
                title={item.name}
                subtitle={item.focus.slice(0, 3).join(" · ")}
                imageSrc={asset.src}
                imageAlt={asset.alt}
                imagePosition={asset.objectPosition}
                ctaLabel={`Enter ${realm.title}`}
                onClick={() => navigateWithBrush(realm.href)}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
