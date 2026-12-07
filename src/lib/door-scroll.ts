/**
 * Master scroll & transition configuration extracted from the Page 00 -> Page 01
 * reference behaviour and shared identically across all 00 <-> 06 door transitions.
 */
export const DOOR_TRANSITION_CONFIG = {
  lockDurationMs: 540,
  reverseInterruptMs: 280,
  backdropFadeDurationMs: 300,
  stage: {
    enterOffsetY: 22,
    exitOffsetY: 18,
    enterDuration: 0.34,
    enterDelay: 0.04,
    exitDuration: 0.22,
    enterEase: [0.22, 1, 0.36, 1] as const,
    exitEase: "easeOut" as const,
  },
  titleChar: {
    duration: 0.32,
    delayBase: 0.03,
    stagger: 0.01,
    ease: [0.22, 1, 0.36, 1] as const,
  },
  wheel: {
    minAbsDelta: 5,
    triggerTickDelta: 18,
    triggerAccumDelta: 24,
    accumWindowMs: 160,
    tailGapResetMs: 75,
    tailMaxDurationMs: 780,
    tailDecayCap: 22,
  },
  touch: {
    swipeThresholdPx: 26,
  },
} as const;

export interface DoorWheelState {
  accum: number;
  lastTickAt: number;
  triggeredAt: number;
  triggeredDir: 1 | -1;
  inTail: boolean;
  prevAbsY: number;
}

export function createDoorWheelState(): DoorWheelState {
  return {
    accum: 0,
    lastTickAt: 0,
    triggeredAt: -10000,
    triggeredDir: 1,
    inTail: false,
    prevAbsY: 0,
  };
}

/**
 * Symmetric forward/backward gesture evaluator used identically for every door 00..06.
 * Returns -1 (previous door), +1 (next door), or 0 (ignore noise / absorbed inertia / locked).
 */
export function evaluateDoorWheel(
  state: DoorWheelState,
  deltaY: number,
  nowMs: number,
  isLocked: boolean
): -1 | 0 | 1 {
  const cfg = DOOR_TRANSITION_CONFIG.wheel;
  const absY = Math.abs(deltaY);

  // Ignore resting-finger micro-drift without altering active gesture state
  if (absY < cfg.minAbsDelta) {
    return 0;
  }

  const dir: 1 | -1 = deltaY >= 0 ? 1 : -1;

  // Immediate symmetric reversal after brief guard window
  if (
    dir !== state.triggeredDir &&
    nowMs - state.triggeredAt >= DOOR_TRANSITION_CONFIG.reverseInterruptMs &&
    absY >= cfg.triggerAccumDelta
  ) {
    state.inTail = true;
    state.accum = 0;
    state.lastTickAt = nowMs;
    state.triggeredAt = nowMs;
    state.triggeredDir = dir;
    state.prevAbsY = absY;
    return dir;
  }

  if (isLocked) {
    state.prevAbsY = absY;
    state.lastTickAt = nowMs;
    return 0;
  }

  if (state.inTail) {
    const sinceTrigger = nowMs - state.triggeredAt;
    const sinceLast = nowMs - state.lastTickAt;
    const isSameDir = dir === state.triggeredDir;
    const isDecayingMomentum =
      sinceTrigger < cfg.tailMaxDurationMs &&
      sinceLast < cfg.tailGapResetMs &&
      isSameDir &&
      absY < cfg.tailDecayCap &&
      absY <= state.prevAbsY + 2;

    if (isDecayingMomentum) {
      state.prevAbsY = absY;
      state.lastTickAt = nowMs;
      return 0;
    }

    state.inTail = false;
    state.accum = 0;
  }

  if (
    (state.accum !== 0 && Math.sign(deltaY) !== Math.sign(state.accum)) ||
    nowMs - state.lastTickAt > cfg.accumWindowMs
  ) {
    state.accum = 0;
  }

  state.accum += deltaY;
  state.lastTickAt = nowMs;
  state.prevAbsY = absY;

  if (absY >= cfg.triggerTickDelta || Math.abs(state.accum) >= cfg.triggerAccumDelta) {
    const stepDir: 1 | -1 = state.accum >= 0 ? 1 : -1;
    state.accum = 0;
    state.inTail = true;
    state.triggeredAt = nowMs;
    state.triggeredDir = stepDir;
    return stepDir;
  }

  return 0;
}
