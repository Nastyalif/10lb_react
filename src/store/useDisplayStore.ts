import type { PhotoCategory } from "../data/photos";
import { create } from "zustand";

export type ViewMode = "grid" | "list";

/** «Усі» або конкретна категорія — фільтрація через глобальний стор */
export type CategoryFilter = "all" | PhotoCategory;

type DisplayState = {
  viewMode: ViewMode;
  categoryFilter: CategoryFilter;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
  setCategoryFilter: (category: CategoryFilter) => void;
  /** Скинути лише режим перегляду */
  resetViewToDefault: () => void;
  /** Скинути весь стор відображення */
  resetDisplayStore: () => void;
};

const defaultView: ViewMode = "grid";
const defaultCategory: CategoryFilter = "all";

export const useDisplayStore = create<DisplayState>((set) => ({
  viewMode: defaultView,
  categoryFilter: defaultCategory,

  setViewMode: (viewMode) => set({ viewMode }),

  toggleViewMode: () =>
    set((s) => ({
      viewMode: s.viewMode === "grid" ? "list" : "grid",
    })),

  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),

  resetViewToDefault: () => set({ viewMode: defaultView }),

  resetDisplayStore: () =>
    set({
      viewMode: defaultView,
      categoryFilter: defaultCategory,
    }),
}));
