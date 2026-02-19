import React, { useState } from "react";
import "./App.css";

const apiKey = "47147dfe0d9f4f47b0c164740251011";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = async () => {
    if (!city) return alert("Please enter a city or place!");
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
      } else {
        setWeather(data);
      }
    } catch (error) {
      console.error(error);
      setError("Error fetching weather data.");
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <div className="weather-card">
        <h1>Global Weather App</h1>
        <div className="search">
          <input
            type="text"
            value={city}
            placeholder="Enter city or place..."
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && getWeather()}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {loading && <p className="loading">Loading...</p>}
        {error && <p className="loading" style={{ color: "#ff6b6b" }}>{error}</p>}

        {weather && weather.location && weather.current && (
          <div className="weather-result">
            <h2>
              {weather.location.name}, {weather.location.country}
            </h2>
            <p>🌡 Temperature: {weather.current.temp_c}°C</p>
            <p>🌥 Weather: {weather.current.condition.text}</p>
            <p>💨 Wind: {weather.current.wind_kph} kph</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
