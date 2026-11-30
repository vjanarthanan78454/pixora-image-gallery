import { useMemo, useState } from "react";

import ImageCard from "./components/ImageCard";
import Lightbox from "./components/Lightbox";

import images from "./data/images";

import "./App.css";

function App() {

  // React state management
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Get unique image categories
  const categories = [
    "All",
    ...new Set(images.map((image) => image.category))
  ];

  // Search, filter and sort images
  const filteredImages = useMemo(() => {

    let result = [...images];

    // Search by image title
    if (search.trim()) {
      result = result.filter((image) =>
        image.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (category !== "All") {
      result = result.filter(
        (image) => image.category === category
      );
    }

    // Show only favorite images
    if (showFavorites) {
      result = result.filter(
        (image) => favorites.includes(image.id)
      );
    }

    // Sort alphabetically
    if (sort === "az") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (sort === "za") {
      result.sort((a, b) =>
        b.title.localeCompare(a.title)
      );
    }

    return result;

  }, [search, category, sort, favorites, showFavorites]);

  // Add or remove favorite images
  const toggleFavorite = (id) => {

    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  };

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setShowFavorites(false);
  };

  return (
    <>

      {/* Website Header */}
      <header className="header">

        <div className="brand">
          <span className="brand-icon">◈</span>
          <h2>PIXORA</h2>
        </div>

        <p>Explore the world through images.</p>

      </header>

      <main className="container">

        {/* Hero Section */}
        <section className="hero">

          <span className="eyebrow">
            VISUAL COLLECTION
          </span>

          <h1>
            Discover Beautiful
            <span> Moments.</span>
          </h1>

          <p>
            Explore a curated collection of stunning
            photographs from around the world.
          </p>

        </section>

        {/* Search and Filter Section */}
        <section className="controls">

          <input
            type="search"
            placeholder="Search images..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <select
            value={sort}
            onChange={(event) =>
              setSort(event.target.value)
            }
          >

            <option value="default">Default order</option>
            <option value="az">Title A-Z</option>
            <option value="za">Title Z-A</option>

          </select>

          <button
            className={
              showFavorites ? "active-filter" : ""
            }
            onClick={() =>
              setShowFavorites(!showFavorites)
            }
          >
            ♥ Favorites ({favorites.length})
          </button>

        </section>

        {/* Gallery Heading */}
        <section className="gallery-heading">

          <div>

            <h2>
              {showFavorites
                ? "Favorite Images"
                : "Explore Gallery"}
            </h2>

            <p>
              {filteredImages.length} images found
            </p>

          </div>

        </section>

        {/* Dynamic Image Gallery */}
        <section className="gallery">

          {filteredImages.length > 0 ? (

            filteredImages.map((image) => (

              <ImageCard
                key={image.id}
                image={image}
                onImageClick={setSelectedImage}
                isFavorite={favorites.includes(image.id)}
                onToggleFavorite={toggleFavorite}
              />

            ))

          ) : (

            <div className="empty-state">

              <h3>No images found!</h3>

              <p>
                Try another search or category.
              </p>

              <button onClick={resetFilters}>
                Reset Filters
              </button>

            </div>

          )}

        </section>

      </main>

      {/* Website Footer */}
      <footer className="footer">

        <p>
          © 2026 PIXORA — Dynamic Image Gallery
        </p>

        <p>
          Built with React and Vite
        </p>

      </footer>

      {/* Image Preview Lightbox */}
      <Lightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

    </>
  );

}

export default App;