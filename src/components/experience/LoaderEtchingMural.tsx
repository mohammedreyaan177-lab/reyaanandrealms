"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Full-bleed low-contrast line-art mural for PortalLoader matching thorgal.com's
 * engraved parchment aesthetic, fusing Nordic God-of-War mountain monoliths & runes
 * with animated computer circuit traces, server lattices, and clockwork rings.
 */
export function LoaderEtchingMural() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.14]"
    >
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="size-full text-[#4A4338]"
      >
        {/* Subtle Architectural Blueprint Grid */}
        <defs>
          <pattern
            id="nordic-circuit-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.3"
            />
            <circle cx="0" cy="0" r="1.5" fill="currentColor" fillOpacity="0.35" />
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="url(#nordic-circuit-grid)" />

        {/* Distant Nordic Mountain Peaks & Runic Pillars (Left & Right) */}
        <path
          d="M0 720 L160 510 L270 595 L410 380 L555 585 L680 480 L760 610 L920 440 L1075 615 L1210 370 L1370 570 L1500 455 L1600 590"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        <path
          d="M0 800 L185 650 L355 720 L510 610 L710 735 L895 620 L1100 745 L1295 630 L1470 725 L1600 660"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />

        {/* Left Side: Carved Nordic Monolith + Computer Terminal Lattice */}
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="M110 880 L110 210 L175 150 L240 210 L240 880" />
          <path d="M132 880 L132 235 L175 192 L218 235 L218 880" strokeOpacity="0.55" />
          {/* Runic diamond notches */}
          <path d="M175 230 L195 270 L175 310 L155 270 Z" />
          <path d="M175 335 L195 375 L175 415 L155 375 Z" />
          {/* Terminal bus lines extending right */}
          <path d="M240 270 H355 L405 320 H515" strokeOpacity="0.65" />
          <path d="M240 375 H330 L375 420 H475" strokeOpacity="0.55" />
          <path d="M240 480 H380 L430 430 H520" strokeOpacity="0.5" />
          <circle cx="515" cy="320" r="4" fill="currentColor" />
          <circle cx="475" cy="420" r="4" fill="currentColor" />
          <circle cx="520" cy="430" r="4" fill="currentColor" />
        </g>

        {/* Right Side: God-of-War Rune Axe/Compass + Server Rack Schematics */}
        <g stroke="currentColor" strokeWidth="1.2">
          <rect x="1310" y="190" width="170" height="440" rx="6" strokeOpacity="0.6" />
          <line x1="1330" y1="245" x2="1460" y2="245" strokeOpacity="0.5" />
          <line x1="1330" y1="305" x2="1460" y2="305" strokeOpacity="0.5" />
          <line x1="1330" y1="365" x2="1460" y2="365" strokeOpacity="0.5" />
          <line x1="1330" y1="425" x2="1460" y2="425" strokeOpacity="0.5" />
          <line x1="1330" y1="485" x2="1460" y2="485" strokeOpacity="0.5" />
          {/* Circuit feeds inward */}
          <path d="M1310 275 H1190 L1130 335 H1030" strokeOpacity="0.65" />
          <path d="M1310 395 H1210 L1155 450 H1065" strokeOpacity="0.55" />
          <path d="M1310 515 H1180 L1115 450 H1065" strokeOpacity="0.45" />
          <circle cx="1030" cy="335" r="4" fill="currentColor" />
          <circle cx="1065" cy="450" r="4" fill="currentColor" />
        </g>

        {/* Center Rotating Runic-Circuit Astrolabe Behind Wordmark */}
        <motion.g
          style={{ transformOrigin: "800px 450px" }}
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          stroke="currentColor"
        >
          <circle
            cx="800"
            cy="450"
            r="260"
            strokeWidth="1.3"
            strokeDasharray="10 14"
            strokeOpacity="0.55"
          />
          <circle cx="800" cy="450" r="220" strokeWidth="0.9" strokeOpacity="0.45" />
          <path
            d="M800 175 L812 195 L788 195 Z M800 725 L812 705 L788 705 Z M525 450 L545 438 L545 462 Z M1075 450 L1055 438 L1055 462 Z"
            fill="currentColor"
            fillOpacity="0.4"
          />
        </motion.g>

        <motion.g
          style={{ transformOrigin: "800px 450px" }}
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          stroke="currentColor"
        >
          <circle
            cx="800"
            cy="450"
            r="325"
            strokeWidth="1"
            strokeDasharray="4 18"
            strokeOpacity="0.4"
          />
          <polygon
            points="800,150 1060,300 1060,600 800,750 540,600 540,300"
            strokeWidth="0.9"
            strokeOpacity="0.3"
          />
        </motion.g>

        {/* Animated Computer Signal Pulses Traveling Along Circuit Paths */}
        {!prefersReduced && (
          <>
            <motion.circle
              r="4.5"
              fill="currentColor"
              initial={{ cx: 240, cy: 270, opacity: 0 }}
              animate={{
                cx: [240, 355, 405, 515],
                cy: [270, 270, 320, 320],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              r="4.5"
              fill="currentColor"
              initial={{ cx: 1310, cy: 275, opacity: 0 }}
              animate={{
                cx: [1310, 1190, 1130, 1030],
                cy: [275, 275, 335, 335],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                duration: 3.8,
                delay: 1.2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </>
        )}
      </svg>
    </div>
  );
}
