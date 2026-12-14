"use client";

import { useEffect, useState } from "react";
import { useWorldStore } from "@/store/worldStore";
import { LandmarkDetailPanel } from "./LandmarkDetailPanel";

const revealAtSeconds = 13.8;

export function RinkShowcasePanel() {
  const rinkMode = useWorldStore((s) => s.rinkMode);
  const [elapsed, setElapsed] = useState(0);
  const [detailsDismissed, setDetailsDismissed] = useState(false);

  useEffect(() => {
    if (!rinkMode) {
      setElapsed(0);
      setDetailsDismissed(false);
      return;
    }

    setDetailsDismissed(false);
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setElapsed((Date.now() - startedAt) / 1000);
    }, 120);
    return () => window.clearInterval(timer);
  }, [rinkMode]);

  if (!rinkMode) return null;

  const showHobbyCard = elapsed >= revealAtSeconds;
  const moment =
    elapsed < 1.5
      ? "HOUSE LIGHTS DOWN"
      : elapsed < 3.8
        ? "PHONES UP · LET THE BARN GLOW"
        : elapsed < revealAtSeconds
          ? "YOUR FAVORITE BEER LEAGUE TEAM TAKES THE ICE"
          : "THE ANTHEM · CENTER ICE";

  return (
    <>
      <div
        aria-live="polite"
        className="pointer-events-none fixed left-1/2 top-[4.75rem] z-20 -translate-x-1/2 rounded-full border border-white/15 bg-[#071226]/75 px-4 py-2 text-center text-[10px] font-bold tracking-[0.2em] text-white shadow-[0_8px_35px_rgba(0,0,0,0.32)] backdrop-blur-md sm:top-20 sm:px-5 sm:text-xs"
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#D7193F] align-middle" />
        {moment}
      </div>

      {showHobbyCard && !detailsDismissed && (
        <LandmarkDetailPanel
          landmarkOverride="charleston-hockey-arena"
          onClose={() => setDetailsDismissed(true)}
        />
      )}
    </>
  );
}
