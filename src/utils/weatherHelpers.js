// src/utils/weatherHelpers.js

export function getWeatherType(weatherId) {
  if (weatherId >= 200 && weatherId < 300) return "thunderstorm";
  if (weatherId >= 300 && weatherId < 600) return "rain";
  if (weatherId >= 600 && weatherId < 700) return "snow";
  if (weatherId >= 700 && weatherId < 800) return "fog";
  if (weatherId === 800) return "clear";
  if (weatherId > 800) return "cloudy";
  return "clear";
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

export function addFavorite(city) {
  const favs = getFavorites();
  if (!favs.includes(city)) {
    localStorage.setItem("favorites", JSON.stringify([...favs, city]));
  }
}

export function removeFavorite(city) {
  const favs = getFavorites().filter((f) => f !== city);
  localStorage.setItem("favorites", JSON.stringify(favs));
}