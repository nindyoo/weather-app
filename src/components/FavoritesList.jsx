// src/components/FavoritesList.jsx
import { removeFavorite } from "../utils/weatherHelpers";

export default function FavoritesList({ favorites, onSelect, onUpdate }) {
  if (!favorites.length) return null;

  const handleRemove = (city) => {
    removeFavorite(city);
    onUpdate();
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <p style={{ fontSize: "13px", color: "#888", marginBottom: "6px" }}>Favorit:</p>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {favorites.map((city) => (
          <div key={city} style={{ display: "flex", alignItems: "center", gap: "4px", background: "#f0f0f0", borderRadius: "20px", padding: "4px 12px" }}>
            <span
              onClick={() => onSelect(city)}
              style={{ cursor: "pointer", fontSize: "13px" }}
            >
              {city}
            </span>
            <span
              onClick={() => handleRemove(city)}
              style={{ cursor: "pointer", fontSize: "11px", color: "#999" }}
            >
              ✕
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}