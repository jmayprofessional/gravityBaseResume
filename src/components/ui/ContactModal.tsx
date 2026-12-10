"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send, ShieldCheck, X } from "lucide-react";
import { PROFILE } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function ContactModal() {
  const activeModal = useWorldStore((s) => s.activeModal);
  const setActiveModal = useWorldStore((s) => s.setActiveModal);

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (activeModal !== "contact") return null;

  const handleCopyEmail = async () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
    } catch {
      // Fallback already shows confirmation
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(
      `Hello Joshua — Portfolio Inquiry${name ? ` from ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name || "Visitor"} (${senderEmail || "no email provided"})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Joshua May"
      className="no-print pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#1C2B29]/20 p-4 backdrop-blur-[2px] sm:p-8"
      onClick={() => setActiveModal(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-scroll relative max-h-[84vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(28,43,41,0.24)] backdrop-blur-xl sm:p-8"
      >
        <button
          type="button"
          onClick={() => setActiveModal(null)}
          aria-label="Close contact modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F3EA] text-[#354945] transition-colors hover:bg-[#EAE4D6] hover:text-[#1C2B29]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="flex flex-col justify-between space-y-5 pr-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EE] px-3 py-1 text-[11px] font-semibold text-[#EB5E47]">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
              <h2 className="font-serif mt-3 text-2xl font-bold leading-tight text-[#1C2B29] sm:text-3xl">
                Let&apos;s build something great!
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4F635E]">
                Whether you&apos;re modernizing mission-critical platforms,
                scaling React/TypeScript &amp; Spring Boot architectures, or
                shipping practical AI workflows—let&apos;s connect.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl bg-[#F6F3EA] p-4 text-xs text-[#354945]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[#1C2B29]">
                  <Mail className="h-4 w-4 shrink-0 text-[#EB5E47]" />
                  <span className="break-all">{PROFILE.email}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C2B29] shadow-sm transition-colors hover:bg-[#1C2B29] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#3D7A5E]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 font-medium text-[#1C2B29]">
                <Phone className="h-4 w-4 shrink-0 text-[#3D7A5E]" />
                <span>{PROFILE.phone}</span>
              </div>

              <div className="flex items-center gap-2 font-medium text-[#1C2B29]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#2F6F95]" />
                <span>{PROFILE.clearance}</span>
              </div>
            </div>
          </div>

          {/* Right Column Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-semibold text-[#1C2B29]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-2xl border border-[#1C2B29]/12 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C2B29] outline-none transition-colors focus:border-[#EB5E47] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-xs font-semibold text-[#1C2B29]"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@organization.com"
                className="w-full rounded-2xl border border-[#1C2B29]/12 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C2B29] outline-none transition-colors focus:border-[#EB5E47] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1 block text-xs font-semibold text-[#1C2B29]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your team, project, or opportunity..."
                className="w-full resize-none rounded-2xl border border-[#1C2B29]/12 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C2B29] outline-none transition-colors focus:border-[#EB5E47] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#EB5E47] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D84E38]"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>

            {submitted && (
              <p className="text-center text-xs font-medium text-[#3D7A5E]">
                Opening your email client to send to {PROFILE.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
