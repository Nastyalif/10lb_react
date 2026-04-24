import type { PhotoCategory } from "../data/photos";
import type { CategoryFilter } from "../store/useDisplayStore";
import { PHOTOS } from "../data/photos";
import { useDisplayStore } from "../store/useDisplayStore";
import { useFavoritesStore } from "../store/useFavoritesStore";

const CATEGORIES: PhotoCategory[] = ["природа", "місто", "архітектура"];

export function GalleryToolbar() {
  const viewMode = useDisplayStore((s) => s.viewMode);
  const setViewMode = useDisplayStore((s) => s.setViewMode);
  const toggleViewMode = useDisplayStore((s) => s.toggleViewMode);
  const resetViewToDefault = useDisplayStore((s) => s.resetViewToDefault);
  const resetDisplayStore = useDisplayStore((s) => s.resetDisplayStore);
  const categoryFilter = useDisplayStore((s) => s.categoryFilter);
  const setCategoryFilter = useDisplayStore((s) => s.setCategoryFilter);

  const galleryFilter = useFavoritesStore((s) => s.galleryFilter);
  const setGalleryFilter = useFavoritesStore((s) => s.setGalleryFilter);
  const clearFavorites = useFavoritesStore((s) => s.clearFavorites);
  const resetFavoritesStore = useFavoritesStore((s) => s.resetFavoritesStore);

  const favCount = useFavoritesStore((s) => s.favoriteIds.size);

  return (
    <header className="toolbar">
      <div className="toolbar__block">
        <h1 className="toolbar__title">Фотогалерея</h1>
        <p className="toolbar__meta">{PHOTOS.length} фото · у вибраному: {favCount}</p>
      </div>

      <div className="toolbar__block toolbar__controls">
        <div className="control-group" role="group" aria-label="Режим перегляду">
          <span className="control-group__label">Вигляд</span>
          <button
            type="button"
            className={`btn ${viewMode === "grid" ? "btn--active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            Сітка
          </button>
          <button
            type="button"
            className={`btn ${viewMode === "list" ? "btn--active" : ""}`}
            onClick={() => setViewMode("list")}
          >
            Список
          </button>
          <button type="button" className="btn btn--ghost" onClick={toggleViewMode}>
            Перемкнути
          </button>
        </div>

        <div className="control-group" role="group" aria-label="Фільтр за категорією">
          <span className="control-group__label">Категорія</span>
          <select
            className="select"
            value={categoryFilter}
            onChange={(e) => {
              const v = e.target.value;
              const next: CategoryFilter =
                v === "all" ? "all" : (v as PhotoCategory);
              setCategoryFilter(next);
            }}
          >
            <option value="all">Усі</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group" role="group" aria-label="Фільтр вибраного">
          <span className="control-group__label">Галерея</span>
          <button
            type="button"
            className={`btn ${galleryFilter === "all" ? "btn--active" : ""}`}
            onClick={() => setGalleryFilter("all")}
          >
            Усі фото
          </button>
          <button
            type="button"
            className={`btn ${galleryFilter === "favorites_only" ? "btn--active" : ""}`}
            onClick={() => setGalleryFilter("favorites_only")}
          >
            Лише вибране
          </button>
        </div>
      </div>

      <div className="toolbar__block toolbar__resets" role="group" aria-label="Скидання">
        <button type="button" className="btn btn--danger-outline" onClick={clearFavorites}>
          Очистити вибране
        </button>
        <button type="button" className="btn btn--ghost" onClick={resetViewToDefault}>
          Скинути вигляд
        </button>
        <button type="button" className="btn btn--secondary" onClick={resetDisplayStore}>
          Скинути налаштування відображення
        </button>
        <button type="button" className="btn btn--secondary" onClick={resetFavoritesStore}>
          Скинути стор вибраного
        </button>
      </div>
    </header>
  );
}
