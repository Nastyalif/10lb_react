import { PHOTOS } from "../data/photos";
import { filterPhotos } from "../lib/filterPhotos";
import { useDisplayStore } from "../store/useDisplayStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { PhotoCard } from "./PhotoCard";

export function Gallery() {
  const categoryFilter = useDisplayStore((s) => s.categoryFilter);
  const viewMode = useDisplayStore((s) => s.viewMode);
  const galleryFilter = useFavoritesStore((s) => s.galleryFilter);
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds);

  const visible = filterPhotos(PHOTOS, categoryFilter, galleryFilter, favoriteIds);

  return (
    <section className="gallery" aria-label="Галерея фото">
      {visible.length === 0 ? (
        <p className="gallery__empty">Немає фото за поточними фільтрами.</p>
      ) : (
        <div className={`gallery__inner gallery__inner--${viewMode}`}>
          {visible.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </section>
  );
}
