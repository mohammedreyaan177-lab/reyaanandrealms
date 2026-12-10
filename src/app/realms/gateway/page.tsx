import { Mail, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { REALM_MAP } from "@/data/realms";
import { PROFILE } from "@/data/profile";
import { buildRealmMetadata } from "@/lib/seo";
import { RealmBreadcrumbSchema } from "@/components/seo/JsonLd";
import { RealmShell } from "@/components/layout/RealmShell";
import { ContactForm } from "@/components/realms/ContactForm";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { TextReveal } from "@/components/animations/TextReveal";
import { SwordSectionDivider } from "@/components/thorgal/SwordSectionDivider";

export const metadata = buildRealmMetadata({
  title: "The Gateway — Contact",
  description:
    "Contact Reyaan (Mohammed Reyaan / Mohammed Reyaan N) on reyaan.me for backend systems, automation workflows, or creative collaborations within 24 hours.",
  path: "/realms/gateway",
  ogKey: "gateway",
  imageAlt: "The Gateway — Contact Reyaan (Mohammed Reyaan N)",
  keywords: ["Contact Reyaan", "Contact Mohammed Reyaan", "Contact Mohammed Reyaan N", "Hire Backend Developer", "Automation Consultant"],
});

export default function GatewayRealmPage() {
  const realm = REALM_MAP.gateway;

  return (
    <RealmShell realm={realm}>
      <RealmBreadcrumbSchema realm={realm} />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="flex flex-col gap-y-2">
            <ThorgalBadge>Chapter 06 · Gateway</ThorgalBadge>
            <ThorgalBadge delay={0.15}>{PROFILE.availability}</ThorgalBadge>
          </div>
          <TextReveal
            as="h2"
            text="Let's build something."
            className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-[#22201d] sm:text-5xl"
          />
          <p className="text-sm leading-relaxed text-[#474747] sm:text-base">
            {PROFILE.contactCopy}
          </p>

          <div className="space-y-4 border-t border-[#22201d]/15 pt-5 text-sm">
            <div className="flex items-center gap-3 font-semibold text-[#22201d]">
              <Mail className="h-4 w-4 shrink-0 text-[#b8a88a]" />
              <a href={`mailto:${PROFILE.email}`} className="min-w-0 break-all hover:underline">
                {PROFILE.email}
              </a>
            </div>
            <div className="flex items-center gap-3 text-[#474747]">
              <MapPin className="h-4 w-4 shrink-0 text-[#b8a88a]" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-3 text-[#474747]">
              <Clock className="h-4 w-4 shrink-0 text-[#b8a88a]" />
              <span>Every inquiry receives a reply within 24 hours</span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#22201d]/25 bg-white/75 px-4 py-2 font-mono text-xs font-bold text-[#22201d] uppercase transition hover:border-[#22201d]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#22201d]/25 bg-white/75 px-4 py-2 font-mono text-xs font-bold text-[#22201d] uppercase transition hover:border-[#22201d]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://reyaan.me"
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#22201d]/25 bg-white/75 px-4 py-2 font-mono text-xs font-bold text-[#22201d] uppercase transition hover:border-[#22201d]"
              >
                <span>reyaan.me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <SwordSectionDivider />
        </div>

        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </RealmShell>
  );
}
