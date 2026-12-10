"use client";

import { useState } from "react";
import { Box, MapPin } from "lucide-react";
import { LANDMARKS, PROFILE } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";
import type { LandmarkCategory } from "@/types/world";

const CATEGORIES: ("All" | LandmarkCategory)[] = [
  "All",
  "Overview",
  "Career",
  "Innovation",
  "Roots",
  "Lifestyle",
];

export function AtlasFallbackView() {
  const viewMode = useWorldStore((s) => s.viewMode);
  const visitLandmarkFromModal = useWorldStore(
    (s) => s.visitLandmarkFromModal
  );
  const setViewMode = useWorldStore((s) => s.setViewMode);

  const [category, setCategory] = useState<"All" | LandmarkCategory>("All");

  if (viewMode !== "atlas") return null;

  const filtered =
    category === "All"
      ? LANDMARKS
      : LANDMARKS.filter((lm) => lm.category === category);

  return (
    <div className="editorial-scroll pointer-events-auto fixed inset-0 z-20 overflow-y-auto bg-gradient-to-b from-[#EAF5F8] via-[#F6F3EA] to-[#EAF5F8] px-4 pb-24 pt-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Atlas Hero Header */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[0_12px_36px_rgba(28,43,41,0.08)] backdrop-blur-md sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3D7A5E]">
              2D Charleston Town Atlas · {PROFILE.location}
            </p>
            <h1 className="font-serif mt-1 text-2xl font-bold text-[#1C2B29] sm:text-3xl">
              {PROFILE.name} — Career &amp; Craft Directory
            </h1>
            <p className="mt-1 text-sm text-[#4F635E]">
              Accessible directory of all {LANDMARKS.length} landmarks across
              Charleston, Mount Pleasant, Daniel Island, Sullivan&apos;s Island,
              and Isle of Palms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full bg-[#1C2B29] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F4744] sm:self-center"
          >
            <Box className="h-4 w-4" />
            Return to 3D Town
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-[#EB5E47] text-white shadow-sm"
                  : "border border-white/80 bg-white/90 text-[#354945] hover:bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 8 Landmark Cards Grid */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((lm) => (
            <article
              key={lm.id}
              className="flex flex-col justify-between rounded-3xl border border-white/80 bg-white/95 p-5 shadow-[0_10px_30px_rgba(28,43,41,0.08)] transition-transform hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: lm.accentColor }}
                  >
                    {lm.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#5B6E69]">
                    #{lm.order}
                  </span>
                </div>

                <h2 className="font-serif mt-3 text-lg font-bold leading-snug text-[#1C2B29]">
                  {lm.name}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#4F635E]">
                  {lm.organization} · {lm.timeframe}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#354945]">
                  {lm.summary}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {lm.metrics.slice(0, 2).map((m) => (
                    <div
                      key={m.label}
                      className="min-w-0 rounded-xl px-2.5 py-2"
                      style={{ backgroundColor: lm.tintBg }}
                    >
                      <p className="font-serif break-words text-xs font-bold leading-snug text-[#1C2B29]">
                        {m.value}
                      </p>
                      <p className="text-[10px] leading-tight text-[#5B6E69]">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3">
                <button
                  type="button"
                  onClick={() => visitLandmarkFromModal(lm.id)}
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#F6F3EA] px-4 py-2 text-xs font-semibold text-[#1C2B29] transition-colors hover:bg-[#1C2B29] hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Inspect in 3D
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
