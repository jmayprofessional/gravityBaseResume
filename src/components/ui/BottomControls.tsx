"use client";

import {
  CircleDot,
  Compass,
  LayoutGrid,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Box,
} from "lucide-react";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function BottomControls() {
  const hoveredLandmark = useWorldStore((s) => s.hoveredLandmark);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const activeModal = useWorldStore((s) => s.activeModal);
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const viewMode = useWorldStore((s) => s.viewMode);
  const spotlightMode = useWorldStore((s) => s.spotlightMode);
  const rinkMode = useWorldStore((s) => s.rinkMode);

  const toggleTimeOfDay = useWorldStore((s) => s.toggleTimeOfDay);
  const toggleRinkMode = useWorldStore((s) => s.toggleRinkMode);
  const toggleSound = useWorldStore((s) => s.toggleSound);
  const toggleViewMode = useWorldStore((s) => s.toggleViewMode);
  const resetCamera = useWorldStore((s) => s.resetCamera);

  if (activeModal !== null) return null;

  const hoveredCfg = hoveredLandmark ? LANDMARK_BY_ID[hoveredLandmark] : null;

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between gap-2 px-3 pb-3 sm:px-6 sm:pb-5">
      {/* Bottom-Left Hint / Live Hover Preview Pill */}
      {!selectedLandmark && viewMode === "3d" && !rinkMode ? (
        <div className="pointer-events-auto hidden max-w-md items-center gap-2.5 rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs text-[#354945] shadow-[0_8px_28px_rgba(28,43,41,0.12)] backdrop-blur-md sm:flex">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full transition-colors"
            style={{
              backgroundColor: hoveredCfg
                ? hoveredCfg.accentColor
                : spotlightMode
                  ? "#EB5E47"
                  : "#E0A94B",
            }}
          />
          {hoveredCfg ? (
            <span className="truncate font-medium text-[#1C2B29]">
              <strong>{hoveredCfg.name}</strong> · {hoveredCfg.subtitle}
            </span>
          ) : spotlightMode ? (
            <span>
              Spotlight active · Click any building pin or press{" "}
              <kbd className="rounded bg-[#F6F3EA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1C2B29]">
                E
              </kbd>
            </span>
          ) : (
            <span>
              Drag to explore · Click any building · Press{" "}
              <kbd className="rounded bg-[#F6F3EA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1C2B29]">
                E
              </kbd>{" "}
              for Spotlight
            </span>
          )}
        </div>
      ) : (
        <div />
      )}

      {/* Bottom-Right Pill Toolbar */}
      <div className="pointer-events-auto ml-auto flex items-center gap-1 rounded-full border border-white/80 bg-white/95 p-1 shadow-[0_8px_28px_rgba(28,43,41,0.12)] backdrop-blur-md">
        <button
          type="button"
          onClick={toggleRinkMode}
          title={rinkMode ? "Return to Town" : "Enter Rangers Game Night"}
          aria-label={rinkMode ? "Return to town view" : "Enter hockey rink experience"}
          aria-pressed={rinkMode}
          className={`flex h-9 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-colors ${
            rinkMode
              ? "bg-[#0B1D3A] text-white"
              : "text-[#354945] hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
          }`}
        >
          <CircleDot className="h-4 w-4" />
          <span className={rinkMode ? "" : "hidden sm:inline"}>
            {rinkMode ? "Back to town" : "Game night"}
          </span>
        </button>

        {!rinkMode && <button
          type="button"
          onClick={toggleTimeOfDay}
          title={
            timeOfDay === "day"
              ? "Switch to Golden-Hour Sunset"
              : "Switch to Charleston Daylight"
          }
          aria-label="Toggle Day or Golden-Hour Sunset"
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
            timeOfDay === "sunset"
              ? "bg-[#FCE3C8] text-[#C95C2C]"
              : "text-[#354945] hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
          }`}
        >
          {timeOfDay === "day" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>}

        <button
          type="button"
          onClick={toggleSound}
          title={
            rinkMode
              ? soundEnabled
                ? "Mute Game-Night Fanfare"
                : "Enable Game-Night Fanfare"
              : soundEnabled
                ? "Mute Harbor Breeze"
                : "Enable Harbor Breeze"
          }
          aria-label={
            rinkMode ? "Toggle Game-Night Fanfare" : "Toggle Ambient Sound"
          }
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
            soundEnabled
              ? "bg-[#E6F4F7] text-[#2F6F95]"
              : "text-[#354945] hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {!rinkMode && <span className="h-4 w-px bg-[#1C2B29]/10" />}

        {!rinkMode && <button
          type="button"
          onClick={toggleViewMode}
          title={
            viewMode === "3d" ? "Open 2D Town Atlas" : "Return to 3D Town"
          }
          aria-label="Toggle 2D Atlas View"
          className={`flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-colors ${
            viewMode === "atlas"
              ? "bg-[#1C2B29] text-white"
              : "text-[#354945] hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
          }`}
        >
          {viewMode === "3d" ? (
            <LayoutGrid className="h-4 w-4" />
          ) : (
            <Box className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">
            {viewMode === "3d" ? "Atlas" : "3D"}
          </span>
        </button>}

        {!rinkMode && <button
          type="button"
          onClick={resetCamera}
          title="Reset Camera Overview"
          aria-label="Reset Camera Overview"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#354945] transition-colors hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
        >
          <Compass className="h-4 w-4" />
        </button>}
      </div>
    </div>
  );
}
