import { create } from "zustand";
import type { ActiveModal, LandmarkId, TimeOfDay, ViewMode } from "@/types/world";
import { LANDMARK_ORDER } from "@/data/worldData";

interface WorldState {
  selectedLandmark: LandmarkId | null;
  hoveredLandmark: LandmarkId | null;
  isLoaded: boolean;
  hasEntered: boolean;
  timeOfDay: TimeOfDay;
  rinkMode: boolean;
  viewMode: ViewMode;
  soundEnabled: boolean;
  directoryOpen: boolean;
  activeModal: ActiveModal;
  spotlightMode: boolean;
  cameraResetTick: number;

  setSelectedLandmark: (id: LandmarkId | null) => void;
  setHoveredLandmark: (id: LandmarkId | null) => void;
  setIsLoaded: (loaded: boolean) => void;
  setHasEntered: (entered: boolean) => void;
  toggleTimeOfDay: () => void;
  toggleRinkMode: () => void;
  setTimeOfDay: (mode: TimeOfDay) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
  toggleSound: () => void;
  setDirectoryOpen: (open: boolean) => void;
  toggleDirectory: () => void;
  setActiveModal: (modal: ActiveModal) => void;
  toggleSpotlightMode: () => void;
  setSpotlightMode: (active: boolean) => void;
  resetCamera: () => void;
  stepTour: (direction: 1 | -1) => void;
  visitLandmarkFromModal: (id: LandmarkId) => void;
  closeAllOverlays: () => void;
}

export const useWorldStore = create<WorldState>((set, get) => ({
  selectedLandmark: null,
  hoveredLandmark: null,
  isLoaded: false,
  hasEntered: false,
  timeOfDay: "day",
  rinkMode: false,
  viewMode: "3d",
  soundEnabled: false,
  directoryOpen: false,
  activeModal: null,
  spotlightMode: false,
  cameraResetTick: 0,

  setSelectedLandmark: (id) =>
    set({
      selectedLandmark: id,
      activeModal: null,
      directoryOpen: false,
      spotlightMode: false,
    }),

  setHoveredLandmark: (id) => set({ hoveredLandmark: id }),
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  setHasEntered: (entered) => set({ hasEntered: entered }),

  toggleTimeOfDay: () =>
    set((s) => ({ timeOfDay: s.timeOfDay === "day" ? "sunset" : "day" })),

  toggleRinkMode: () =>
    set((s) => ({
      rinkMode: !s.rinkMode,
      viewMode: "3d",
      directoryOpen: false,
      selectedLandmark: null,
      activeModal: null,
      spotlightMode: false,
    })),

  setTimeOfDay: (mode) => set({ timeOfDay: mode }),

  setViewMode: (mode) =>
    set({
      viewMode: mode,
      directoryOpen: false,
      selectedLandmark: mode === "atlas" ? null : get().selectedLandmark,
    }),

  toggleViewMode: () =>
    set((s) => ({
      viewMode: s.viewMode === "3d" ? "atlas" : "3d",
      directoryOpen: false,
      selectedLandmark: s.viewMode === "3d" ? null : s.selectedLandmark,
    })),

  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  setDirectoryOpen: (open) => set({ directoryOpen: open }),
  toggleDirectory: () => set((s) => ({ directoryOpen: !s.directoryOpen })),

  setActiveModal: (modal) =>
    set({
      activeModal: modal,
      directoryOpen: false,
      selectedLandmark: modal ? null : get().selectedLandmark,
      spotlightMode: false,
    }),

  toggleSpotlightMode: () =>
    set((s) => ({
      spotlightMode: !s.spotlightMode,
      selectedLandmark: null,
      activeModal: null,
      directoryOpen: false,
    })),

  setSpotlightMode: (active) => set({ spotlightMode: active }),

  resetCamera: () =>
    set((s) => ({
      selectedLandmark: null,
      activeModal: null,
      directoryOpen: false,
      cameraResetTick: s.cameraResetTick + 1,
    })),

  stepTour: (direction) => {
    const current = get().selectedLandmark;
    if (!current) {
      set({
        selectedLandmark: LANDMARK_ORDER[0],
        activeModal: null,
        directoryOpen: false,
        spotlightMode: false,
      });
      return;
    }
    const idx = LANDMARK_ORDER.indexOf(current);
    const nextIdx =
      (idx + direction + LANDMARK_ORDER.length) % LANDMARK_ORDER.length;
    set({
      selectedLandmark: LANDMARK_ORDER[nextIdx],
      activeModal: null,
      directoryOpen: false,
      spotlightMode: false,
    });
  },

  visitLandmarkFromModal: (id) =>
    set({
      viewMode: "3d",
      activeModal: null,
      directoryOpen: false,
      spotlightMode: false,
      selectedLandmark: id,
    }),

  closeAllOverlays: () =>
    set({
      selectedLandmark: null,
      activeModal: null,
      directoryOpen: false,
      spotlightMode: false,
    }),
}));
