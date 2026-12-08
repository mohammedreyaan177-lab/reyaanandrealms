"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Feather, Music2, ScrollText, Volume2 } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { DiamondMark } from "@/components/ui/Ornaments";

type PracticeId = "scripts" | "poetry" | "music";

interface PracticeDomain {
  id: PracticeId;
  count: string;
  unitLabel: string;
  tabLabel: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  tags: string[];
}

const PRACTICE_DOMAINS: PracticeDomain[] = [
  {
    id: "scripts",
    count: "50+",
    unitLabel: "Scripts Written",
    tabLabel: "Scripts · 50+",
    title: "Scripts & Dramatic Writing",
    headline: "Visual pacing, dialogue & scene architecture",
    description:
      "Over 50 original scripts spanning dramatic scenes, short-film blueprints, narrative arcs, and structured voiceover treatments — built around clear dramatic tension and visual rhythm.",
    highlights: [
      "Scene breakdowns, dialogue rhythm, and three-act story beats",
      "Character-driven scripts written for film, stage, and digital storytelling",
      "Structural discipline connecting narrative pacing with interactive media",
    ],
    tags: ["Screenwriting", "Dialogue", "Scene Pacing", "Story Arcs"],
  },
  {
    id: "poetry",
    count: "50+",
    unitLabel: "Poetry & Verse",
    tabLabel: "Poetry · 50+",
    title: "Poetry & Literary Verse",
    headline: "Cadence, imagery & distilled expression",
    description:
      "Over 50 original poems and verse pieces exploring rhythm, emotional precision, metaphor, and stillness — honing how a few deliberate lines can hold an entire world.",
    highlights: [
      "Verse structured around sonic meter, caesura, and vivid imagery",
      "Short lyrical studies alongside longer reflective narrative pieces",
      "Distilling complex themes into sparse, memorable language",
    ],
    tags: ["Poetry", "Meter & Cadence", "Lyrical Prose", "Imagery"],
  },
  {
    id: "music",
    count: "25+",
    unitLabel: "Composed · Plays by Ear",
    tabLabel: "Music · 25+ & By Ear",
    title: "Original Music & Playing by Ear",
    headline: "25+ original compositions heard and played directly by ear",
    description:
      "Over 25 original musical compositions created alongside the ability to play music by ear — recognizing tonal centers, melodic intervals, and chord progressions directly by listening without sheet music.",
    highlights: [
      "25+ original instrumental melodies, motifs, and harmonic sketches",
      "Intuitive pitch-interval recognition to pick up melodies and chords by ear",
      "Translating mood and tempo directly from memory to instrument",
    ],
    tags: ["25+ Compositions", "Play by Ear", "Interval Recognition", "Melody"],
  },
];

const EAR_PLAY_NOTES = [
  { note: "C4", interval: "Root", hz: 261.63 },
  { note: "D4", interval: "2nd", hz: 293.66 },
  { note: "E4", interval: "3rd", hz: 329.63 },
  { note: "G4", interval: "5th", hz: 392.0 },
  { note: "A4", interval: "6th", hz: 440.0 },
];

const PRACTICE_ICONS: Record<PracticeId, typeof ScrollText> = {
  scripts: ScrollText,
  poetry: Feather,
  music: Music2,
};

function PracticeSvgDiagram({ mode }: { mode: PracticeId }) {
  const uid = useId().replace(/:/g, "");
  const gridId = `creative-grid-${uid}`;

  return (
    <div className="relative overflow-hidden rounded-sm border border-[#efeeed]/12 bg-[#080C10]">
      <svg
        viewBox="0 0 640 190"
        fill="none"
        role="img"
        aria-label={
          mode === "scripts"
            ? "Narrative three-act script pacing diagram"
            : mode === "poetry"
            ? "Poetic cadence and verse meter waveform"
            : "Harmonic interval and acoustic ear-play lattice"
        }
        className="h-auto w-full"
      >
        <defs>
          <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="#6EA89A"
              strokeWidth="0.45"
              strokeOpacity="0.16"
            />
          </pattern>
        </defs>
        <rect width="640" height="190" fill={`url(#${gridId})`} />

        {mode === "scripts" && (
          <g>
            {/* Horizon baseline & act markers */}
            <line
              x1="44"
              y1="142"
              x2="596"
              y2="142"
              stroke="#efeeed"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            {[
              { x: 96, label: "ACT I" },
              { x: 256, label: "TURNING" },
              { x: 422, label: "CLIMAX" },
              { x: 548, label: "RESOLVE" },
            ].map((marker) => (
              <g key={marker.label}>
                <line
                  x1={marker.x}
                  y1="42"
                  x2={marker.x}
                  y2="142"
                  stroke="#b8a88a"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <text
                  x={marker.x}
                  y="165"
                  textAnchor="middle"
                  className="fill-[#9AA7B0] font-mono text-[9px] tracking-[0.14em]"
                >
                  {marker.label}
                </text>
              </g>
            ))}
            {/* Three-act narrative tension curve */}
            <path
              d="M44 134 C120 132, 168 92, 256 102 C338 112, 370 36, 422 44 C476 52, 512 118, 596 124"
              stroke="#b8a88a"
              strokeWidth="2"
            />
            <path
              d="M44 138 C145 128, 200 116, 256 102 C335 82, 376 66, 422 44"
              stroke="#6EA89A"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            {[
              { x: 96, y: 126 },
              { x: 256, y: 102 },
              { x: 422, y: 44 },
              { x: 548, y: 118 },
            ].map((pt, i) => (
              <circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r={i === 2 ? 6 : 4.5}
                fill="#080C10"
                stroke={i === 2 ? "#efeeed" : "#b8a88a"}
                strokeWidth="1.6"
              />
            ))}
          </g>
        )}

        {mode === "poetry" && (
          <g>
            {/* Stanza meter pillars & rhythmic cadence arcs */}
            <line
              x1="48"
              y1="95"
              x2="592"
              y2="95"
              stroke="#6EA89A"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
            {[92, 152, 212, 272, 368, 428, 488, 548].map((x, idx) => {
              const amp = [26, 44, 34, 52, 48, 30, 42, 24][idx];
              return (
                <g key={x}>
                  <line
                    x1={x}
                    y1={95 - amp}
                    x2={x}
                    y2={95 + amp}
                    stroke="#b8a88a"
                    strokeWidth="2"
                    strokeOpacity="0.82"
                    strokeLinecap="round"
                  />
                  <circle cx={x} cy={95 - amp} r="3" fill="#efeeed" />
                  <circle cx={x} cy={95 + amp} r="2.5" fill="#6EA89A" />
                </g>
              );
            })}
            {/* Central caesura diamond */}
            <polygon
              points="320,82 332,95 320,108 308,95"
              fill="#080C10"
              stroke="#efeeed"
              strokeWidth="1.5"
            />
            <path
              d="M92 95 Q182 30 272 95 Q320 130 368 95 Q458 30 548 95"
              stroke="#6EA89A"
              strokeWidth="1.35"
              strokeOpacity="0.7"
            />
          </g>
        )}

        {mode === "music" && (
          <g>
            {/* Five harmonic staff lines */}
            {[54, 74, 94, 114, 134].map((y) => (
              <line
                key={y}
                x1="44"
                y1={y}
                x2="596"
                y2={y}
                stroke="#efeeed"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            ))}
            {/* Melodic interval path */}
            <path
              d="M78 134 L164 114 L250 94 L356 74 L462 54 L554 74"
              stroke="#6EA89A"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            {[
              { x: 78, y: 134, label: "ROOT" },
              { x: 164, y: 114, label: "2ND" },
              { x: 250, y: 94, label: "3RD" },
              { x: 356, y: 74, label: "5TH" },
              { x: 462, y: 54, label: "6TH" },
              { x: 554, y: 74, label: "EAR" },
            ].map((node, idx) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={idx === 5 ? 7 : 5.5}
                  fill="#080C10"
                  stroke={idx === 5 ? "#efeeed" : "#b8a88a"}
                  strokeWidth="1.8"
                />
                <text
                  x={node.x}
                  y="165"
                  textAnchor="middle"
                  className="fill-[#b8a88a] font-mono text-[9px] tracking-[0.14em]"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}

export function CreativePracticeSection() {
  const [activeId, setActiveId] = useState<PracticeId>("scripts");
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noteTimerRef = useRef<number | null>(null);

  const activeDomain =
    PRACTICE_DOMAINS.find((d) => d.id === activeId) ?? PRACTICE_DOMAINS[0];

  useEffect(() => {
    return () => {
      if (noteTimerRef.current !== null) {
        window.clearTimeout(noteTimerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  const playEarNote = useCallback((note: string, hz: number) => {
    setActiveNote(note);
    if (noteTimerRef.current !== null) {
      window.clearTimeout(noteTimerRef.current);
    }
    noteTimerRef.current = window.setTimeout(() => {
      setActiveNote((curr) => (curr === note ? null : curr));
    }, 650);

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(hz, now);

      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(hz * 2, now);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.0);
      harmonic.stop(now + 1.0);
    } catch {
      // Ignore Web Audio failures in restricted browser environments
    }
  }, []);

  return (
    <section
      aria-label="Scripts, Poetry and Music Practice"
      className="space-y-10 border-t border-[#22201d]/15 pt-16"
    >
      <div className="max-w-3xl space-y-3">
        <TextReveal
          as="h2"
          text="Scripts, Poetry & Original Sound"
          className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-[#22201d] sm:text-4xl"
        />
        <p className="max-w-2xl text-sm leading-relaxed text-[#474747] sm:text-base">
          Beyond visual design and software systems, creative practice spans dramatic scripts, literary poetry, and original music composed and played directly by ear.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Ledger: 3 Synchronized Practice Chapters */}
        <div className="divide-y divide-[#22201d]/15 border-y border-[#22201d]/15 lg:col-span-5">
          {PRACTICE_DOMAINS.map((domain) => {
            const Icon = PRACTICE_ICONS[domain.id];
            const isSelected = domain.id === activeId;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveId(domain.id)}
                aria-pressed={isSelected}
                className={`group flex w-full cursor-pointer flex-col gap-2.5 px-3 py-6 text-left transition-colors sm:px-4 ${
                  isSelected
                    ? "bg-white/80"
                    : "bg-transparent hover:bg-white/45"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isSelected
                          ? "text-[#22201d]"
                          : "text-[#474747] group-hover:text-[#22201d]"
                      }`}
                    />
                    <span className="font-display text-lg font-bold tracking-wide text-[#22201d]">
                      {domain.title}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                      isSelected
                        ? "bg-[#22201d] text-[#efeeed]"
                        : "bg-[#e5e5e5] text-[#22201d]"
                    }`}
                  >
                    <DiamondMark
                      className={`h-2 w-2 ${
                        isSelected ? "text-[#b8a88a]" : "text-[#474747]"
                      }`}
                    />
                    <span>{domain.count}</span>
                  </span>
                </div>
                <p className="font-sans text-xs font-bold tracking-[0.08em] text-[#474747] uppercase">
                  {domain.unitLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#474747]">
                  {domain.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Obsidian Folio Stage */}
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between gap-6 border border-[#22201d]/20 bg-[#0D1318] p-5 text-[#efeeed] shadow-lg sm:p-8">
            <div className="space-y-6">
              <div
                role="tablist"
                aria-label="Select creative discipline folio"
                className="flex flex-wrap items-center gap-1.5 border-b border-white/12 pb-3"
              >
                {PRACTICE_DOMAINS.map((domain) => {
                  const active = domain.id === activeId;
                  return (
                    <button
                      key={domain.id}
                      id={`practice-tab-${domain.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`practice-panel-${domain.id}`}
                      onClick={() => setActiveId(domain.id)}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xs border px-3 py-2 font-mono text-[11px] font-bold tracking-[0.1em] uppercase transition-colors ${
                        active
                          ? "border-[#b8a88a] bg-[#b8a88a]/15 text-[#efeeed]"
                          : "border-white/12 bg-white/4 text-[#9AA7B0] hover:border-white/30 hover:text-[#efeeed]"
                      }`}
                    >
                      <DiamondMark
                        className={`h-2 w-2 ${
                          active ? "text-[#b8a88a]" : "text-[#6EA89A]"
                        }`}
                      />
                      <span>{domain.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`practice-panel-${activeDomain.id}`}
                role="tabpanel"
                aria-labelledby={`practice-tab-${activeDomain.id}`}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-[#efeeed] sm:text-3xl">
                    {activeDomain.headline}
                  </h3>
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#b8a88a] uppercase">
                    {activeDomain.count} · {activeDomain.unitLabel}
                  </span>
                </div>

                <PracticeSvgDiagram mode={activeDomain.id} />

                <ul className="space-y-2.5 pt-1">
                  {activeDomain.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#C8D1D6]"
                    >
                      <DiamondMark className="mt-1.5 h-2.5 w-2 shrink-0 text-[#6EA89A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {activeDomain.id === "music" && (
                  <div className="space-y-3 border-t border-white/12 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#b8a88a] uppercase">
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Ear-Play Interval Reference · Click a tone</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#9AA7B0]">
                        {activeNote ? `Sounding ${activeNote}` : "No sheet notation"}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                      {EAR_PLAY_NOTES.map((item) => {
                        const playing = activeNote === item.note;
                        return (
                          <button
                            key={item.note}
                            type="button"
                            onClick={() => playEarNote(item.note, item.hz)}
                            aria-label={`Play ${item.note} ${item.interval} ear-training interval tone`}
                            className={`flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xs border px-1.5 py-2 transition-colors ${
                              playing
                                ? "border-[#b8a88a] bg-[#b8a88a]/25 text-[#efeeed]"
                                : "border-white/15 bg-white/5 text-[#C8D1D6] hover:border-[#6EA89A] hover:text-[#efeeed]"
                            }`}
                          >
                            <span className="font-mono text-xs font-bold">
                              {item.note}
                            </span>
                            <span className="font-mono text-[10px] text-[#9AA7B0]">
                              {item.interval}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/12 pt-4">
              {activeDomain.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[#b8a88a]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
