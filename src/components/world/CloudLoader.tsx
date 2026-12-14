"use client";

import { useEffect, useState } from "react";
import { useWorldStore } from "@/store/worldStore";

export function CloudLoader() {
  const rinkMode = useWorldStore((s) => s.rinkMode);
  const isLoaded = useWorldStore((s) => s.isLoaded);
  const hasEntered = useWorldStore((s) => s.hasEntered);
  const setIsLoaded = useWorldStore((s) => s.setIsLoaded);
  const setHasEntered = useWorldStore((s) => s.setHasEntered);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(62), 180);
    const t2 = setTimeout(() => {
      setProgress(100);
      setIsLoaded(true);
    }, 450);
    const t3 = setTimeout(() => {
      setHasEntered(true);
    }, 1050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [setHasEntered, setIsLoaded]);

  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* Subtle permanent atmospheric corner clouds */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-between overflow-hidden px-2 pt-1 opacity-75 ${
          rinkMode ? "hidden" : ""
        }`}
      >
        <svg
          viewBox="0 0 260 95"
          className="h-16 w-48 text-white drop-shadow-sm sm:h-20 sm:w-64"
          fill="currentColor"
        >
          <circle cx="48" cy="52" r="36" fillOpacity="0.82" />
          <circle cx="96" cy="40" r="42" fillOpacity="0.86" />
          <circle cx="152" cy="50" r="34" fillOpacity="0.78" />
          <circle cx="198" cy="60" r="24" fillOpacity="0.72" />
        </svg>
        <svg
          viewBox="0 0 260 95"
          className="h-16 w-48 text-white drop-shadow-sm sm:h-20 sm:w-64"
          fill="currentColor"
        >
          <circle cx="62" cy="60" r="24" fillOpacity="0.72" />
          <circle cx="108" cy="50" r="34" fillOpacity="0.78" />
          <circle cx="164" cy="40" r="42" fillOpacity="0.86" />
          <circle cx="212" cy="52" r="36" fillOpacity="0.82" />
        </svg>
      </div>

      {/* Parting Cloud Curtain Loader */}
      {!hasEntered && (
        <div
          onClick={() => setHasEntered(true)}
          className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center transition-opacity duration-700 ${
            isLoaded ? "bg-[#EAF5F8]/40" : "bg-[#EAF5F8]"
          }`}
        >
          {/* Left parting cloud bank */}
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white via-white/95 to-transparent transition-transform duration-700 ease-out ${
              isLoaded ? "-translate-x-full" : "translate-x-0"
            }`}
          />
          {/* Right parting cloud bank */}
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-white via-white/95 to-transparent transition-transform duration-700 ease-out ${
              isLoaded ? "translate-x-full" : "translate-x-0"
            }`}
          />

          <div
            className={`relative z-10 flex flex-col items-center gap-3 rounded-3xl bg-white/90 px-8 py-6 shadow-xl backdrop-blur-md transition-all duration-500 ${
              isLoaded ? "scale-95 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 84 84">
                <circle
                  cx="42"
                  cy="42"
                  r="36"
                  fill="none"
                  stroke="#DDD7C8"
                  strokeWidth="4"
                />
                <circle
                  cx="42"
                  cy="42"
                  r="36"
                  fill="none"
                  stroke="#EB5E47"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="font-serif absolute text-lg font-bold tracking-tight text-[#1C2B29]">
                JM
              </span>
            </div>
            <div className="text-center">
              <p className="font-serif text-base font-semibold text-[#1C2B29]">
                Entering Charleston, SC
              </p>
              <p className="text-xs text-[#4F635E]">
                Joshua May · Full Stack Software Engineer
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
