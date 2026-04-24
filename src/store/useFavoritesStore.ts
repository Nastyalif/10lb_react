import { create } from "zustand";

/** Фільтр галереї за статусом «вибране» (глобальний стан) */
export type FavoritesGalleryFilter = "all" | "favorites_only";

type FavoritesState = {
  /** id фото у вибраному */
  favoriteIds: Set<string>;
  /** Показувати всі фото або лише з вибраного */
  galleryFilter: FavoritesGalleryFilter;
  toggleFavorite: (photoId: string) => void;
  isFavorite: (photoId: string) => boolean;
  setGalleryFilter: (filter: FavoritesGalleryFilter) => void;
  /** Очистити лише колекцію вибраного */
  clearFavorites: () => void;
  /** Скинути весь стор вибраного до початкового стану */
  resetFavoritesStore: () => void;
};

const initialFavoriteIds = new Set<string>();
const initialGalleryFilter: FavoritesGalleryFilter = "all";

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: new Set(initialFavoriteIds),
  galleryFilter: initialGalleryFilter,

  toggleFavorite: (photoId) =>
    set((state) => {
      const next = new Set(state.favoriteIds);
      if (next.has(photoId)) next.delete(photoId);
      else next.add(photoId);
      return { favoriteIds: next };
    }),

  isFavorite: (photoId) => get().favoriteIds.has(photoId),

  setGalleryFilter: (galleryFilter) => set({ galleryFilter }),

  clearFavorites: () => set({ favoriteIds: new Set() }),

  resetFavoritesStore: () =>
    set({
      favoriteIds: new Set(),
      galleryFilter: initialGalleryFilter,
    }),
}));
