# 🌊 Coastline: Surf & Weather Dashboard

A modern, responsive weather and surf-conditions dashboard built with **React 19**, **TypeScript** and **Tailwind CSS**. Search any city in the world and get live weather, a 7-day forecast, hourly charts, ocean and surf conditions, air quality and an interactive map, all in a single, polished interface.

It is **frontend-only**: no backend and no API keys. All data comes from free public APIs.

<!-- Replace with your own links and screenshot -->
**🔗 Live demo:** `https://your-demo-link.vercel.app`

![Coastline dashboard preview](./docs/screenshot.png)

---

## ✨ Features

- 🔍 **City search** with debounced autocomplete (default city: Agadir, Morocco)
- 🌤️ **Current conditions**: temperature, feels-like, wind speed and direction, humidity, UV index
- 📅 **7-day forecast** with daily highs and lows
- 📈 **Next 24 hours chart** for temperature and wind (Recharts)
- 🏄 **Surf conditions**: wave height, period, direction, swell height and a computed **surf score** (Poor / Fair / Good / Epic)
- 🗺️ **Interactive map** centered on the selected city (Leaflet + OpenStreetMap)
- 🍃 **Air quality** with European and US AQI and PM2.5
- ⭐ **Favorite cities**, saved locally in the browser
- 🌗 **Dark / light mode**, remembered between visits
- 🖼️ **Dynamic hero image** that changes with the selected city
- ⚡ **Lazy-loaded** chart and map for faster first paint
- 🛟 **Resilient UX**: skeleton loaders, error states with retry, and cached data shown when a refresh fails
- ♿ **Accessible**: semantic markup, aria labels and visible focus states
- 📱 **Fully responsive**, mobile-first

---

## 🧰 Tech Stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite, TypeScript |
| Styling | Tailwind CSS |
| Data fetching & caching | TanStack Query |
| Charts | Recharts |
| Map | Leaflet, react-leaflet v5 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Dates | date-fns |

---

## 🌐 Data Sources

All free, with no API key required:

| Data | Provider |
|---|---|
| Weather forecast | [Open-Meteo Forecast API](https://open-meteo.com/en/docs) |
| Marine / surf data | [Open-Meteo Marine API](https://open-meteo.com/en/docs/marine-weather-api) |
| Air quality | [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) |
| City search | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) |
| Map tiles | [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors |
| City photos | Wikipedia / Wikimedia (MediaWiki API) |

Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0). Open-Meteo's free tier is intended for non-commercial use.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```
src/
├── App.tsx
├── index.css
└── features/
    └── surf-weather/
        ├── api/            # Typed Open-Meteo clients (weather, marine, air quality, geocoding)
        ├── hooks/          # useWeather, useMarine, useAirQuality, useFavorites, useTheme
        ├── components/     # UI: search, current conditions, forecast, charts, map, cards
        ├── lib/            # Helpers (surf score, formatting, weather codes)
        └── types/          # Shared TypeScript types
```

The data layer (`api` and `hooks`) is fully separated from the UI (`components`), so a data provider can be swapped without touching the interface.

---

## 🏄 How the Surf Score Works

The surf score (0 to 100) is a simple estimate that combines:

- **Wave height**: larger swell raises the score, up to a comfortable range
- **Wave period**: longer periods mean more powerful, cleaner waves
- **Local wind speed**: strong wind lowers the score

It is displayed as **Poor, Fair, Good or Epic**. It is meant as a quick indicator, not a replacement for local surf reports.

---

## 🧠 Technical Highlights

- **Server-state caching** with TanStack Query (10-minute stale time, automatic refetch on city change, request cancellation with `AbortSignal`)
- **Code splitting** with `React.lazy` and `Suspense` for heavy libraries
- **Typed API layer** with explicit response types and centralized error handling
- **Graceful degradation**: last known data stays visible if a refresh fails
- **Safe browser storage**: all `localStorage` access is wrapped in `try/catch`

---

## 🛣️ Roadmap

- [ ] Unit toggle (°C / °F, km/h / mph)
- [ ] Multi-day surf forecast chart
- [ ] Tide information
- [ ] Offline support (PWA)

---



## 👤 Author

**Salah**, Full-stack web developer

- Portfolio: `https://salah-bouydsse.vercel.app`
- GitHub: `https://github.com/salah1444`