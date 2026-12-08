"use client";

import { useEffect } from "react";
import Link from "next/link";
import { REALMS } from "@/data/realms";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";

interface HamburgerDrawerProps {
  open: boolean;
  onClose: () => void;
  activePath: string;
}

/**
 * Left slide-in drawer adapted from thorgal.com's HamburgerMenu.astro:
 * - Overflow-safe sizing & word-wrapping so long titles like
 *   "03 AUTOMATION SANCTUARY" stay cleanly inside the drawer bounds.
 * - 700ms slide + 35ms per-char split reveal in overflow-y-clip.
 */
export function HamburgerDrawer({
  open,
  onClose,
  activePath,
}: HamburgerDrawerProps) {
  const { navigateWithBrush } = useBrushTransition();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label?: string
  ) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    onClose();
    navigateWithBrush(href, { label });
  };

  return (
    <div
      aria-hidden={!open}
      className={open ? "pointer-events-auto" : "pointer-events-none"}
    >
      {/* Backdrop */}
      <div
        id="menu-overlay"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/65 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:duration-0 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Left Sliding Drawer */}
      <div
        id="menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Realms Navigation Drawer"
        className={`fixed top-0 left-0 z-[61] flex h-dvh w-full max-w-full flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#1A1A1A] px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#efeeed] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:duration-0 sm:px-12 sm:py-8 md:max-w-[580px] md:rounded-tr-lg md:rounded-br-lg ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <button
            id="menu-close"
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-x-2.5 text-xs font-semibold tracking-[0.18em] text-[#efeeed] uppercase transition-opacity hover:opacity-75"
          >
            <svg
              width="24"
              height="13"
              viewBox="0 0 24 13"
              fill="none"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.4229 8.35449C12.3401 7.51155 12.3401 4.56267 14.4229 3.71973L23.6124 0L23.9874 0.927734L14.7979 4.64648C13.5482 5.15225 13.5482 6.92197 14.7979 7.42773L23.9874 11.1465L23.7999 11.6104L23.6124 12.0732L14.4229 8.35449ZM9.27148 8.3418C11.3148 7.48418 11.3148 4.58903 9.27148 3.73145L0.386719 0.00292969L0 0.924805L8.88477 4.6543C10.1104 5.16898 10.1104 6.90529 8.88477 7.41992L0 11.1494L0.386719 12.0713L9.27148 8.3418Z"
                fill="currentColor"
              />
            </svg>
            <span>Close</span>
          </button>

          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            className="text-xs tracking-[0.18em] text-[#838383] uppercase transition-colors hover:text-[#efeeed]"
          >
            00 · Threshold
          </Link>
        </div>

        <nav className="my-auto py-4 font-display text-xl min-[380px]:text-2xl sm:py-8 sm:text-3xl lg:text-[2rem]">
          <ul className="space-y-3 font-bold sm:space-y-4 lg:space-y-6">
            {REALMS.map((realm) => {
              const isActive = activePath.startsWith(realm.href);
              const words = realm.title.split(" ");
              let charOffset = 0;

              return (
                <li key={realm.id}>
                  <Link
                    href={realm.href}
                    onClick={(e) =>
                      handleLinkClick(
                        e,
                        realm.href,
                        `Realm ${realm.number} · ${realm.title}`
                      )
                    }
                    className={`group flex min-h-[44px] items-baseline gap-x-4 py-1 leading-[1.12] tracking-[-0.02em] uppercase transition-colors hover:text-[#efeeed] sm:gap-x-5 sm:py-0 ${
                      isActive ? "text-[#efeeed]" : "text-[#838383]"
                    }`}
                  >
                    <span className="shrink-0 font-sans text-xs font-semibold tracking-normal text-[#b8a88a]">
                      {realm.number}
                    </span>

                    {/* Word-wrapped split characters so no title ever clips outside the drawer */}
                    <span className="flex flex-wrap gap-x-[0.28em]">
                      {words.map((word, wIdx) => {
                        const chars = Array.from(word);
                        const wordStart = charOffset;
                        charOffset += chars.length + 1;
                        return (
                          <span
                            key={`${word}-${wIdx}`}
                            className="inline-flex overflow-y-clip whitespace-nowrap"
                          >
                            {chars.map((char, cIdx) => (
                              <span
                                key={cIdx}
                                style={{
                                  transitionDelay: open
                                    ? `${(wordStart + cIdx) * 24}ms`
                                    : "0ms",
                                }}
                                className={`inline-block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:duration-0 motion-reduce:delay-0 ${
                                  open ? "translate-y-0" : "translate-y-full"
                                }`}
                              >
                                {char}
                              </span>
                            ))}
                          </span>
                        );
                      })}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs tracking-[0.16em] text-[#838383] uppercase">
          <span>REYAAN · Six Realms</span>
          <span>Scroll to Navigate</span>
        </div>
      </div>
    </div>
  );
}
