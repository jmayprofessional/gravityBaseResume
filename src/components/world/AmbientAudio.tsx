"use client";

import { useEffect, useRef } from "react";
import { useWorldStore } from "@/store/worldStore";

export function AmbientAudio() {
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);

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

        // Synthesize gentle coastal harbor breeze via filtered noise
        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 0.8;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 380;

        const breezeGain = ctx.createGain();
        breezeGain.gain.value = 0.14;

        noise.connect(filter);
        filter.connect(breezeGain);
        breezeGain.connect(master);
        noise.start();

        ctxRef.current = ctx;
        masterGainRef.current = master;
        noiseNodeRef.current = noise;
      }

      if (ctxRef.current.state === "suspended") {
        void ctxRef.current.resume();
      }
      if (masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          0.25,
          ctxRef.current.currentTime,
          0.25
        );
      }
    } catch {
      // Ignore WebAudio restrictions cleanly
    }
  }, [soundEnabled]);

  // Subtle marimba chime when selecting a landmark
  useEffect(() => {
    if (!soundEnabled || !selectedLandmark || !ctxRef.current || !masterGainRef.current) {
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
  }, [selectedLandmark, soundEnabled]);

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
