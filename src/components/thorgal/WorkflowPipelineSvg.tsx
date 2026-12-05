"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Animated BUILD -> AUTOMATE -> SHIP node-wire pipeline adapted from reyaan.me
 * into thorgal.com's dark/gold/parchment styling.
 */
export function WorkflowPipelineSvg() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="BUILD to AUTOMATE to SHIP — an automated workflow"
      className="border border-[#22201d]/15 bg-[#1B242C] p-6 text-[#efeeed]"
    >
      <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.2em] text-[#b8a88a] uppercase">
        Live Pipeline Architecture · n8n / Python / APIs
      </p>

      <svg viewBox="0 0 560 130" fill="none" className="h-auto w-full">
        <defs>
          <marker
            id="wf-arrow-thorgal"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L8 4 L0 8 L2.5 4 Z" fill="#b8a88a" />
          </marker>
        </defs>

        {/* Connecting Wires */}
        <path
          d="M148 65 L220 65"
          stroke="#b8a88a"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          markerEnd="url(#wf-arrow-thorgal)"
        />
        <path
          d="M342 65 L414 65"
          stroke="#b8a88a"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          markerEnd="url(#wf-arrow-thorgal)"
        />

        {/* Animated Pulses along Wires */}
        {!prefersReduced && (
          <>
            <motion.circle
              cy="65"
              r="3.2"
              fill="#efeeed"
              initial={{ cx: 148 }}
              animate={{ cx: [148, 218] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cy="65"
              r="3.2"
              fill="#efeeed"
              initial={{ cx: 342 }}
              animate={{ cx: [342, 412] }}
              transition={{
                duration: 1.5,
                delay: 0.75,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </>
        )}

        {/* Node 1: BUILD */}
        <g>
          <rect
            x="16"
            y="36"
            width="132"
            height="58"
            rx="4"
            fill="#22201d"
            stroke="#b8a88a"
            strokeOpacity="0.65"
          />
          <text
            x="82"
            y="62"
            textAnchor="middle"
            className="fill-[#efeeed] font-display text-[13px] font-bold tracking-[0.14em]"
          >
            BUILD
          </text>
          <text
            x="82"
            y="80"
            textAnchor="middle"
            className="fill-[#b8a88a] font-mono text-[9px]"
          >
            APIs &amp; Schemas
          </text>
        </g>

        {/* Node 2: AUTOMATE */}
        <g>
          <rect
            x="220"
            y="36"
            width="122"
            height="58"
            rx="4"
            fill="#22201d"
            stroke="#b8a88a"
            strokeOpacity="0.65"
          />
          <text
            x="281"
            y="62"
            textAnchor="middle"
            className="fill-[#efeeed] font-display text-[13px] font-bold tracking-[0.14em]"
          >
            AUTOMATE
          </text>
          <text
            x="281"
            y="80"
            textAnchor="middle"
            className="fill-[#b8a88a] font-mono text-[9px]"
          >
            n8n &amp; Workers
          </text>
        </g>

        {/* Node 3: SHIP */}
        <g>
          <rect
            x="414"
            y="36"
            width="130"
            height="58"
            rx="4"
            fill="#22201d"
            stroke="#b8a88a"
            strokeOpacity="0.65"
          />
          <text
            x="479"
            y="62"
            textAnchor="middle"
            className="fill-[#efeeed] font-display text-[13px] font-bold tracking-[0.14em]"
          >
            SHIP
          </text>
          <text
            x="479"
            y="80"
            textAnchor="middle"
            className="fill-[#b8a88a] font-mono text-[9px]"
          >
            Git / Production
          </text>
        </g>
      </svg>
    </div>
  );
}
