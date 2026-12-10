import { PROFILE } from "@/data/profile";

interface DeveloperCreditLinkProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Shared footer attribution linking directly to Mohammed Reyaan's LinkedIn profile.
 */
export function DeveloperCreditLink({
  tone = "dark",
  compact = false,
  className = "",
}: DeveloperCreditLinkProps) {
  const toneClasses =
    tone === "light"
      ? "text-[#474747] decoration-[#22201d]/30 hover:text-[#22201d] hover:decoration-[#22201d]"
      : "text-[#9AA7B0] decoration-[#b8a88a]/45 hover:text-[#b8a88a] hover:decoration-[#b8a88a]";

  return (
    <a
      href={PROFILE.linkedin}
      target="_blank"
      rel="me noopener noreferrer"
      className={`inline-flex items-center font-mono text-[11px] tracking-[0.06em] underline underline-offset-4 transition-colors ${
        compact ? "py-1.5" : "min-h-[44px] py-1"
      } ${toneClasses} ${className}`}
    >
      Developed by Mohammed Reyaan N
    </a>
  );
}
