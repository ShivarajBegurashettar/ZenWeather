import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [info, setInfo] = useState(null);

  const apiKey = import.meta.env.VITE_API_KEY;


  async function getWeather() {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (res.ok) {
        setInfo(data); // success
      } else {
        setInfo({ error: data.message }); // show exact error
      }
    } catch {
      setInfo({ error: "Network error" });
    }
  }
  

  return (
    <div className="app-container">
      <div className="weather-container">
        <h2>ZenWeather</h2>

        <input
          className="search-bar"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={getWeather}>Get Weather</button>

        {/* Error */}
        {info?.error && <p style={{ color: "red" }}>{info.error}</p>}

        {/* Weather */}
        {info && !info.error && (
          <div>
            <h3>{info.name}, {info.sys.country}</h3>
            <p>🌡️ Temperature: {info.main.temp} °C</p>
            <p>🌤️ Weather:{info.weather[0].description}</p>
            <p>💨 Wind Speed:{info.wind.speed} m/s</p>
            <p>💧 Humidity:{info.main.humidity}%</p>
          </div>
        )}
      </div>
      {/* Footer */}
      <footer className="footer">
        <p>
          Developed by <strong>Shivaraj_Begurashettar</strong> | 📧{" "}
          <a href="mailto:yourmail@example.com">yourmail@example.com</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
