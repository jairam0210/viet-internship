
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Try another city.");
      }

      const place = geoData.results[0];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
      );

      const data = await response.json();

      setWeather({
        city: place.name,
        country: place.country,
        temperature: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        wind: data.current.wind_speed_10m,
        condition: getCondition(data.current.weather_code),
      });
    } catch (err) {
      setError(err.message || "Unable to get weather data");
    } finally {
      setLoading(false);
    }
  };

  const getCondition = (code) => {
    if (code === 0) return "Clear Sky ☀️";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy 🌤️";
    if ([45, 48].includes(code)) return "Foggy 🌫️";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rainy 🌧️";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowy ❄️";
    if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";
    return "Weather Information";
  };

  return (
    <div className="app">
      <div className="weather-card">
        <h1>🌦️ Weather App</h1>
        <p className="subtitle">Discover the weather in your city</p>

        <form onSubmit={getWeather} className="search-form">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.city}, {weather.country}</h2>
            <h1 className="temperature">
              {weather.temperature}°C
            </h1>
            <h3>{weather.condition}</h3>

            <p>Feels Like: {weather.feelsLike}°C</p>

            <div className="details">
              <div className="detail-box">
                <span>💧</span>
                <h3>{weather.humidity}%</h3>
                <p>Humidity</p>
              </div>

              <div className="detail-box">
                <span>💨</span>
                <h3>{weather.wind} km/h</h3>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        )}

        {!weather && !error && (
          <p className="message">Search for a city to see its weather!</p>
        )}

        <footer>Powered by Open-Meteo API</footer>
      </div>
    </div>
  );
}

export default App;
