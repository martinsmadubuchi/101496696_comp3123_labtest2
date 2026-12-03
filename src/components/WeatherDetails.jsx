function formatTime(unix, timezone) {
  return new Date((unix + timezone) * 1000).toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit", timeZone: "UTC",
  });
}

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function WeatherDetails({ weather }) {
  const { main, wind, visibility, clouds, sys, coord, timezone } = weather;

  const details = [
    { label: "Humidity", value: `${main.humidity} %` },
    { label: "Wind", value: `${(wind.speed * 3.6).toFixed(1)} km/h` },
    { label: "Air Pressure", value: `${main.pressure} hPa` },
    { label: "Max Temp", value: `${Math.round(main.temp_max)} °C` },
    { label: "Min Temp", value: `${Math.round(main.temp_min)} °C` },
    { label: "Visibility", value: visibility != null ? `${(visibility / 1000).toFixed(1)} km` : "N/A" },
    { label: "Cloudiness", value: `${clouds.all} %` },
    { label: "Sunrise", value: formatTime(sys.sunrise, timezone) },
    { label: "Sunset", value: formatTime(sys.sunset, timezone) },
    { label: "Coordinates", value: `${coord.lat}, ${coord.lon}` },
  ];

  return (
    <div className="weather-details">
      <h3>Weather Details</h3>
      {details.map((d) => (
        <DetailRow key={d.label} label={d.label} value={d.value} />
      ))}
    </div>
  );
}

export default WeatherDetails;