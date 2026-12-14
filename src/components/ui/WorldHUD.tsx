"use client";

import { useEffect } from "react";
import { useWorldStore } from "@/store/worldStore";
import { TopNavBar } from "./TopNavBar";
import { BottomControls } from "./BottomControls";
import { LandmarkDetailPanel } from "./LandmarkDetailPanel";
import { StoryModal } from "./StoryModal";
import { ResumeModal } from "./ResumeModal";
import { ContactModal } from "./ContactModal";
import { AtlasFallbackView } from "./AtlasFallbackView";
import { RinkShowcasePanel } from "./RinkShowcasePanel";

export function WorldHUD() {
  const closeAllOverlays = useWorldStore((s) => s.closeAllOverlays);
  const toggleSpotlightMode = useWorldStore((s) => s.toggleSpotlightMode);
  const stepTour = useWorldStore((s) => s.stepTour);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "Escape") {
        closeAllOverlays();
        return;
      }

      if (isInput) return;

      if (e.key === "e" || e.key === "E") {
        e.preventDefault();
        toggleSpotlightMode();
      } else if (e.key === "ArrowRight") {
        stepTour(1);
      } else if (e.key === "ArrowLeft") {
        stepTour(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllOverlays, stepTour, toggleSpotlightMode]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      <TopNavBar />
      <BottomControls />
      <LandmarkDetailPanel />
      <StoryModal />
      <ResumeModal />
      <ContactModal />
      <AtlasFallbackView />
      <RinkShowcasePanel />
    </div>
  );
}

export default WorldHUD;
