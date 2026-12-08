import type { ProjectItem } from "@/types/realm";

/**
 * Uniform Nordic-tech architectural cover plates for all 6 projects in The Archives.
 * All plates share the exact same #0D1318 obsidian slate surface, subtle drafting grid,
 * #b8a88a antique gold & #7FA6C2 Nordic blue line weights, while varying in structural geometry.
 */
export function ProjectCoverArt({
  projectId,
  variant = "card",
  idSuffix = "",
}: {
  projectId: ProjectItem["id"];
  variant?: "card" | "banner";
  idSuffix?: string;
}) {
  const isBanner = variant === "banner";
  const viewBox = isBanner ? "0 0 900 320" : "0 0 400 590";
  const cx = isBanner ? 450 : 200;
  const cy = isBanner ? 160 : 190;
  const patternId = `grid-${projectId}-${variant}${idSuffix ? `-${idSuffix}` : ""}`;

  return (
    <div
      aria-hidden="true"
      className="relative size-full overflow-hidden bg-[#0D1318]"
    >
      {/* Unified Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(127,166,194,0.16)_0%,rgba(184,168,138,0.08)_38%,rgba(10,14,18,0.96)_100%)]" />

      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="relative z-10 size-full"
      >
        <defs>
          <pattern
            id={patternId}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="#7FA6C2"
              strokeWidth="0.45"
              strokeOpacity="0.16"
            />
          </pattern>
        </defs>

        {/* Shared Architectural Backdrop Grid */}
        <rect
          width={isBanner ? 900 : 400}
          height={isBanner ? 320 : 590}
          fill={`url(#${patternId})`}
        />

        {/* Shared Inner Blueprint Frame */}
        <rect
          x="16"
          y="16"
          width={isBanner ? 868 : 368}
          height={isBanner ? 288 : 558}
          stroke="#b8a88a"
          strokeWidth="0.75"
          strokeOpacity="0.22"
        />

        {/* Shared Corner Alignment Ticks */}
        <path
          d={`M16 34 V16 H34 M${isBanner ? 866 : 366} 16 H${
            isBanner ? 884 : 384
          } V34 M16 ${isBanner ? 286 : 556} V${
            isBanner ? 304 : 574
          } H34 M${isBanner ? 866 : 366} ${isBanner ? 304 : 574} H${
            isBanner ? 884 : 384
          } V${isBanner ? 286 : 556}`}
          stroke="#b8a88a"
          strokeWidth="1.25"
          strokeOpacity="0.5"
        />

        {/* Unique Project Structural Geometry */}
        {projectId === "communa" && (
          /* P.01 Communa: Dual-Mode Preference Rings & Social Graph Nodes */
          <g transform={`translate(${cx}, ${cy})`}>
            <circle
              r="118"
              stroke="#7FA6C2"
              strokeWidth="1"
              strokeDasharray="4 6"
              strokeOpacity="0.45"
            />
            <circle
              cx="-42"
              cy="0"
              r="64"
              stroke="#b8a88a"
              strokeWidth="1.4"
              strokeOpacity="0.8"
            />
            <circle
              cx="42"
              cy="0"
              r="64"
              stroke="#7FA6C2"
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            {/* Interconnected User Preference Nodes */}
            <line
              x1="-86"
              y1="-52"
              x2="0"
              y2="0"
              stroke="#efeeed"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="86"
              y1="-52"
              x2="0"
              y2="0"
              stroke="#efeeed"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="-74"
              y1="62"
              x2="74"
              y2="62"
              stroke="#b8a88a"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="10" fill="#0D1318" stroke="#efeeed" strokeWidth="1.8" />
            <circle cx="-42" cy="0" r="4.5" fill="#b8a88a" />
            <circle cx="42" cy="0" r="4.5" fill="#7FA6C2" />
            <circle cx="-86" cy="-52" r="4" fill="#b8a88a" />
            <circle cx="86" cy="-52" r="4" fill="#7FA6C2" />
            <circle cx="-74" cy="62" r="4" fill="#b8a88a" />
            <circle cx="74" cy="62" r="4" fill="#7FA6C2" />
          </g>
        )}

        {projectId === "mo-kong" && (
          /* P.02 Mo-Kong: Mood-Based Cinema Aperture & Spectrum Prism */
          <g transform={`translate(${cx}, ${cy})`}>
            <circle
              r="116"
              stroke="#b8a88a"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
            <circle
              r="84"
              stroke="#7FA6C2"
              strokeWidth="1"
              strokeDasharray="8 6"
              strokeOpacity="0.6"
            />
            <polygon
              points="0,-102 88,52 -88,52"
              stroke="#b8a88a"
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
            <polygon
              points="0,102 88,-52 -88,-52"
              stroke="#7FA6C2"
              strokeWidth="1.1"
              strokeOpacity="0.55"
            />
            {/* Reel sprocket nodes */}
            {[-90, -30, 30, 90, 150, 210].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Math.cos(rad) * 116}
                  cy={Math.sin(rad) * 116}
                  r="4.5"
                  fill="#0D1318"
                  stroke="#b8a88a"
                  strokeWidth="1.4"
                />
              );
            })}
            <circle cx="0" cy="0" r="22" stroke="#efeeed" strokeWidth="1.4" strokeOpacity="0.8" />
            <polygon points="-6,-9 11,0 -6,9" fill="#b8a88a" />
          </g>
        )}

        {projectId === "the-ai-ecosystem" && (
          /* P.03 TheAiEcosystem: Unified Hexagonal AI Hub & Orbital Modules */
          <g transform={`translate(${cx}, ${cy})`}>
            <circle
              r="122"
              stroke="#7FA6C2"
              strokeWidth="0.9"
              strokeDasharray="3 5"
              strokeOpacity="0.45"
            />
            <polygon
              points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27"
              fill="#15202A"
              stroke="#b8a88a"
              strokeWidth="1.8"
            />
            <polygon
              points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14"
              stroke="#efeeed"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const ix = Math.cos(rad) * 54;
              const iy = Math.sin(rad) * 54;
              const ox = Math.cos(rad) * 108;
              const oy = Math.sin(rad) * 108;
              return (
                <g key={deg}>
                  <line
                    x1={ix}
                    y1={iy}
                    x2={ox}
                    y2={oy}
                    stroke="#7FA6C2"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />
                  <rect
                    x={ox - 12}
                    y={oy - 12}
                    width="24"
                    height="24"
                    rx="3"
                    fill="#0D1318"
                    stroke="#b8a88a"
                    strokeWidth="1.3"
                  />
                  <circle cx={ox} cy={oy} r="3" fill="#efeeed" />
                </g>
              );
            })}
            <circle cx="0" cy="0" r="6" fill="#b8a88a" />
          </g>
        )}

        {projectId === "coldgit" && (
          /* P.04 ColdGit V1: ZIP Archive Cube -> Generated Files -> Git Commit Graph */
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Isometric Archive Cube at Top */}
            <polygon
              points="0,-112 48,-84 0,-56 -48,-84"
              stroke="#b8a88a"
              strokeWidth="1.5"
              fill="#15202A"
            />
            <polygon
              points="-48,-84 0,-56 0,-6 -48,-34"
              stroke="#b8a88a"
              strokeWidth="1.3"
              strokeOpacity="0.7"
            />
            <polygon
              points="48,-84 0,-56 0,-6 48,-34"
              stroke="#7FA6C2"
              strokeWidth="1.3"
              strokeOpacity="0.8"
            />
            {/* Three Automated Artifact Branches (README / .env / .gitignore) */}
            <path
              d="M0,-6 V42 M0,16 L-76,42 V78 M0,16 L76,42 V78"
              stroke="#7FA6C2"
              strokeWidth="1.4"
              strokeOpacity="0.8"
            />
            {/* Merged Commit & Push Monolith */}
            <path
              d="M-76,78 L0,108 L76,78 M0,42 V122"
              stroke="#b8a88a"
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            <rect x="-92" y="42" width="32" height="36" fill="#0D1318" stroke="#b8a88a" strokeWidth="1.2" />
            <rect x="-16" y="42" width="32" height="36" fill="#0D1318" stroke="#efeeed" strokeWidth="1.4" />
            <rect x="60" y="42" width="32" height="36" fill="#0D1318" stroke="#7FA6C2" strokeWidth="1.2" />
            <circle cx="0" cy="122" r="8" fill="#b8a88a" stroke="#efeeed" strokeWidth="1.5" />
          </g>
        )}

        {projectId === "voiceql" && (
          /* P.05 VoiceQL: Acoustic Soundwave Transforming into Structured SQL Lattice */
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Top Acoustic Waveform Bars */}
            {[-72, -54, -36, -18, 0, 18, 36, 54, 72].map((x, idx) => {
              const h = [18, 34, 58, 42, 74, 48, 62, 30, 20][idx];
              return (
                <line
                  key={x}
                  x1={x}
                  y1={-70 - h / 2}
                  x2={x}
                  y2={-70 + h / 2}
                  stroke="#b8a88a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              );
            })}
            {/* Translation Funnel Prism */}
            <polygon
              points="-86,-20 86,-20 34,26 -34,26"
              stroke="#7FA6C2"
              strokeWidth="1.3"
              strokeOpacity="0.7"
              fill="#15202A"
              fillOpacity="0.55"
            />
            {/* Bottom Relational SQL Table Grid */}
            <rect
              x="-88"
              y="44"
              width="176"
              height="74"
              rx="3"
              fill="#0D1318"
              stroke="#b8a88a"
              strokeWidth="1.4"
            />
            <line x1="-88" y1="68" x2="88" y2="68" stroke="#b8a88a" strokeOpacity="0.6" />
            <line x1="-88" y1="93" x2="88" y2="93" stroke="#7FA6C2" strokeOpacity="0.35" />
            <line x1="-26" y1="44" x2="-26" y2="118" stroke="#7FA6C2" strokeOpacity="0.45" />
            <line x1="34" y1="44" x2="34" y2="118" stroke="#7FA6C2" strokeOpacity="0.45" />
          </g>
        )}

        {projectId === "thedqshowcase" && (
          /* P.06 TheDqShowcase: Monumental Cinema Archway, Spotlight Rays & Film Frames */
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Spotlight Cone */}
            <polygon
              points="0,-122 -104,96 104,96"
              fill="#b8a88a"
              fillOpacity="0.08"
            />
            {/* Twin Filmstrip Pillars */}
            <rect
              x="-96"
              y="-86"
              width="34"
              height="182"
              stroke="#7FA6C2"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <rect
              x="62"
              y="-86"
              width="34"
              height="182"
              stroke="#7FA6C2"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            {/* Center Proscenium Arch */}
            <path
              d="M-48 96 V-22 C-48 -62 48 -62 48 -22 V96"
              fill="#15202A"
              stroke="#b8a88a"
              strokeWidth="1.8"
            />
            <path
              d="M-32 96 V-14 C-32 -42 32 -42 32 -14 V96"
              stroke="#efeeed"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <circle cx="0" cy="-12" r="14" stroke="#b8a88a" strokeWidth="1.4" />
            <circle cx="0" cy="-12" r="4" fill="#efeeed" />
            <line x1="-116" y1="96" x2="116" y2="96" stroke="#b8a88a" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}
