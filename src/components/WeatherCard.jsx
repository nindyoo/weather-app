// src/components/WeatherCard.jsx
export default function WeatherCard({ weather, onAddFavorite }) {
  const { name, main, weather: conditions, wind } = weather;

  return (
    <div style={{ textAlign: "center", marginTop: "1rem" }}>
      <h2 style={{ fontSize: "24px", margin: "0 0 4px" }}>{name}</h2>
      <p style={{ fontSize: "48px", fontWeight: "bold", margin: "0" }}>{Math.round(main.temp)}°C</p>
      <p style={{ fontSize: "16px", color: "#555", textTransform: "capitalize", margin: "4px 0" }}>
        {conditions[0].description}
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "24px", margin: "12px 0", fontSize: "13px", color: "#777" }}>
        <span>💧 Humidity: {main.humidity}%</span>
        <span>🌡 Feels like: {Math.round(main.feels_like)}°C</span>
        <span>💨 Wind: {wind.speed} m/s</span>
      </div>
      <button
        onClick={onAddFavorite}
        style={{ marginTop: "8px", padding: "6px 16px", borderRadius: "20px", border: "1px solid #ccc", cursor: "pointer", fontSize: "13px" }}
      >
        ★ Simpan ke Favorit
      </button>
    </div>
  );
}