import type { Photo } from "../data/photos";
import { useDisplayStore } from "../store/useDisplayStore";
import { useFavoritesStore } from "../store/useFavoritesStore";

type Props = { photo: Photo };

export function PhotoCard({ photo }: Props) {
  const viewMode = useDisplayStore((s) => s.viewMode);
  const isFavorite = useFavoritesStore((s) => s.favoriteIds.has(photo.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);

  const layoutClass = viewMode === "grid" ? "photo-card--grid" : "photo-card--list";

  return (
    <article className={`photo-card ${layoutClass}`}>
      <div className="photo-card__media">
        <img src={photo.src} alt="" loading="lazy" width={800} height={600} />
        <button
          type="button"
          className={`photo-card__fav ${isFavorite ? "photo-card__fav--on" : ""}`}
          onClick={() => toggleFavorite(photo.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Прибрати з вибраного" : "Додати до вибраного"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      <div className="photo-card__body">
        <h2 className="photo-card__title">{photo.title}</h2>
        <p className="photo-card__cat">{photo.category}</p>
      </div>
    </article>
  );
}
