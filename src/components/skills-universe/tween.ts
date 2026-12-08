export type EasingFn = (t: number) => number;

export const clamp01 = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t);

export const easePower2Out: EasingFn = (t) => 1 - (1 - t) * (1 - t);

export const easePower3Out: EasingFn = (t) => 1 - Math.pow(1 - t, 3);

export const easePower2InOut: EasingFn = (t) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export const easeExpoInOut: EasingFn = (t) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
};

export function easeBackOut(overshoot = 1.4): EasingFn {
  return (t: number) => {
    const c1 = overshoot;
    const c3 = c1 + 1;
    const x = t - 1;
    return 1 + c3 * x * x * x + c1 * x * x;
  };
}

export interface TweenHandle {
  kill: () => void;
}

/**
 * Zero-dependency requestAnimationFrame tween helper replacing GSAP for lightweight chunks.
 */
export function runRafTween(
  durationMs: number,
  ease: EasingFn,
  onUpdate: (easedProgress: number) => void,
  onComplete?: () => void
): TweenHandle {
  let rafId = 0;
  let cancelled = false;
  const start = performance.now();

  const tick = (now: number) => {
    if (cancelled) return;
    const raw = clamp01((now - start) / Math.max(1, durationMs));
    onUpdate(raw >= 1 ? 1 : ease(raw));
    if (raw < 1) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      onComplete?.();
    }
  };

  rafId = window.requestAnimationFrame(tick);
  return {
    kill: () => {
      cancelled = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    },
  };
}
