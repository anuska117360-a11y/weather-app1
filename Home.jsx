import { useState } from "react";

function Home() {
    const [unit, setUnit] = useState(
  localStorage.getItem("unit") || "C"
);
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  async function searchWeather(e) {
    e.preventDefault();
    setError("");
    setWeather(null);

    try {
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      );

      const place = await geo.json();

      if (!place.results) {
        setError("City not found!");
        return;
      }

      const p = place.results[0];

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
      );

      const data = await res.json();

      setWeather({
        city: p.name,
        temp: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        wind: data.current.wind_speed_10m,
        condition: data.current.weather_code
      });
    } catch {
      setError("Please check your internet connection!");
    }
  }

  return (
    <div className="home">
      <h1>Weather App 🌤️</h1>
      <button onClick={() => {
  const newUnit = unit === "C" ? "F" : "C";
  setUnit(newUnit);
  localStorage.setItem("unit", newUnit);
}}>
  Switch to {unit === "C" ? "Fahrenheit" : "Celsius"}
</button>

      <form onSubmit={searchWeather}>
        <input
          placeholder="Enter city name"
          value={city}
          onChange={e => setCity(e.target.value)}
          required
        />
        <button>Search Weather</button>
      </form>
      <select onChange={(e) => setCity(e.target.value)}>
  <option value="">Select City</option>
  <option value="Kathmandu">Kathmandu</option>
  <option value="London">London</option>
  <option value="Tokyo">Tokyo</option>
  <option value="New York">New York</option>
  <option value="Dubai">Dubai</option>
</select>

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.city}</h2>
          <h1>{weather.temp}°C</h1>
          <p>Humidity: {weather.humidity}%</p>
          <p>Wind: {weather.wind} km/h</p>
          <p>Weather Code: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}

export default Home;