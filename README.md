# 🌤️ Weather Forecast App – COMP 3123 Lab Test 2

**Student:** Martins Madubuchi – 101496696  
**Course:** COMP 3123 – Full Stack Development I  
**Live Demo:** https://101496696-comp3123-labtest2.vercel.app  
**GitHub Repo:** https://github.com/martinsmadubuchi/101496696_comp3123_labtest2

---

## 📖 Project Description
A React weather app that shows the current weather for any city in the world.
It loads Toronto by default, and the user can search for any other city.
The background theme changes with the weather condition (clear, clouds, rain, snow, etc.).

## ✨ Features
- Search weather by city name
- Weather icon from OpenWeatherMap for the current condition
- Dynamic background theme based on the weather (Clear = orange, Clouds = grey-blue, Rain = blue, etc.)
- Shows day, date, location, temperature, description and "feels like"
- Weather details: humidity, wind, air pressure, max/min temp, visibility, cloudiness, sunrise, sunset, coordinates
- Date, sunrise and sunset shown in the searched city's local time
- Loading and error messages (e.g. "City Not Found")
- Responsive layout with the Poppins Google Font

## 🌐 API Used
**OpenWeatherMap – Current Weather Data API**  
`https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric`  
Icons: `https://openweathermap.org/img/wn/{icon}@4x.png`

## 🛠️ Tech Stack
- React (Vite)
- Axios – HTTP requests
- RxJS – the API call is wrapped in an Observable (`from`, `map`, `catchError`)
- CSS3 – custom styling and themes
- Vercel – hosting

## ⚛️ React Concepts Used
| Concept | Where |
|---|---|
| **useState** | `App.jsx` (city, weather, loading, error), `SearchBar.jsx` (input) |
| **useEffect** | `App.jsx` – fetches weather when `city` changes; unsubscribes on cleanup |
| **Props** | `SearchBar` gets `onSearch`; `WeatherCard` and `WeatherDetails` get `weather`; `DetailRow` gets `label` and `value` |
| **RxJS Observable** | `services/weatherService.js` – `getWeather$()` returns an Observable |

## 📁 Project Structure


## 🚀 Setup Steps
1. Clone the repo:
   ```bash
   git clone https://github.com/martinsmadubuchi/101496696_comp3123_labtest2.git
   cd 101496696_comp3123_labtest2
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root folder:


4. Run the app:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173

## 📸 Screenshots

### Default – Toronto (Clouds theme)
![Toronto](screenshots/toronto.png)

### Search – Dubai (Clear theme)
![Dubai](screenshots/dubai.png)

### Search – London
![London](screenshots/london.png)

### Error – City Not Found
![Error](screenshots/error.png)

### Postman – API Response
![Postman](screenshots/postman.png)

### Live on Vercel
![Vercel](screenshots/vercel.png)

## 📝 Notes & Assumptions
- Temperatures use metric units (°C); wind is converted from m/s to km/h.
- The API key is stored in a `.env` file that is not pushed to GitHub. On Vercel it is set as an environment variable.
- New OpenWeatherMap API keys can take up to 2 hours to activate.
- At night the API returns night icons (e.g. a moon for clear sky).