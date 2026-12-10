"use client";

import { CheckCircle2, Compass, FileText, MapPin, ShieldCheck, X } from "lucide-react";
import { PROFILE } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function StoryModal() {
  const activeModal = useWorldStore((s) => s.activeModal);
  const setActiveModal = useWorldStore((s) => s.setActiveModal);

  if (activeModal !== "story") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Joshua May Story"
      className="no-print pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#1C2B29]/20 p-4 backdrop-blur-[2px] sm:p-8"
      onClick={() => setActiveModal(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-scroll relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(28,43,41,0.24)] backdrop-blur-xl sm:p-8"
      >
        <button
          type="button"
          onClick={() => setActiveModal(null)}
          aria-label="Close story modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F3EA] text-[#354945] transition-colors hover:bg-[#EAE4D6] hover:text-[#1C2B29]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header with Avatar */}
        <div className="flex flex-col items-start gap-4 pr-10 sm:flex-row sm:items-center">
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            width={76}
            height={76}
            className="h-18 w-18 shrink-0 rounded-full border-2 border-[#E0B24C] bg-[#EAF5F8] object-cover shadow-sm"
          />
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF7F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#2E6A51]">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#C94832]">
                <ShieldCheck className="h-3 w-3" />
                {PROFILE.clearance}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1C2B29] sm:text-3xl">
              {PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-[#4F635E]">
              {PROFILE.title} · {PROFILE.experienceYears} Experience
            </p>
          </div>
        </div>

        {/* Narrative Bio */}
        <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#354945]">
          <p className="font-serif text-lg font-medium text-[#1C2B29]">
            {PROFILE.headline}
          </p>
          {PROFILE.bio.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Career Highlights */}
        <div className="mt-6 rounded-2xl bg-[#F6F3EA] p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C2B29]">
            Measurable Impact
          </h3>
          <ul className="mt-3 space-y-2.5">
            {PROFILE.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#354945] sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3D7A5E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1C2B29] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F4744]"
          >
            <Compass className="h-4 w-4" />
            Explore 3D Charleston
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("resume")}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#1C2B29]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#1C2B29] transition-colors hover:bg-[#F6F3EA]"
          >
            <FileText className="h-4 w-4" />
            Open Full Resume
          </button>
        </div>
      </div>
    </div>
  );
}
