"use client";

import { useEffect, useRef, useState } from "react";

interface ParticleSpec {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

/**
 * Lightweight 2D Canvas atmospheric ember/dust field.
 * Preserves slow drifting gold/accent particles across desktop & mobile
 * without initializing a Three.js WebGL context on non-3D routes.
 */
export function AtmosphericParticles({
  color = "#C99D5A",
  active = true,
}: {
  color?: string;
  active?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(color);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  colorRef.current = color;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMotion);

    const onVisibility = () => setTabHidden(document.hidden);
    setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const isRunning = !reducedMotion && active && !tabHidden;

  useEffect(() => {
    if (!isRunning) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const count = width < 768 ? 44 : 84;
    const particles: ParticleSpec[] = Array.from({ length: count }, (_, i) => {
      const s1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 78.233 + 4.56) * 28471.317;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 39.17 + 7.89) * 19384.113;
      const r3 = s3 - Math.floor(s3);
      return {
        x: r1,
        y: r2,
        vx: (r3 - 0.5) * 0.012,
        vy: -0.004 - r1 * 0.01,
        radius: 0.9 + r2 * 1.45,
        alpha: 0.22 + r3 * 0.35,
        phase: r1 * Math.PI * 2,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    let prev = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const tSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colorRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx * dt + 1) % 1;
        p.y = (p.y + p.vy * dt + 1) % 1;
        const px = p.x * width + Math.sin(tSec * 0.35 + p.phase) * 6;
        const py = p.y * height + Math.cos(tSec * 0.25 + p.phase) * 4;

        ctx.globalAlpha = p.alpha * (0.78 + 0.22 * Math.sin(tSec * 0.9 + p.phase));
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [isRunning]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-300 ${
        isRunning ? "opacity-70" : "opacity-0"
      }`}
    />
  );
}
