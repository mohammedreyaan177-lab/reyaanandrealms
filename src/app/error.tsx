"use client";

import Link from "next/link";
import { DeveloperCreditLink } from "@/components/layout/DeveloperCreditLink";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#0C1014] px-6 text-center text-[#E4EAEE]">
      <p className="text-xs tracking-[0.24em] text-[#C99D5A] uppercase">
        Realm Disruption
      </p>
      <h1 className="mt-3 font-display text-3xl tracking-wide sm:text-4xl">
        Unable to load this passage
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#9AA7B0]">
        {error.message || "An unexpected error occurred while rendering this realm."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[#C99D5A] bg-[#C99D5A]/15 px-6 py-2.5 text-xs tracking-[0.18em] text-[#E4EAEE] uppercase transition hover:bg-[#C99D5A] hover:text-[#0C1014]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-6 py-2.5 text-xs tracking-[0.18em] text-[#C8D1D6] uppercase transition hover:border-white/40"
        >
          Return Home
        </Link>
      </div>

      <footer className="mt-10 border-t border-white/10 pt-5">
        <DeveloperCreditLink />
      </footer>
    </div>
  );
}
