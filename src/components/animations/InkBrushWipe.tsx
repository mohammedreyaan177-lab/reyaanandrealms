"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

interface InkBrushWipeProps {
  phase: "covering" | "holding" | "unveiling";
}

/**
 * Full-viewport HTML5 Canvas diagonal calligraphic dry-brush wipe
 * matching thorgal.com's exact angled ink sweep & paint flecks across PC and mobile.
 * Uses useLayoutEffect + synchronous Frame 0 render so switching phases never flashes transparent.
 */
export function InkBrushWipe({ phase }: InkBrushWipeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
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
      if (phase === "holding") {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);
      }
    };
    resize();

    if (phase === "holding") {
      window.addEventListener("resize", resize, { passive: true });
      return () => window.removeEventListener("resize", resize);
    }

    // Organic dry-brush bristle profile + stray diagonal ink flecks matching thorgal.com
    const profileCount = 72;
    const bristleOffsets = Array.from({ length: profileCount }, (_, i) => {
      const h1 = Math.sin(i * 17.31 + 0.7) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 43.17 + 2.1) * 19283.713;
      const r2 = h2 - Math.floor(h2);
      const isLongTooth = i % 5 === 0 || i % 7 === 0;
      return {
        vNorm: i / (profileCount - 1),
        offset: (r1 - 0.5) * (isLongTooth ? 92 : 34),
        tooth: isLongTooth ? (r2 > 0.45 ? 1 : -1) * (46 + r1 * 84) : (r2 - 0.5) * 26,
      };
    });

    const flecks = Array.from({ length: 18 }, (_, i) => {
      const h1 = Math.sin(i * 91.7 + 3.4) * 31415.926;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 27.9 + 1.1) * 27182.818;
      const r2 = h2 - Math.floor(h2);
      return {
        vNorm: 0.08 + r1 * 0.84,
        uLead: 24 + r2 * 130,
        len: 16 + r1 * 62,
        thick: 2.5 + r2 * 7,
      };
    });

    const duration = phase === "covering" ? 400 : 440;
    const start = performance.now();
    let rafId = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const render = (now: number) => {
      const elapsed = now - start;
      const rawT = Math.max(0, Math.min(1, elapsed / duration));
      const t = phase === "covering" ? easeInOutCubic(rawT) : easeOutQuart(rawT);

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#000000";

      // Cover (-31deg): sweeps bottom-left & center fast, sealing top-right last
      // Unveil (+38deg): reveals top-left first, sweeping cleanly off bottom-right
      const angle = phase === "covering" ? -0.54 : 0.66;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const corners = [
        [0, 0],
        [width, 0],
        [0, height],
        [width, height],
      ];
      let minU = Infinity;
      let maxU = -Infinity;
      let minV = Infinity;
      let maxV = -Infinity;
      for (const [cx, cy] of corners) {
        const u = cx * cos + cy * sin;
        const v = -cx * sin + cy * cos;
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }

      const scale = Math.min(1.1, Math.max(0.5, width / 1280));
      const padU = 220 * scale;
      const padV = 120 * scale;
      const uStart = minU - padU;
      const uEnd = maxU + padU;
      const frontierU = uStart + t * (uEnd - uStart);
      const vSpan = maxV - minV + padV * 2;
      const vBase = minV - padV;

      ctx.save();
      ctx.rotate(angle);

      ctx.beginPath();
      if (phase === "covering") {
        ctx.moveTo(minU - 360, vBase);
        for (const p of bristleOffsets) {
          const v = vBase + p.vNorm * vSpan;
          const u = frontierU + (p.offset + p.tooth * (1 - rawT * 0.45)) * scale;
          ctx.lineTo(u, v);
        }
        ctx.lineTo(minU - 360, vBase + vSpan);
        ctx.closePath();
        ctx.fill();

        if (rawT > 0.04 && rawT < 0.94) {
          for (const f of flecks) {
            const v = vBase + f.vNorm * vSpan;
            const u = frontierU + f.uLead * scale * (1 - rawT * 0.35);
            const len = f.len * scale;
            const th = f.thick * scale;
            ctx.beginPath();
            ctx.moveTo(u, v);
            ctx.lineTo(u + len, v - th * 0.35);
            ctx.lineTo(u + len * 0.72, v + th * 0.7);
            ctx.closePath();
            ctx.fill();
          }
        }
      } else {
        ctx.moveTo(maxU + 360, vBase);
        for (const p of bristleOffsets) {
          const v = vBase + p.vNorm * vSpan;
          const u = frontierU + (p.offset - p.tooth * (1 - rawT * 0.3)) * scale;
          ctx.lineTo(u, v);
        }
        ctx.lineTo(maxU + 360, vBase + vSpan);
        ctx.closePath();
        ctx.fill();

        if (rawT > 0.06 && rawT < 0.92) {
          for (const f of flecks) {
            const v = vBase + f.vNorm * vSpan;
            const u = frontierU - f.uLead * 0.85 * scale * (1 - rawT * 0.25);
            const len = f.len * 0.9 * scale;
            const th = f.thick * scale;
            ctx.beginPath();
            ctx.moveTo(u, v);
            ctx.lineTo(u - len, v + th * 0.35);
            ctx.lineTo(u - len * 0.65, v - th * 0.65);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      ctx.restore();

      if (rawT < 1) {
        rafId = requestAnimationFrame(render);
      } else if (phase === "covering") {
        ctx.fillRect(0, 0, width, height);
      }
    };

    // Paint frame 0 synchronously before browser composites so phase switches never blink
    render(start);
    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  return (
    <>
      {phase === "holding" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9994] bg-black"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9995]"
      />
    </>
  );
}
