"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, Eye, EyeOff, MapPin, Play, X } from "lucide-react";
import { LANDMARKS, PROFILE } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";
import type { ActiveModal } from "@/types/world";

export function TopNavBar() {
  const activeModal = useWorldStore((s) => s.activeModal);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const directoryOpen = useWorldStore((s) => s.directoryOpen);
  const spotlightMode = useWorldStore((s) => s.spotlightMode);
  const rinkMode = useWorldStore((s) => s.rinkMode);
  const viewMode = useWorldStore((s) => s.viewMode);

  const toggleDirectory = useWorldStore((s) => s.toggleDirectory);
  const setDirectoryOpen = useWorldStore((s) => s.setDirectoryOpen);
  const setSelectedLandmark = useWorldStore((s) => s.setSelectedLandmark);
  const setActiveModal = useWorldStore((s) => s.setActiveModal);
  const toggleSpotlightMode = useWorldStore((s) => s.toggleSpotlightMode);
  const resetCamera = useWorldStore((s) => s.resetCamera);
  const closeAllOverlays = useWorldStore((s) => s.closeAllOverlays);
  const toggleRinkMode = useWorldStore((s) => s.toggleRinkMode);
  const setViewMode = useWorldStore((s) => s.setViewMode);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        directoryOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDirectoryOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, [directoryOpen, setDirectoryOpen]);

  const hasOpenOverlay = activeModal !== null || selectedLandmark !== null;

  const navModalButtons: { id: Exclude<ActiveModal, null>; label: string }[] = [
    { id: "story", label: "My Story" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-1.5 px-2.5 pt-3 sm:gap-2 sm:px-6 sm:pt-4">
      {/* Top-Left Circular Logo Crest */}
      <button
        type="button"
        onClick={() => {
          if (rinkMode) toggleRinkMode();
          setViewMode("3d");
          resetCamera();
        }}
        title={`${PROFILE.name} — Return to Charleston Overview`}
        aria-label="Return to Charleston Overview"
        className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/95 shadow-[0_6px_24px_rgba(28,43,41,0.12)] backdrop-blur-md transition-transform hover:scale-105 sm:h-11 sm:w-11"
      >
        <span className="font-serif flex h-6.5 w-6.5 items-center justify-center rounded-full border-2 border-[#E0B24C] bg-[#234236] text-[11px] font-bold tracking-tight text-[#FFF4CC] sm:h-8 sm:w-8 sm:text-xs">
          {PROFILE.initials}
        </span>
      </button>

      {/* Top-Center Floating White Pill Bar */}
      <div ref={dropdownRef} className="pointer-events-auto relative min-w-0 max-w-full">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-0.5 rounded-full border border-white/80 bg-white/95 px-1 py-1 shadow-[0_8px_28px_rgba(28,43,41,0.12)] backdrop-blur-md sm:gap-1 sm:px-2.5 sm:py-1.5"
        >
          {!rinkMode && <button
            type="button"
            onClick={toggleDirectory}
            aria-expanded={directoryOpen}
            className={`flex items-center gap-0.5 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-semibold transition-colors sm:gap-1 sm:px-3.5 sm:py-1.5 sm:text-sm ${
              directoryOpen
                ? "bg-[#1C2B29] text-white"
                : "text-[#1C2B29] hover:bg-[#F6F3EA]"
            }`}
          >
            <span className="sm:hidden">Explore</span>
            <span className="hidden sm:inline">Explore World</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform sm:h-3.5 sm:w-3.5 ${
                directoryOpen ? "rotate-180" : ""
              }`}
            />
          </button>}

          {!rinkMode && <span className="mx-0.5 h-3.5 w-px bg-[#1C2B29]/10 sm:h-4" />}

          {navModalButtons.map((btn) => {
            const isActive = activeModal === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveModal(isActive ? null : btn.id)}
                className={`whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-sm ${
                  isActive
                    ? "bg-[#EB5E47] text-white shadow-sm"
                    : "text-[#354945] hover:bg-[#F6F3EA] hover:text-[#1C2B29]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </nav>

        {/* Explore World Dropdown Directory */}
        {directoryOpen && (
          <div className="editorial-scroll absolute left-1/2 top-full mt-2.5 max-h-[72vh] w-[min(90vw,360px)] -translate-x-1/2 overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-3 shadow-[0_18px_45px_rgba(28,43,41,0.18)] backdrop-blur-xl">
            <div className="mb-2 flex items-center justify-between px-2 pt-1">
              <div>
                <p className="font-serif text-sm font-semibold text-[#1C2B29]">
                  Charleston Landmarks
                </p>
                <p className="text-[11px] text-[#5B6E69]">
                  Downtown · Mount Pleasant · Daniel Island
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setViewMode("3d");
                  setSelectedLandmark(LANDMARKS[0].id);
                }}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#EB5E47] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition-transform hover:scale-105"
              >
                <Play className="h-3 w-3 fill-current" />
                Tour
              </button>
            </div>

            <div className="space-y-1">
              {LANDMARKS.map((lm) => {
                const isSelected = selectedLandmark === lm.id;
                return (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => {
                      setViewMode("3d");
                      setSelectedLandmark(lm.id);
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-[#F6F3EA]"
                        : "hover:bg-[#F6F3EA]/70"
                    }`}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm"
                      style={{ backgroundColor: lm.accentColor }}
                    >
                      {lm.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C2B29]">
                        {lm.name}
                      </p>
                      <p className="truncate text-[11px] text-[#5B6E69]">
                        {lm.subtitle}
                      </p>
                    </div>
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#889B96]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Top-Right Circular Spotlight Eye / Close Button */}
      {rinkMode ? null : hasOpenOverlay ? (
        <button
          type="button"
          onClick={closeAllOverlays}
          aria-label="Close panel"
          title="Close (Esc)"
          className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#1C2B29] shadow-[0_6px_24px_rgba(28,43,41,0.14)] backdrop-blur-md transition-transform hover:scale-105 sm:h-11 sm:w-11"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (viewMode !== "3d") setViewMode("3d");
            toggleSpotlightMode();
          }}
          aria-label="Toggle Spotlight Labels (E)"
          aria-pressed={spotlightMode}
          title="Spotlight Labels (Press E)"
          className={`pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border shadow-[0_6px_24px_rgba(28,43,41,0.14)] backdrop-blur-md transition-all hover:scale-105 sm:h-11 sm:w-11 ${
            spotlightMode
              ? "border-[#EB5E47] bg-[#EB5E47] text-white"
              : "border-white/80 bg-white/95 text-[#EB5E47]"
          }`}
        >
          {spotlightMode ? (
            <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
          ) : (
            <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
        </button>
      )}
    </header>
  );
}
