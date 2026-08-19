import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "55180a2593e5fe56b00e80adfb1e5b9d";

  const getWeather = async () => {
  if (!city) return;

  try {
    // 1. Get weather data
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!weatherRes.ok) throw new Error("City not found");

    const weatherData = await weatherRes.json();

    // 2. Get AQI using lat & lon
    const { lat, lon } = weatherData.coord;

    const aqiRes = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );

    const aqiData = await aqiRes.json();

    // 3. Merge data
    setWeather({
      ...weatherData,
      aqi: aqiData.list[0],
    });

    setError("");
  } catch (err) {
    setError(err.message);
    setWeather(null);
  }
};

  const getAQIDescription = (aqi) => {
    switch (aqi) {
      case 1:
        return "Good 😊";
      case 2:
        return "Fair 🙂";
      case 3:
        return "Moderate 😐";
      case 4:
        return "Poor 😷";
      case 5:
        return "Very Poor ☠️";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>
      {error && <p className="error">{error}</p>}

  {weather && (
    <>
    <div className="aqi">
  <h3>🌫 Air Quality Index</h3>
  <p>
    AQI Level: <strong>{weather.aqi.main.aqi}</strong> (
    {getAQIDescription(weather.aqi.main.aqi)})
  </p>

  <div className="pollutants">
    <p>PM2.5: {weather.aqi.components.pm2_5} µg/m³</p>
    <p>PM10: {weather.aqi.components.pm10} µg/m³</p>
    <p>CO: {weather.aqi.components.co} µg/m³</p>
    <p>NO₂: {weather.aqi.components.no2} µg/m³</p>
    <p>O₃: {weather.aqi.components.o3} µg/m³</p>
  </div>
</div>

      <div className="card">
        <h2>
          {weather.name}, {weather.sys.country}
        </h2>
        <h3>{weather.main.temp}°C</h3>
        <p>{weather.weather[0].description}</p>

        <div className="details">
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
        </div>
      </div>
    </>
  )}
    </div>
  );
}

export default App;
