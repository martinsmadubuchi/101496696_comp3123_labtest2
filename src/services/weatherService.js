import axios from "axios";
import { from, of, map, catchError } from "rxjs";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export function getWeather$(city) {
  return from(
    axios.get(BASE_URL, { params: { q: city, appid: API_KEY, units: "metric" } })
  ).pipe(
    map((res) => ({ data: res.data, error: null })),
    catchError((err) =>
      of({ data: null, error: err.response?.data?.message || "Something went wrong" })
    )
  );
}