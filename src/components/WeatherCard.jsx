function WeatherCard({ weather }) {
  const { name, sys, main, weather: conditions, dt, timezone } = weather;
  const condition = conditions[0];

  const localDate = new Date((dt + timezone) * 1000);
  const day = localDate.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
  const date = localDate.toLocaleDateString("en-US", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@4x.png`;

  return (
    <div className="weather-card">
      <h2 className="day">{day}</h2>
      <p className="date">{date}</p>
      <p className="location">📍 {name}, {sys.country}</p>
      <img src={iconUrl} alt={condition.description} />
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="description">{condition.description}</p>
      <p className="feels">Feels like {Math.round(main.feels_like)}°C</p>
    </div>
  );
}

export default WeatherCard;