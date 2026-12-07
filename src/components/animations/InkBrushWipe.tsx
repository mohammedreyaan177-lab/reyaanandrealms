"use client";

import { useEffect, useRef } from "react";

interface InkBrushWipeProps {
  phase: "covering" | "unveiling";
}

/**
 * Full-viewport HTML5 Canvas diagonal dry-ink brush transition replicating
 * thorgal.com's crisp crossing black brush lines across both PC and mobile.
 */
export function InkBrushWipe({ phase }: InkBrushWipeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Staggered horizontal-slanted brush bands + sharp crossing ink spikes matching thorgal.com
    const bandCount = 30;
    const bands = Array.from({ length: bandCount }, (_, i) => {
      const h1 = Math.sin(i * 12.9898 + 1.2) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 78.233 + 4.7) * 29143.173;
      const r2 = h2 - Math.floor(h2);
      return {
        normY: i / bandCount,
        lag: r1 * 0.16,
        advance: (r2 - 0.35) * 190,
        spikes: 3 + (i % 4),
        spikeReach: 75 + r1 * 185,
        r1,
        r2,
      };
    });

    // Fast decisive sweep (matches thorgal.com crisp pace without feeling floaty/sluggish)
    const duration = phase === "covering" ? 375 : 430;
    const start = performance.now();
    let rafId = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const render = (now: number) => {
      const elapsed = now - start;
      const rawT = Math.min(1, elapsed / duration);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#060709";

      const isMobile = width < 640;
      const scaleX = Math.min(1.1, Math.max(0.42, width / 1280));
      const slantSpan = height * (isMobile ? 0.14 : 0.22);
      const bandH = height / bandCount + 6;

      for (const b of bands) {
        const y0 = b.normY * height - 3;
        const localT = Math.max(0, Math.min(1, (rawT - b.lag) / (1 - 0.16)));
        const eased =
          phase === "covering" ? easeInOutCubic(localT) : easeOutCubic(localT);

        // Cover tilts forward (\), unveil tilts backward (/) exactly matching thorgal.com frames
        const diagShift =
          phase === "covering"
            ? b.normY * slantSpan
            : (1 - b.normY) * slantSpan;

        const travelStart = -slantSpan - 440 * scaleX;
        const travelEnd = width + slantSpan + 460 * scaleX;
        const edgeX =
          travelStart +
          eased * (travelEnd - travelStart) +
          diagShift +
          b.advance * scaleX * (1 - localT * 0.6);

        ctx.beginPath();
        if (phase === "covering") {
          ctx.moveTo(-140, y0);
          ctx.lineTo(edgeX, y0);

          // Long tapered needle-sharp ink lines crossing ahead of the solid curtain
          for (let s = 0; s < b.spikes; s++) {
            const subTop = y0 + (s / b.spikes) * bandH;
            const subMid = y0 + ((s + 0.45) / b.spikes) * bandH;
            const subBot = y0 + ((s + 1) / b.spikes) * bandH;
            const tipReach =
              b.spikeReach *
              scaleX *
              (s % 2 === 0 ? 1 : -0.45) *
              (0.6 + 0.4 * Math.sin(b.r2 * 6 + s)) *
              (1 - rawT * 0.35);

            ctx.lineTo(edgeX + tipReach * 0.3, subTop);
            ctx.lineTo(edgeX + tipReach, subMid);
            ctx.lineTo(edgeX + tipReach * 0.12, subBot);
          }

          ctx.lineTo(-140, y0 + bandH);
          ctx.closePath();
          ctx.fill();
        } else {
          if (edgeX < width + 240 * scaleX) {
            ctx.moveTo(width + 140, y0);
            ctx.lineTo(edgeX, y0);

            for (let s = 0; s < b.spikes; s++) {
              const subTop = y0 + (s / b.spikes) * bandH;
              const subMid = y0 + ((s + 0.45) / b.spikes) * bandH;
              const subBot = y0 + ((s + 1) / b.spikes) * bandH;
              const tipReach =
                b.spikeReach *
                scaleX *
                (s % 2 === 0 ? -1 : 0.48) *
                (0.65 + 0.35 * Math.cos(b.r1 * 5 + s)) *
                (1 - rawT * 0.25);

              ctx.lineTo(edgeX + tipReach * 0.25, subTop);
              ctx.lineTo(edgeX + tipReach, subMid);
              ctx.lineTo(edgeX + tipReach * 0.1, subBot);
            }

            ctx.lineTo(width + 140, y0 + bandH);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(render);
      } else if (phase === "covering") {
        ctx.fillRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9995]"
    />
  );
}
