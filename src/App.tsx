import { Gallery } from "./components/Gallery";
import { GalleryToolbar } from "./components/GalleryToolbar";

export default function App() {
  return (
    <div className="app">
      <GalleryToolbar />
      <main className="app__main">
        <Gallery />
      </main>
    </div>
  );
}
