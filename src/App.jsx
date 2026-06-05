// src/App.jsx
import { useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { getWeatherType, getFavorites, addFavorite } from "./utils/weatherHelpers";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherAnimation from "./components/WeatherAnimation";
import FavoritesList from "./components/FavoritesList";

export default function App() {
  const { weather, loading, error, fetchWeather } = useWeather();
  const [favorites, setFavorites] = useState(getFavorites());

  const weatherType = weather ? getWeatherType(weather.weather[0].id) : null;

  const handleAddFavorite = () => {
    if (weather) {
      addFavorite(weather.name);
      setFavorites(getFavorites());
    }
  };

  const handleUpdateFavorites = () => {
    setFavorites(getFavorites());
  };

  return (
    <div style={{ maxWidth: "480px", margin: "40px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>🌤 Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      <FavoritesList
        favorites={favorites}
        onSelect={fetchWeather}
        onUpdate={handleUpdateFavorites}
      />

      {loading && <p style={{ textAlign: "center", color: "#888" }}>Memuat...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

      {weather && (
        <>
          <WeatherAnimation type={weatherType} />
          <WeatherCard weather={weather} onAddFavorite={handleAddFavorite} />
        </>
      )}
    </div>
  );
}
