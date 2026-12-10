"use client";

import { GraduationCap, Mail, MapPin, Phone, Printer, ShieldCheck, X } from "lucide-react";
import { PROFILE, RESUME_DATA } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function ResumeModal() {
  const activeModal = useWorldStore((s) => s.activeModal);
  const setActiveModal = useWorldStore((s) => s.setActiveModal);
  const visitLandmarkFromModal = useWorldStore(
    (s) => s.visitLandmarkFromModal
  );

  if (activeModal !== "resume") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Joshua May Resume"
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#1C2B29]/20 p-4 backdrop-blur-[2px] sm:p-8"
      onClick={() => setActiveModal(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-scroll relative max-h-[84vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(28,43,41,0.24)] backdrop-blur-xl sm:p-8"
      >
        {/* Top Controls */}
        <div className="no-print absolute right-5 top-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F6F3EA] px-3.5 py-2 text-xs font-semibold text-[#1C2B29] transition-colors hover:bg-[#EAE4D6]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            aria-label="Close resume modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F3EA] text-[#354945] transition-colors hover:bg-[#EAE4D6] hover:text-[#1C2B29]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Resume Header */}
        <div className="border-b border-[#1C2B29]/10 pb-5 pr-24">
          <h2 className="font-serif text-2xl font-bold text-[#1C2B29] sm:text-3xl">
            {PROFILE.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#3D7A5E]">
            {PROFILE.title}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#4F635E]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" />
              {PROFILE.phone}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 underline-offset-2 hover:text-[#1C2B29] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <span className="inline-flex items-center gap-1 font-medium text-[#1C2B29]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#EB5E47]" />
              {PROFILE.clearance}
            </span>
          </div>
        </div>

        {/* Professional Profile */}
        <section className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B6E69]">
            Professional Profile
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#354945]">
            {RESUME_DATA.profileSummary}
          </p>
        </section>

        {/* Professional Experience */}
        <section className="mt-6 space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B6E69]">
            Professional Experience
          </h3>
          {RESUME_DATA.experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-[#1C2B29]/8 bg-[#FAF8F3] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-serif text-base font-bold text-[#1C2B29]">
                    {exp.role} · {exp.company}
                  </h4>
                  <p className="font-mono text-xs text-[#5B6E69]">
                    {exp.period}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => visitLandmarkFromModal(exp.landmarkId)}
                  className="no-print inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-sm transition-colors hover:bg-[#EB5E47] hover:text-white"
                >
                  <MapPin className="h-3 w-3" />
                  Visit 3D Landmark
                </button>
              </div>

              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#354945] sm:text-sm">
                {exp.bullets.map((b) => (
                  <li key={b.title}>
                    <strong className="text-[#1C2B29]">{b.title}:</strong>{" "}
                    {b.detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Technical Competencies */}
        <section className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B6E69]">
            Technical Competencies
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {RESUME_DATA.competencies.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[#1C2B29]/8 bg-white p-3.5"
              >
                <p className="text-xs font-bold text-[#1C2B29]">
                  {group.category}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#F6F3EA] px-2.5 py-0.5 font-mono text-[11px] text-[#2A3E3A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-6 rounded-2xl border border-[#1C2B29]/8 bg-[#FFF2EC]/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#D46B43]" />
              <div>
                <p className="font-serif text-sm font-bold text-[#1C2B29]">
                  {RESUME_DATA.education.degree}
                </p>
                <p className="text-xs text-[#4F635E]">
                  {RESUME_DATA.education.note}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                visitLandmarkFromModal(RESUME_DATA.education.landmarkId)
              }
              className="no-print inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-sm transition-colors hover:bg-[#EB5E47] hover:text-white"
            >
              <MapPin className="h-3 w-3" />
              Visit 3D Landmark
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
