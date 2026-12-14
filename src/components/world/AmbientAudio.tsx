"use client";

import { useEffect, useRef } from "react";
import { useWorldStore } from "@/store/worldStore";

const rinkFanfare = [
  [261.63, 0.42],
  [392, 0.42],
  [523.25, 0.62],
  [659.25, 0.62],
  [783.99, 0.92],
  [659.25, 0.42],
  [587.33, 0.42],
  [523.25, 0.72],
  [440, 0.46],
  [349.23, 0.46],
  [440, 0.66],
  [523.25, 0.92],
  [587.33, 0.46],
  [659.25, 0.46],
  [783.99, 1.16],
  [659.25, 0.46],
  [587.33, 0.46],
  [523.25, 1.4],
] as const;

function createHarborBreeze(context: AudioContext, destination: GainNode) {
  const bufferSize = context.sampleRate * 3;
  const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const output = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i += 1) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = output[i];
    output[i] *= 0.8;
  }

  const noise = context.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 380;

  const breezeGain = context.createGain();
  breezeGain.gain.value = 0.14;
  noise.connect(filter);
  filter.connect(breezeGain);
  breezeGain.connect(destination);
  noise.start();
  return noise;
}

function scheduleRinkFanfare(
  context: AudioContext,
  destination: GainNode,
  startAt: number
) {
  const oscillators: OscillatorNode[] = [];
  let noteStart = startAt;

  rinkFanfare.forEach(([frequency, duration]) => {
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.Q.value = 0.7;

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, noteStart);
    envelope.gain.exponentialRampToValueAtTime(0.055, noteStart + 0.07);
    envelope.gain.setValueAtTime(0.045, noteStart + duration * 0.72);
    envelope.gain.exponentialRampToValueAtTime(
      0.0001,
      noteStart + duration
    );
    filter.connect(envelope);
    envelope.connect(destination);

    for (const [waveform, detune] of [
      ["sawtooth", -5],
      ["triangle", 5],
    ] as const) {
      const oscillator = context.createOscillator();
      oscillator.type = waveform;
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      oscillator.detune.value = detune;
      oscillator.connect(filter);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + duration);
      oscillators.push(oscillator);
    }

    noteStart += duration * 0.82;
  });

  return oscillators;
}

export function AmbientAudio() {
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const rinkMode = useWorldStore((s) => s.rinkMode);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const rinkStartedAtRef = useRef<number | null>(null);

  useEffect(() => {
    rinkStartedAtRef.current = rinkMode ? performance.now() : null;
  }, [rinkMode]);

  useEffect(() => {
    if (!soundEnabled) {
      if (masterGainRef.current && ctxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          0,
          ctxRef.current.currentTime,
          0.15
        );
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);

        ctxRef.current = ctx;
        masterGainRef.current = master;
      }

      const context = ctxRef.current;
      const master = masterGainRef.current;
      if (!context || !master) return;

      if (context.state === "suspended") {
        void context.resume();
      }

      const now = context.currentTime;
      if (rinkMode) {
        noiseNodeRef.current?.stop();
        noiseNodeRef.current = null;
        master.gain.setTargetAtTime(0.34, now, 0.4);

        const elapsed = rinkStartedAtRef.current === null
          ? 0
          : (performance.now() - rinkStartedAtRef.current) / 1000;
        const startAt = now + Math.max(0, 13.8 - elapsed);
        const oscillators = scheduleRinkFanfare(context, master, startAt);

        return () => {
          oscillators.forEach((oscillator) => oscillator.stop());
        };
      }

      noiseNodeRef.current = createHarborBreeze(context, master);
      master.gain.setTargetAtTime(0.25, now, 0.25);

      return () => {
        noiseNodeRef.current?.stop();
        noiseNodeRef.current = null;
      };
    } catch {
      // Ignore WebAudio restrictions cleanly
    }
  }, [rinkMode, soundEnabled]);

  // Subtle marimba chime when selecting a landmark
  useEffect(() => {
    if (
      !soundEnabled ||
      rinkMode ||
      !selectedLandmark ||
      !ctxRef.current ||
      !masterGainRef.current
    ) {
      return;
    }
    try {
      const ctx = ctxRef.current;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        g.gain.setValueAtTime(0.0001, now + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.08, now + i * 0.06 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.35);
        osc.connect(g);
        g.connect(masterGainRef.current!);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.38);
      });
    } catch {
      // Safe fallback
    }
  }, [rinkMode, selectedLandmark, soundEnabled]);

  useEffect(() => {
    return () => {
      try {
        noiseNodeRef.current?.stop();
        void ctxRef.current?.close();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  return null;
}
