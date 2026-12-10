"use client";

import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { LANDMARK_BY_ID, LANDMARKS } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function LandmarkDetailPanel() {
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const setSelectedLandmark = useWorldStore((s) => s.setSelectedLandmark);
  const stepTour = useWorldStore((s) => s.stepTour);

  if (!selectedLandmark) return null;

  const cfg = LANDMARK_BY_ID[selectedLandmark];

  return (
    <aside
      aria-label={cfg.name}
      className="no-print pointer-events-auto fixed bottom-16 left-3 right-3 z-30 flex max-h-[68vh] flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_20px_60px_rgba(28,43,41,0.2)] backdrop-blur-xl md:bottom-auto md:left-auto md:right-6 md:top-20 md:max-h-[calc(100vh-11rem)] md:w-[410px]"
    >
      {/* Top Color Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#1C2B29]/8 px-5 pb-4 pt-5">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
              style={{ backgroundColor: cfg.accentColor }}
            >
              {cfg.category}
            </span>
            <span className="font-mono text-[11px] text-[#5B6E69]">
              {cfg.timeframe}
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold leading-tight text-[#1C2B29]">
            {cfg.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-[#4F635E]">
            {cfg.roleTitle} · {cfg.organization}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedLandmark(null)}
          aria-label="Close landmark card"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6F3EA] text-[#354945] transition-colors hover:bg-[#EAE4D6] hover:text-[#1C2B29]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="editorial-scroll flex-1 space-y-4 overflow-y-auto px-5 py-4">
        <p className="text-sm leading-relaxed text-[#354945]">{cfg.summary}</p>

        {/* Tinted Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {cfg.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl px-3.5 py-2.5"
              style={{ backgroundColor: cfg.tintBg }}
            >
              <p className="font-serif text-base font-bold text-[#1C2B29]">
                {m.value}
              </p>
              <p className="text-[11px] font-medium text-[#5B6E69]">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Structured Highlights */}
        <div className="space-y-3">
          {cfg.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C2B29]">
                {sec.heading}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#425752]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {cfg.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#1C2B29]/10 bg-[#F6F3EA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2A3E3A]"
            >
              {tag}
            </span>
          ))}
        </div>

        {cfg.links && cfg.links.length > 0 && (
          <div className="pt-1">
            {cfg.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2B29] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F4744]"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Guided Tour Footer */}
      <div className="flex items-center justify-between border-t border-[#1C2B29]/8 bg-[#FAF8F3] px-4 py-3">
        <button
          type="button"
          onClick={() => stepTour(-1)}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-[#354945] transition-colors hover:bg-white hover:text-[#1C2B29]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Prev
        </button>

        <span className="font-mono text-[11px] font-medium text-[#5B6E69]">
          Stop {cfg.order} of {LANDMARKS.length}
        </span>

        <button
          type="button"
          onClick={() => stepTour(1)}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#1C2B29] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F4744]"
        >
          Next
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
