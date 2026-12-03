import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import { getWeather$ } from "./services/weatherService";
import "./App.css";

function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather whenever the city changes (RxJS subscription + cleanup)
  useEffect(() => {
    const subscription = getWeather$(city).subscribe(({ data, error }) => {
      if (error) {
        setError(error);
        setWeather(null);
      } else {
        setWeather(data);
      }
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, [city]);

  const handleSearch = (newCity) => {
    if (newCity.toLowerCase() === city.toLowerCase()) return;
    setLoading(true);
    setError("");
    setCity(newCity);
  };

  const theme = weather ? weather.weather[0].main.toLowerCase() : "default";

  return (
    <div className={`app theme-${theme}`}>
      <h1 className="app-title">Weather <span>Forecast</span></h1>
      <SearchBar onSearch={handleSearch} />

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error">⚠️ {error}</p>}

      {weather && !loading && (
        <div className="weather-container">
          <WeatherCard weather={weather} />
          <WeatherDetails weather={weather} />
        </div>
      )}

      <footer className="footer">Data from OpenWeatherMap API</footer>
    </div>
  );
}

export default App;