import Link from "next/link";
import { REALMS } from "@/data/realms";
import { DiamondMark, ReyaanCrest } from "@/components/ui/Ornaments";
import { DeveloperCreditLink } from "@/components/layout/DeveloperCreditLink";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#efeeed] px-5 py-16 text-center text-[#22201d] sm:px-6 sm:py-20">
      <ReyaanCrest className="h-10 w-10 text-[#22201d]" />
      <p className="mt-6 font-mono text-xs font-bold tracking-[0.26em] text-[#9e8b6e] uppercase">
        Error 404 · Uncharted Path
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight uppercase sm:text-6xl">
        Realm Not Found
      </h1>
      <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[#474747] sm:text-base">
        The passage you requested does not exist on reyaan.me. Return to the main threshold or enter one of the Six Realms below.
      </p>

      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm bg-[#22201d] px-7 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-[#efeeed] uppercase transition hover:bg-black"
        >
          <DiamondMark className="h-2.5 w-2 text-[#b8a88a]" />
          <span>Return to Threshold</span>
        </Link>
      </div>

      <nav
        aria-label="Available Realms"
        className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-3 border-t border-[#22201d]/15 pt-8 sm:grid-cols-2 md:grid-cols-3"
      >
        {REALMS.map((realm) => (
          <Link
            key={realm.id}
            href={realm.href}
            className="flex items-center justify-between border border-[#22201d]/15 bg-white/70 px-4 py-3 text-left transition hover:border-[#22201d]"
          >
            <div>
              <span className="font-mono text-[10px] font-bold text-[#9e8b6e]">
                {realm.number}
              </span>
              <div className="font-display text-sm font-bold text-[#22201d]">
                {realm.title}
              </div>
            </div>
            <DiamondMark className="h-2.5 w-2 text-[#b8a88a]" />
          </Link>
        ))}
      </nav>

      <footer className="mt-10 border-t border-[#22201d]/15 pt-6">
        <DeveloperCreditLink tone="light" />
      </footer>
    </div>
  );
}
