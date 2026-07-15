import { useEffect, useState } from "react";
import api from "../api";
import Spinner from "../components/Spinner";
import usePageTitle from "../hooks/usePageTitle";

function Gallery() {
  const [designs, setDesigns] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/designs/")
      .then((res) => {
        setDesigns(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Couldn't load designs. Is the Django server running?");
        setLoading(false);
        console.error(err);
      });

    api
      .get("/categories/")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);
  usePageTitle("Portfolio");   // Gallery.jsx


  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const filteredDesigns =
    activeCategory === "all"
      ? designs
      : activeCategory === "favorites"
      ? designs.filter((d) => favorites.includes(d.id))
      : designs.filter((d) => d.category && d.category.slug === activeCategory);

  if (loading) return <Spinner />;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Portfolio</h1>

      <div className="filter-bar">
        <button
          className={activeCategory === "all" ? "filter-btn active" : "filter-btn"}
          onClick={() => setActiveCategory("all")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={activeCategory === cat.slug ? "filter-btn active" : "filter-btn"}
            onClick={() => setActiveCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
        <button
          className={activeCategory === "favorites" ? "filter-btn active" : "filter-btn"}
          onClick={() => setActiveCategory("favorites")}
        >
          ❤️ Favorites
        </button>
      </div>

      {filteredDesigns.length === 0 ? (
        <p>No designs in this category yet.</p>
      ) : (
        <div className="gallery-grid">
          {filteredDesigns.map((design) => (
            <div className="gallery-item" key={design.id}>
              <button
                className={favorites.includes(design.id) ? "fav-btn active" : "fav-btn"}
                onClick={() => toggleFavorite(design.id)}
                aria-label="Toggle favorite"
              >
                {favorites.includes(design.id) ? "❤️" : "🤍"}
              </button>
              <img src={design.image} alt={design.title} />
              <h3>{design.title}</h3>
              {design.category && <p className="category-tag">{design.category.name}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;