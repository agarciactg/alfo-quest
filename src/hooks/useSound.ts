"use client";

import { useCallback, useEffect, useRef } from "react";

// Port directo de audio(), tone(), sfx() y startMusic() de la referencia.
// Web Audio API, sin archivos de audio. Nada suena si `enabled` es false
// (salvo `force`, usado solo para el "coin" de confirmación al activar el sonido).

export type SfxName = "click" | "coin" | "bubble" | "unlock" | "moto" | "plane" | "step";

type Note = readonly [freq: number, dur: number, type?: OscillatorType];

const SEQS: Record<SfxName, readonly Note[]> = {
  click: [[660, 0.06]],
  coin: [[988, 0.07], [1319, 0.2]],
  bubble: [[420, 0.05], [640, 0.05], [860, 0.08]],
  unlock: [[523, 0.08], [659, 0.08], [784, 0.08], [1047, 0.3]],
  moto: [[55, 0.12, "sawtooth"], [65, 0.12, "sawtooth"], [80, 0.12, "sawtooth"], [98, 0.18, "sawtooth"], [110, 0.3, "sawtooth"]],
  plane: [[220, 0.2, "triangle"], [180, 0.2, "triangle"], [150, 0.2, "triangle"], [130, 0.4, "triangle"]],
  step: [[330, 0.05], [440, 0.06]],
};

const MELODY = [392, 523, 659, 523, 440, 523, 659, 784, 349, 440, 523, 440, 392, 494, 587, 494];
const BASS = [131, 131, 110, 110, 87, 87, 98, 98];
const MUSIC_STEP_MS = 190;

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

export interface SoundApi {
  sfx: (name: SfxName, force?: boolean) => void;
  startMusic: () => void;
  stopMusic: () => void;
}

export function useSound({ enabled, volume }: { enabled: boolean; volume: number }): SoundApi {
  const ctxRef = useRef<AudioContext | null>(null);
  const musicRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const enabledRef = useRef(enabled);
  const volumeRef = useRef(volume);

  useEffect(() => {
    enabledRef.current = enabled;
    volumeRef.current = volume;
  }, [enabled, volume]);

  const audio = useCallback((): AudioContext | null => {
    try {
      if (!ctxRef.current) {
        const A = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
        if (!A) return null;
        ctxRef.current = new A();
      }
      if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  const tone = useCallback(
    (f: number, t0: number, d: number, type: OscillatorType = "square", g = 0.1) => {
      const C = audio();
      if (!C) return;
      const o = C.createOscillator();
      const v = C.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t0);
      v.gain.setValueAtTime(Math.max(0.0001, (g * volumeRef.current) / 100), t0);
      v.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(v);
      v.connect(C.destination);
      o.start(t0);
      o.stop(t0 + d + 0.02);
    },
    [audio],
  );

  const sfx = useCallback(
    (name: SfxName, force = false) => {
      if (!enabledRef.current && !force) return;
      const C = audio();
      if (!C) return;
      let t = C.currentTime + 0.01;
      for (const [f, d, ty] of SEQS[name] ?? SEQS.click) {
        tone(f, t, d, ty, ty === "sawtooth" ? 0.16 : 0.1);
        t += d * 0.9;
      }
    },
    [audio, tone],
  );

  const stopMusic = useCallback(() => {
    if (musicRef.current) clearInterval(musicRef.current);
    musicRef.current = null;
  }, []);

  const startMusic = useCallback(() => {
    stopMusic();
    let i = 0;
    musicRef.current = setInterval(() => {
      const C = audio();
      if (!C) return;
      const t = C.currentTime + 0.02;
      tone(MELODY[i % MELODY.length], t, 0.16, "triangle", 0.07);
      if (i % 2 === 0) tone(BASS[(i / 2) % BASS.length], t, 0.3, "square", 0.035);
      i++;
    }, MUSIC_STEP_MS);
  }, [audio, tone, stopMusic]);

  useEffect(
    () => () => {
      stopMusic();
      const C = ctxRef.current;
      ctxRef.current = null;
      if (C) void C.close().catch(() => {});
    },
    [stopMusic],
  );

  return { sfx, startMusic, stopMusic };
}
