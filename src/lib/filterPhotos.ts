import type { Photo } from "../data/photos";
import type { CategoryFilter } from "../store/useDisplayStore";
import type { FavoritesGalleryFilter } from "../store/useFavoritesStore";

export function filterPhotos(
  photos: Photo[],
  categoryFilter: CategoryFilter,
  galleryFilter: FavoritesGalleryFilter,
  favoriteIds: Set<string>,
): Photo[] {
  return photos.filter((p) => {
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (galleryFilter === "favorites_only" && !favoriteIds.has(p.id)) return false;
    return true;
  });
}
