"use client";

import { useEffect, useRef } from "react";

interface InkBrushWipeProps {
  phase: "covering" | "unveiling";
}

/**
 * Full-viewport 60fps HTML5 Canvas calligraphic ink-brush wipe
 * matching the sweeping jagged black brush-stroke transition observed in thorgal.com.
 */
export function InkBrushWipe({ phase }: InkBrushWipeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Deterministic organic bristle bands sweeping across the screen
    const bandCount = 24;
    const bands = Array.from({ length: bandCount }, (_, i) => ({
      y: (i / bandCount) * height - 12,
      h: height / bandCount + 28,
      lag: ((i * 7) % 11) * 0.025 + Math.sin(i * 1.9) * 0.04,
      skew: (i % 3 === 0 ? 1 : -1) * (40 + (i % 5) * 28),
      bristles: 6 + (i % 4),
    }));

    const duration = phase === "covering" ? 440 : 620;
    const start = performance.now();
    let rafId = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const render = (now: number) => {
      const elapsed = now - start;
      const rawT = Math.min(1, elapsed / duration);
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "#080A0D";

      for (const b of bands) {
        const localT = easeInOutCubic(
          Math.max(0, Math.min(1, (rawT - Math.max(0, b.lag)) / (1 - 0.22)))
        );

        ctx.beginPath();
        if (phase === "covering") {
          // Sweep solid black ink from right edge across to left edge
          const leadX = width + 180 - localT * (width + 360);
          ctx.moveTo(width + 40, b.y);
          ctx.lineTo(leadX, b.y);

          // Jagged bristle leading edge
          for (let s = 1; s <= b.bristles; s++) {
            const sy = b.y + (s / b.bristles) * b.h;
            const jag =
              (s % 2 === 0 ? -1 : 1) * (35 + Math.abs(b.skew) * 0.65) * (1 - localT * 0.5);
            ctx.lineTo(leadX + jag, sy);
          }

          ctx.lineTo(width + 40, b.y + b.h);
          ctx.closePath();
          ctx.fill();
        } else {
          // Unveil: sweep jagged ink off toward the left, uncovering the new realm from the right
          const trailX = width + 180 - localT * (width + 420);
          if (trailX > -160) {
            ctx.moveTo(-40, b.y);
            ctx.lineTo(trailX, b.y);

            for (let s = 1; s <= b.bristles; s++) {
              const sy = b.y + (s / b.bristles) * b.h;
              const jag =
                (s % 2 === 0 ? 1 : -1) * (45 + Math.abs(b.skew) * 0.85);
              ctx.lineTo(trailX + jag, sy);
            }

            ctx.lineTo(-40, b.y + b.h);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9995]"
    />
  );
}
