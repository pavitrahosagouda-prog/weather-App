# Aetheria Weather App — PRD & Architecture Summary

## Overview
Aetheria is a weather dashboard showing current conditions, hourly and
7-day forecasts, air quality, UV index, wind, and an AI-style health
advisor for a searchable list of global cities.

## Architecture

- **Frontend**: React (Create React App) + Tailwind CSS + lucide-react icons.
  - `src/mock.js` — sample data (city list + search database). Swap for
    live API responses without touching UI code.
  - `src/App.js` — all UI logic and layout (search, favorites, hourly
    timeline, forecast, metrics grid, modals).
  - `src/App.css` / `src/index.css` — styling.

- **Backend**: FastAPI + MongoDB (via Motor async driver).
  - `server.py` exposes `/api/cities/{id}`, `/api/favorites`,
    `/api/search` as a starting point for wiring the frontend to a real
    weather provider (e.g. OpenWeather, WeatherAPI) and persisting
    user favorites server-side instead of only in React state.

## Data Flow (current, mock stage)
1. `App.js` loads `initialCities` from `mock.js` on first render.
2. Search filters both `initialCities` and `mockSearchDatabase` client-side.
3. Favorites and recent searches are kept in local React state only.

## Data Flow (target, Phase 2)
1. Frontend calls `REACT_APP_BACKEND_URL/api/cities/{id}` for weather data.
2. Frontend calls `/api/search` for city lookup instead of filtering mock arrays.
3. Favorites are persisted via `/api/favorites` (POST/DELETE/GET) to MongoDB.

## Next Steps
- Replace mock city/search data with a real weather API integration inside `server.py`.
- Add authentication if favorites should be per-user rather than global.
- Add automated tests under `/tests`.
# Aetheria Weather App — PRD & Architecture Summary

## Overview
Aetheria is a weather dashboard showing current conditions, hourly and
7-day forecasts, air quality, UV index, wind, and an AI-style health
advisor for a searchable list of global cities.

## Architecture

- **Frontend**: React (Create React App) + Tailwind CSS + lucide-react icons.
  - `src/mock.js` — sample data (city list + search database). Swap for
    live API responses without touching UI code.
  - `src/App.js` — all UI logic and layout (search, favorites, hourly
    timeline, forecast, metrics grid, modals).
  - `src/App.css` / `src/index.css` — styling.

- **Backend**: FastAPI + MongoDB (via Motor async driver).
  - `server.py` exposes `/api/cities/{id}`, `/api/favorites`,
    `/api/search` as a starting point for wiring the frontend to a real
    weather provider (e.g. OpenWeather, WeatherAPI) and persisting
    user favorites server-side instead of only in React state.

## Data Flow (current, mock stage)
1. `App.js` loads `initialCities` from `mock.js` on first render.
2. Search filters both `initialCities` and `mockSearchDatabase` client-side.
3. Favorites and recent searches are kept in local React state only.

## Data Flow (target, Phase 2)
1. Frontend calls `REACT_APP_BACKEND_URL/api/cities/{id}` for weather data.
2. Frontend calls `/api/search` for city lookup instead of filtering mock arrays.
3. Favorites are persisted via `/api/favorites` (POST/DELETE/GET) to MongoDB.

## Next Steps
- Replace mock city/search data with a real weather API integration inside `server.py`.
- Add authentication if favorites should be per-user rather than global.
- Add automated tests under `/tests`.
