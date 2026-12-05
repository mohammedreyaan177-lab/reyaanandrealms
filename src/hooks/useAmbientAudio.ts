"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Synthesizes a subtle, low-volume Nordic wind/harmonic drone using the Web Audio API.
 * Strictly OFF by default and only initialized on explicit user interaction.
 */
export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopAudio = useCallback(() => {
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.25);
    }
    setEnabled(false);
  }, []);

  const toggle = useCallback(() => {
    if (enabled) {
      stopAudio();
      return;
    }

    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(ctx.destination);

        // Low harmonic drone
        const osc1 = ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.value = 65.41; // C2

        const osc2 = ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.value = 98.0; // G2

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 220;

        const oscGain = ctx.createGain();
        oscGain.gain.value = 0.045;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);

        osc1.start();
        osc2.start();

        ctxRef.current = ctx;
        gainRef.current = masterGain;
      }

      if (ctxRef.current.state === "suspended") {
        void ctxRef.current.resume();
      }
      if (gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.6, ctxRef.current.currentTime, 0.6);
      }
      setEnabled(true);
    } catch {
      setEnabled(false);
    }
  }, [enabled, stopAudio]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, []);

  return { enabled, toggle };
}
