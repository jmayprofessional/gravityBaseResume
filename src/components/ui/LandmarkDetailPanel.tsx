"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { LANDMARK_BY_ID, LANDMARKS } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";
import type { LandmarkConfig, LandmarkId } from "@/types/world";

export function LandmarkDetailPanel({
  landmarkOverride,
  onClose,
}: {
  landmarkOverride?: LandmarkId;
  onClose?: () => void;
} = {}) {
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const setSelectedLandmark = useWorldStore((s) => s.setSelectedLandmark);
  const stepTour = useWorldStore((s) => s.stepTour);
  const activeLandmark = landmarkOverride ?? selectedLandmark;

  if (!activeLandmark) return null;

  const cfg = LANDMARK_BY_ID[activeLandmark];

  return (
    <aside
      aria-label={cfg.name}
      className="no-print pointer-events-auto fixed bottom-16 left-3 right-3 z-30 flex max-h-[74vh] flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_20px_60px_rgba(28,43,41,0.2)] backdrop-blur-xl md:bottom-auto md:left-auto md:right-6 md:top-16 md:max-h-[calc(100vh-8rem)] md:w-[460px]"
    >
      {/* Top Color Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#1C2B29]/8 px-5 pb-4 pt-5">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
              style={{ backgroundColor: cfg.accentColor }}
            >
              {cfg.category}
            </span>
            <span className="font-mono text-xs text-[#5B6E69]">
              {cfg.timeframe}
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold leading-tight text-[#1C2B29]">
            {cfg.name}
          </h2>
          <p className="mt-0.5 text-sm font-medium text-[#4F635E]">
            {cfg.roleTitle} · {cfg.organization}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onClose) {
              onClose();
            } else {
              setSelectedLandmark(null);
            }
          }}
          aria-label="Close landmark card"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6F3EA] text-[#354945] transition-colors hover:bg-[#EAE4D6] hover:text-[#1C2B29]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="editorial-scroll flex-1 space-y-5 overflow-y-auto px-5 py-4">
        <p className="text-base leading-relaxed text-[#354945]">{cfg.summary}</p>

        {cfg.images && cfg.images.length > 0 && (
          <LandmarkImageCarousel
            key={cfg.id}
            label={cfg.name}
            images={cfg.images}
          />
        )}

        {/* Tinted Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {cfg.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl px-3.5 py-2.5"
              style={{ backgroundColor: cfg.tintBg }}
            >
              <p className="font-serif text-lg font-bold text-[#1C2B29]">
                {m.value}
              </p>
              <p className="text-xs font-medium text-[#5B6E69]">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Structured Highlights */}
        <div className="space-y-3">
          {cfg.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1C2B29]">
                {sec.heading}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#425752]">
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
              className="rounded-full border border-[#1C2B29]/10 bg-[#F6F3EA] px-2.5 py-1 font-mono text-xs font-medium text-[#2A3E3A]"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2B29] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2F4744]"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Guided Tour Footer */}
      {!landmarkOverride && (
        <div className="flex items-center justify-between border-t border-[#1C2B29]/8 bg-[#FAF8F3] px-4 py-3">
        <button
          type="button"
          onClick={() => stepTour(-1)}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-[#354945] transition-colors hover:bg-white hover:text-[#1C2B29]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Prev
        </button>

        <span className="font-mono text-xs font-medium text-[#5B6E69]">
          Stop {cfg.order} of {LANDMARKS.length}
        </span>

        <button
          type="button"
          onClick={() => stepTour(1)}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#1C2B29] px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#2F4744]"
        >
          Next
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        </div>
      )}
    </aside>
  );
}

function LandmarkImageCarousel({
  label,
  images,
}: {
  label: string;
  images: NonNullable<LandmarkConfig["images"]>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const hasMultipleImages = images.length > 1;

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <section
      aria-label={`${label} photos`}
      aria-roledescription={hasMultipleImages ? "carousel" : undefined}
      className="space-y-2"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#EAF5F8]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          sizes="(max-width: 768px) 90vw, 370px"
          className="object-contain"
        />
        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label={`Show previous ${label} photo`}
              className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1C2B29] shadow transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={`Show next ${label} photo`}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1C2B29] shadow transition-colors hover:bg-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-medium text-[#425752]">
          {activeImage.caption}
        </p>
        {hasMultipleImages && (
          <span className="shrink-0 font-mono text-xs text-[#5B6E69]">
            {activeIndex + 1} / {images.length}
          </span>
        )}
      </div>

      {hasMultipleImages && (
        <div className="flex justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}: ${image.caption}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                index === activeIndex
                  ? "w-5 bg-[#1C2B29]"
                  : "w-2 bg-[#1C2B29]/25 hover:bg-[#1C2B29]/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
