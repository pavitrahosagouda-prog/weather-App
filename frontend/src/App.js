import React, { useState, useEffect } from "react";
import {
  Sun, Moon, Cloud, CloudRain, CloudSun, CloudSnow, CloudLightning,
  Wind, Compass, Droplets, Thermometer, Sunrise, Sunset, Activity,
  Search, Star, MapPin, RefreshCw, AlertTriangle,
  Sparkles, Sliders, Globe, Clock, X, Bell,
  BarChart3, Navigation, Layers
} from "lucide-react";
import { initialCities, mockSearchDatabase } from "./mock";
import "./App.css";

export default function App() {
  const [cities, setCities] = useState(initialCities);
  const [selectedCityId, setSelectedCityId] = useState("new-york");
  const [tempUnit, setTempUnit] = useState("C");
  const [themeMode, setThemeMode] = useState("dynamic");

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [favorites, setFavorites] = useState(["new-york", "tokyo", "london"]);
  const [recentSearches, setRecentSearches] = useState(["Paris", "Sydney", "Berlin"]);

  const [showFavoritesDrawer, setShowFavoritesDrawer] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currentCity = cities.find((c) => c.id === selectedCityId) || cities[0];

  const formatTemp = (c, f) => (tempUnit === "C" ? `${Math.round(c)}°` : `${Math.round(f)}°`);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }
    const q = searchQuery.toLowerCase();
    const matches = [
      ...cities.map((c) => ({ ...c, isCustom: false })),
      ...mockSearchDatabase.map((c) => ({
        ...c,
        id: c.name.toLowerCase().replace(/\s+/g, "-"),
        isCustom: true
      }))
    ].filter(
      (c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    );

    const unique = Array.from(new Map(matches.map((item) => [item.id, item])).values());
    setSearchResults(unique);
    setShowSearchDropdown(true);
  }, [searchQuery, cities]);

  const handleSelectCity = (cityObj) => {
    if (!cities.some((c) => c.id === cityObj.id)) {
      setCities((prev) => [cityObj, ...prev]);
    }
    setSelectedCityId(cityObj.id);
    setSearchQuery("");
    setShowSearchDropdown(false);
    if (!recentSearches.includes(cityObj.name)) {
      setRecentSearches((prev) => [cityObj.name, ...prev.slice(0, 4)]);
    }
  };

  const toggleFavorite = (e, cityId) => {
    e.stopPropagation();
    if (favorites.includes(cityId)) {
      setFavorites(favorites.filter((id) => id !== cityId));
    } else {
      setFavorites([...favorites, cityId]);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const getWeatherIcon = (iconName, className = "w-6 h-6") => {
    switch (iconName) {
      case "sun": return <Sun className={`${className} text-amber-400`} />;
      case "moon": return <Moon className={`${className} text-indigo-300`} />;
      case "cloud": return <Cloud className={`${className} text-slate-300`} />;
      case "cloud-sun": return <CloudSun className={`${className} text-amber-300`} />;
      case "cloud-rain": return <CloudRain className={`${className} text-sky-400`} />;
      case "cloud-snow": return <CloudSnow className={`${className} text-cyan-200`} />;
      case "cloud-lightning": return <CloudLightning className={`${className} text-yellow-300`} />;
      case "sunrise": return <Sunrise className={`${className} text-amber-400`} />;
      case "sunset": return <Sunset className={`${className} text-orange-400`} />;
      case "wind": return <Wind className={`${className} text-teal-300`} />;
      default: return <Sun className={`${className} text-amber-400`} />;
    }
  };

  const getBackgroundGradient = () => {
    if (themeMode === "dark") return "bg-slate-950 text-slate-100";
    if (themeMode === "light") return "bg-slate-100 text-slate-900";
    return `bg-gradient-to-br ${currentCity.gradient || "from-sky-600 via-indigo-800 to-slate-950"} text-white`;
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${getBackgroundGradient()} font-sans pb-16 relative overflow-x-hidden`}>

      {/* TOP NAVIGATION BAR */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-lg">
            <CloudSun className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              Aetheria <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md font-medium text-amber-200">Live 2.0</span>
            </h1>
            <p className="text-xs text-white/70">Atmospheric intelligence & climate dashboard</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-white/60 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search global city (e.g. Paris, Tokyo)..."
              className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-300/60 transition-all text-sm"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-3 p-1 text-white/70">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showSearchDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-50">
              <div className="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/10">
                Matching Cities ({searchResults.length})
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-white/5">
                {searchResults.map((city) => (
                  <div
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className="p-3 hover:bg-white/10 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="text-sm font-bold text-white">{city.name}</div>
                        <div className="text-xs text-slate-400">{city.country} • {city.timezone}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-amber-300">{formatTemp(city.tempC, city.tempF)}</span>
                      <div className="text-xs text-slate-400">{city.condition}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTempUnit((prev) => (prev === "C" ? "F" : "C"))}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all font-semibold text-sm"
          >
            <Thermometer className="w-4 h-4 text-amber-300" />
            <span>°{tempUnit}</span>
          </button>

          <button
            onClick={() => {
              if (themeMode === "dynamic") setThemeMode("dark");
              else if (themeMode === "dark") setThemeMode("light");
              else setThemeMode("dynamic");
            }}
            className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all"
            title="Switch Theme Mode"
          >
            <Sliders className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={() => setShowFavoritesDrawer(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all text-sm font-medium"
          >
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span className="hidden sm:inline">Saved</span>
            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center">
              {favorites.length}
            </span>
          </button>

          <button
            onClick={handleRefresh}
            className={`p-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all ${isRefreshing ? "animate-spin" : ""}`}
          >
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
        </div>
      </header>

      {/* RECENT SEARCHES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar relative z-10">
        <span className="text-xs text-white/60 font-medium uppercase tracking-wider flex items-center gap-1 shrink-0">
          <Clock className="w-3 h-3" /> Recent:
        </span>
        {recentSearches.map((cityName, idx) => {
          const matchCity =
            cities.find((c) => c.name.toLowerCase() === cityName.toLowerCase()) ||
            mockSearchDatabase.find((c) => c.name.toLowerCase() === cityName.toLowerCase());
          return (
            <button
              key={idx}
              onClick={() => matchCity && handleSelectCity(matchCity)}
              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90 shrink-0 flex items-center gap-1.5"
            >
              <MapPin className="w-3 h-3 text-amber-300" />
              <span>{cityName}</span>
              {matchCity && <span className="text-amber-200 font-bold">{formatTemp(matchCity.tempC, matchCity.tempF)}</span>}
            </button>
          );
        })}
      </div>

      {/* MAIN DASHBOARD */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

        {/* LEFT 2 COLUMNS */}
        <div className="lg:col-span-2 space-y-6">

          {/* HERO WEATHER CARD */}
          <div className="relative rounded-3xl p-6 sm:p-8 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase text-amber-200 border border-white/25 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" /> {currentCity.timezone}
                  </span>
                  <button
                    onClick={(e) => toggleFavorite(e, currentCity.id)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/25 text-amber-300"
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(currentCity.id) ? "fill-amber-300" : ""}`} />
                  </button>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                  {currentCity.name}, <span className="font-light text-white/80">{currentCity.country}</span>
                </h2>
                <p className="text-white/70 text-sm mt-1">Live atmospheric conditions</p>
              </div>

              <button
                onClick={() => setShowAlertModal(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-200 hover:bg-amber-400/30 text-xs font-semibold"
              >
                <Bell className="w-4 h-4 text-amber-300" />
                <span>Weather Advisories (1)</span>
              </button>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/15 pt-6">
              <div className="flex items-center gap-6">
                <div className="text-6xl sm:text-7xl font-black text-white">
                  {formatTemp(currentCity.tempC, currentCity.tempF)}
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-amber-200 flex items-center gap-2">
                    {getWeatherIcon(currentCity.conditionCode, "w-7 h-7")}
                    {currentCity.condition}
                  </div>
                  <p className="text-sm text-white/80 mt-1">
                    Feels like {formatTemp(currentCity.feelsLikeC, currentCity.feelsLikeF)} • High {formatTemp(currentCity.highC, currentCity.highF)} / Low {formatTemp(currentCity.lowC, currentCity.lowF)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full sm:w-auto">
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <Droplets className="w-4 h-4 text-sky-300 mx-auto mb-1" />
                  <div className="text-xs text-white/70">Humidity</div>
                  <div className="text-sm font-bold">{currentCity.humidity}%</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <Wind className="w-4 h-4 text-teal-300 mx-auto mb-1" />
                  <div className="text-xs text-white/70">Wind Speed</div>
                  <div className="text-sm font-bold">{currentCity.windSpeedKmh} km/h</div>
                </div>
              </div>
            </div>

            {/* HOURLY TIMELINE */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/90 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-300" /> Hourly Timeline
                </h3>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 overflow-x-auto pb-2 no-scrollbar">
                {currentCity.hourly.map((h, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center flex flex-col items-center justify-between">
                    <span className="text-xs text-white/70">{h.time}</span>
                    <div className="my-2">{getWeatherIcon(h.icon, "w-6 h-6")}</div>
                    <span className="text-sm font-bold">{formatTemp(h.tempC, h.tempF)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* AQI */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-400" /> Air Quality (AQI)
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 text-xs font-bold">
                  {currentCity.aqiStatus}
                </span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.aqi} <span className="text-xs text-white/60">AQI</span></div>
                <div className="w-full bg-white/20 h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(currentCity.aqi, 100)}%` }}></div>
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">
                Main: <strong className="text-white">{currentCity.aqiPollutant}</strong>
              </div>
            </div>

            {/* UV Index */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-400" /> UV Index
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-xs font-bold">
                  {currentCity.uvLevel}
                </span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.uvIndex} <span className="text-xs text-white/60">/ 12</span></div>
              </div>
              <p className="text-xs text-white/70 border-t border-white/10 pt-3">{currentCity.healthAdvice.uv}</p>
            </div>

            {/* Wind Compass */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-teal-300" /> Wind Compass
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs font-bold">{currentCity.windDirection}</span>
              </div>
              <div className="my-3 flex items-center justify-between">
                <div>
                  <div className="text-3xl font-black">{currentCity.windSpeedKmh} <span className="text-xs text-white/60">km/h</span></div>
                </div>
                <div className="w-14 h-14 rounded-full border border-white/30 relative flex items-center justify-center bg-white/10">
                  <Navigation className="w-6 h-6 text-amber-300" style={{ transform: `rotate(${currentCity.windDegree}deg)` }} />
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">
                Pressure: <strong className="text-white">{currentCity.pressure} hPa</strong>
              </div>
            </div>

            {/* Daylight */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Sunrise className="w-4 h-4 text-amber-400" /> Daylight Cycle
                </span>
                <span className="text-xs text-amber-200">{currentCity.daylightHours}</span>
              </div>
              <div className="my-4 grid grid-cols-2 gap-3">
                <div className="p-2.5 rounded-2xl bg-white/10 flex items-center gap-2">
                  <Sunrise className="w-4 h-4 text-amber-300" />
                  <div>
                    <div className="text-[10px] text-white/60">Sunrise</div>
                    <div className="text-xs font-bold">{currentCity.sunrise}</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white/10 flex items-center gap-2">
                  <Sunset className="w-4 h-4 text-orange-400" />
                  <div>
                    <div className="text-[10px] text-white/60">Sunset</div>
                    <div className="text-xs font-bold">{currentCity.sunset}</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">Golden hour approaching</div>
            </div>

            {/* Humidity */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-300" /> Humidity
                </span>
                <span className="text-xs text-sky-200">Optimal</span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.humidity}%</div>
                <p className="text-xs text-white/70 mt-1">Comfortable moisture levels.</p>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full rounded-full" style={{ width: `${currentCity.humidity}%` }}></div>
              </div>
            </div>

            {/* Radar Preview */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img src={currentCity.radarUrl} alt="Radar" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-300" /> Live Radar
                </span>
              </div>
              <div className="relative z-10 my-4">
                <div className="text-lg font-bold">Doppler Map</div>
                <p className="text-xs text-white/80">Clear skies nearby.</p>
              </div>
              <button onClick={() => alert("Launching live radar...")} className="relative z-10 w-full py-2 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold">
                View Full Map
              </button>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: 7-DAY & AI HEALTH */}
        <div className="space-y-6">

          {/* 7-DAY FORECAST */}
          <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-extrabold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-300" /> 7-Day Outlook
              </h3>
            </div>
            <div className="space-y-3.5">
              {currentCity.forecast.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-16 font-bold text-sm">{f.day}</div>
                  <div className="flex items-center gap-2">
                    {getWeatherIcon(f.icon, "w-5 h-5")}
                    <span className="text-xs text-white/80">{f.condition}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold">{formatTemp(f.highC, f.highF)}</span>
                    <span className="text-xs text-white/60 ml-2">{formatTemp(f.lowC, f.lowF)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI HEALTH ADVISOR */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/60 to-purple-950/80 backdrop-blur-2xl border border-white/25 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold flex items-center gap-2 text-amber-300">
                <Sparkles className="w-5 h-5" /> AI Health Advisor
              </h3>
            </div>
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-xs font-bold text-amber-200 mb-1">Fitness & Running</div>
                <p className="text-xs text-white/90">{currentCity.healthAdvice.running}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-xs font-bold text-sky-200 mb-1">Allergies</div>
                <p className="text-xs text-white/90">{currentCity.healthAdvice.allergy}</p>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* FAVORITES MODAL */}
      {showFavoritesDrawer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex justify-end">
          <div className="w-full max-w-md h-full bg-slate-900/95 p-6 flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <h2 className="text-lg font-bold text-white">Saved Cities ({favorites.length})</h2>
              <button onClick={() => setShowFavoritesDrawer(false)} className="p-2 text-white/70"><X className="w-5 h-5" /></button>
            </div>
            <div className="mt-6 space-y-3 flex-1">
              {favorites.map((favId) => {
                const cityObj = cities.find((c) => c.id === favId) || mockSearchDatabase.find((c) => c.id === favId);
                if (!cityObj) return null;
                return (
                  <div key={cityObj.id} onClick={() => { handleSelectCity(cityObj); setShowFavoritesDrawer(false); }} className="p-4 rounded-2xl bg-white/10 cursor-pointer flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{cityObj.name}, {cityObj.country}</div>
                      <div className="text-xs text-amber-300">{cityObj.condition}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-white">{formatTemp(cityObj.tempC, cityObj.tempF)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setShowFavoritesDrawer(false)} className="w-full py-3 rounded-2xl bg-amber-400 text-slate-950 font-bold mt-4">
              Close
            </button>
          </div>
        </div>
      )}

      {/* WEATHER ADVISORY MODAL */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-white/25 rounded-3xl p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <div className="flex items-center gap-2.5 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-bold">Weather Advisory</h3>
              </div>
              <button onClick={() => setShowAlertModal(false)} className="text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <p className="py-4 text-sm text-slate-300">
              Local meteorological advisory active for {currentCity.name}. Monitor UV levels and stay hydrated during outdoor activities.
            </p>
            <div className="flex justify-end pt-2">
              <button onClick={() => setShowAlertModal(false)} className="px-6 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-bold text-sm">
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
import React, { useState, useEffect } from "react";
import {
  Sun, Moon, Cloud, CloudRain, CloudSun, CloudSnow, CloudLightning,
  Wind, Compass, Droplets, Thermometer, Sunrise, Sunset, Activity,
  Search, Star, MapPin, RefreshCw, AlertTriangle,
  Sparkles, Sliders, Globe, Clock, X, Bell,
  BarChart3, Navigation, Layers
} from "lucide-react";
import { initialCities, mockSearchDatabase } from "./mock";
import "./App.css";

export default function App() {
  const [cities, setCities] = useState(initialCities);
  const [selectedCityId, setSelectedCityId] = useState("new-york");
  const [tempUnit, setTempUnit] = useState("C");
  const [themeMode, setThemeMode] = useState("dynamic");

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [favorites, setFavorites] = useState(["new-york", "tokyo", "london"]);
  const [recentSearches, setRecentSearches] = useState(["Paris", "Sydney", "Berlin"]);

  const [showFavoritesDrawer, setShowFavoritesDrawer] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currentCity = cities.find((c) => c.id === selectedCityId) || cities[0];

  const formatTemp = (c, f) => (tempUnit === "C" ? `${Math.round(c)}°` : `${Math.round(f)}°`);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }
    const q = searchQuery.toLowerCase();
    const matches = [
      ...cities.map((c) => ({ ...c, isCustom: false })),
      ...mockSearchDatabase.map((c) => ({
        ...c,
        id: c.name.toLowerCase().replace(/\s+/g, "-"),
        isCustom: true
      }))
    ].filter(
      (c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    );

    const unique = Array.from(new Map(matches.map((item) => [item.id, item])).values());
    setSearchResults(unique);
    setShowSearchDropdown(true);
  }, [searchQuery, cities]);

  const handleSelectCity = (cityObj) => {
    if (!cities.some((c) => c.id === cityObj.id)) {
      setCities((prev) => [cityObj, ...prev]);
    }
    setSelectedCityId(cityObj.id);
    setSearchQuery("");
    setShowSearchDropdown(false);
    if (!recentSearches.includes(cityObj.name)) {
      setRecentSearches((prev) => [cityObj.name, ...prev.slice(0, 4)]);
    }
  };

  const toggleFavorite = (e, cityId) => {
    e.stopPropagation();
    if (favorites.includes(cityId)) {
      setFavorites(favorites.filter((id) => id !== cityId));
    } else {
      setFavorites([...favorites, cityId]);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const getWeatherIcon = (iconName, className = "w-6 h-6") => {
    switch (iconName) {
      case "sun": return <Sun className={`${className} text-amber-400`} />;
      case "moon": return <Moon className={`${className} text-indigo-300`} />;
      case "cloud": return <Cloud className={`${className} text-slate-300`} />;
      case "cloud-sun": return <CloudSun className={`${className} text-amber-300`} />;
      case "cloud-rain": return <CloudRain className={`${className} text-sky-400`} />;
      case "cloud-snow": return <CloudSnow className={`${className} text-cyan-200`} />;
      case "cloud-lightning": return <CloudLightning className={`${className} text-yellow-300`} />;
      case "sunrise": return <Sunrise className={`${className} text-amber-400`} />;
      case "sunset": return <Sunset className={`${className} text-orange-400`} />;
      case "wind": return <Wind className={`${className} text-teal-300`} />;
      default: return <Sun className={`${className} text-amber-400`} />;
    }
  };

  const getBackgroundGradient = () => {
    if (themeMode === "dark") return "bg-slate-950 text-slate-100";
    if (themeMode === "light") return "bg-slate-100 text-slate-900";
    return `bg-gradient-to-br ${currentCity.gradient || "from-sky-600 via-indigo-800 to-slate-950"} text-white`;
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${getBackgroundGradient()} font-sans pb-16 relative overflow-x-hidden`}>

      {/* TOP NAVIGATION BAR */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-lg">
            <CloudSun className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              Aetheria <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md font-medium text-amber-200">Live 2.0</span>
            </h1>
            <p className="text-xs text-white/70">Atmospheric intelligence & climate dashboard</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-white/60 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search global city (e.g. Paris, Tokyo)..."
              className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-300/60 transition-all text-sm"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-3 p-1 text-white/70">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showSearchDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-50">
              <div className="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/10">
                Matching Cities ({searchResults.length})
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-white/5">
                {searchResults.map((city) => (
                  <div
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className="p-3 hover:bg-white/10 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="text-sm font-bold text-white">{city.name}</div>
                        <div className="text-xs text-slate-400">{city.country} • {city.timezone}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-amber-300">{formatTemp(city.tempC, city.tempF)}</span>
                      <div className="text-xs text-slate-400">{city.condition}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTempUnit((prev) => (prev === "C" ? "F" : "C"))}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all font-semibold text-sm"
          >
            <Thermometer className="w-4 h-4 text-amber-300" />
            <span>°{tempUnit}</span>
          </button>

          <button
            onClick={() => {
              if (themeMode === "dynamic") setThemeMode("dark");
              else if (themeMode === "dark") setThemeMode("light");
              else setThemeMode("dynamic");
            }}
            className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all"
            title="Switch Theme Mode"
          >
            <Sliders className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={() => setShowFavoritesDrawer(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all text-sm font-medium"
          >
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span className="hidden sm:inline">Saved</span>
            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center">
              {favorites.length}
            </span>
          </button>

          <button
            onClick={handleRefresh}
            className={`p-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all ${isRefreshing ? "animate-spin" : ""}`}
          >
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
        </div>
      </header>

      {/* RECENT SEARCHES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar relative z-10">
        <span className="text-xs text-white/60 font-medium uppercase tracking-wider flex items-center gap-1 shrink-0">
          <Clock className="w-3 h-3" /> Recent:
        </span>
        {recentSearches.map((cityName, idx) => {
          const matchCity =
            cities.find((c) => c.name.toLowerCase() === cityName.toLowerCase()) ||
            mockSearchDatabase.find((c) => c.name.toLowerCase() === cityName.toLowerCase());
          return (
            <button
              key={idx}
              onClick={() => matchCity && handleSelectCity(matchCity)}
              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90 shrink-0 flex items-center gap-1.5"
            >
              <MapPin className="w-3 h-3 text-amber-300" />
              <span>{cityName}</span>
              {matchCity && <span className="text-amber-200 font-bold">{formatTemp(matchCity.tempC, matchCity.tempF)}</span>}
            </button>
          );
        })}
      </div>

      {/* MAIN DASHBOARD */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

        {/* LEFT 2 COLUMNS */}
        <div className="lg:col-span-2 space-y-6">

          {/* HERO WEATHER CARD */}
          <div className="relative rounded-3xl p-6 sm:p-8 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase text-amber-200 border border-white/25 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" /> {currentCity.timezone}
                  </span>
                  <button
                    onClick={(e) => toggleFavorite(e, currentCity.id)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/25 text-amber-300"
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(currentCity.id) ? "fill-amber-300" : ""}`} />
                  </button>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                  {currentCity.name}, <span className="font-light text-white/80">{currentCity.country}</span>
                </h2>
                <p className="text-white/70 text-sm mt-1">Live atmospheric conditions</p>
              </div>

              <button
                onClick={() => setShowAlertModal(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-200 hover:bg-amber-400/30 text-xs font-semibold"
              >
                <Bell className="w-4 h-4 text-amber-300" />
                <span>Weather Advisories (1)</span>
              </button>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/15 pt-6">
              <div className="flex items-center gap-6">
                <div className="text-6xl sm:text-7xl font-black text-white">
                  {formatTemp(currentCity.tempC, currentCity.tempF)}
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-amber-200 flex items-center gap-2">
                    {getWeatherIcon(currentCity.conditionCode, "w-7 h-7")}
                    {currentCity.condition}
                  </div>
                  <p className="text-sm text-white/80 mt-1">
                    Feels like {formatTemp(currentCity.feelsLikeC, currentCity.feelsLikeF)} • High {formatTemp(currentCity.highC, currentCity.highF)} / Low {formatTemp(currentCity.lowC, currentCity.lowF)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full sm:w-auto">
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <Droplets className="w-4 h-4 text-sky-300 mx-auto mb-1" />
                  <div className="text-xs text-white/70">Humidity</div>
                  <div className="text-sm font-bold">{currentCity.humidity}%</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center">
                  <Wind className="w-4 h-4 text-teal-300 mx-auto mb-1" />
                  <div className="text-xs text-white/70">Wind Speed</div>
                  <div className="text-sm font-bold">{currentCity.windSpeedKmh} km/h</div>
                </div>
              </div>
            </div>

            {/* HOURLY TIMELINE */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/90 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-300" /> Hourly Timeline
                </h3>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 overflow-x-auto pb-2 no-scrollbar">
                {currentCity.hourly.map((h, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-white/10 border border-white/15 text-center flex flex-col items-center justify-between">
                    <span className="text-xs text-white/70">{h.time}</span>
                    <div className="my-2">{getWeatherIcon(h.icon, "w-6 h-6")}</div>
                    <span className="text-sm font-bold">{formatTemp(h.tempC, h.tempF)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* AQI */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-400" /> Air Quality (AQI)
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 text-xs font-bold">
                  {currentCity.aqiStatus}
                </span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.aqi} <span className="text-xs text-white/60">AQI</span></div>
                <div className="w-full bg-white/20 h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(currentCity.aqi, 100)}%` }}></div>
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">
                Main: <strong className="text-white">{currentCity.aqiPollutant}</strong>
              </div>
            </div>

            {/* UV Index */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-400" /> UV Index
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-xs font-bold">
                  {currentCity.uvLevel}
                </span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.uvIndex} <span className="text-xs text-white/60">/ 12</span></div>
              </div>
              <p className="text-xs text-white/70 border-t border-white/10 pt-3">{currentCity.healthAdvice.uv}</p>
            </div>

            {/* Wind Compass */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-teal-300" /> Wind Compass
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs font-bold">{currentCity.windDirection}</span>
              </div>
              <div className="my-3 flex items-center justify-between">
                <div>
                  <div className="text-3xl font-black">{currentCity.windSpeedKmh} <span className="text-xs text-white/60">km/h</span></div>
                </div>
                <div className="w-14 h-14 rounded-full border border-white/30 relative flex items-center justify-center bg-white/10">
                  <Navigation className="w-6 h-6 text-amber-300" style={{ transform: `rotate(${currentCity.windDegree}deg)` }} />
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">
                Pressure: <strong className="text-white">{currentCity.pressure} hPa</strong>
              </div>
            </div>

            {/* Daylight */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Sunrise className="w-4 h-4 text-amber-400" /> Daylight Cycle
                </span>
                <span className="text-xs text-amber-200">{currentCity.daylightHours}</span>
              </div>
              <div className="my-4 grid grid-cols-2 gap-3">
                <div className="p-2.5 rounded-2xl bg-white/10 flex items-center gap-2">
                  <Sunrise className="w-4 h-4 text-amber-300" />
                  <div>
                    <div className="text-[10px] text-white/60">Sunrise</div>
                    <div className="text-xs font-bold">{currentCity.sunrise}</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white/10 flex items-center gap-2">
                  <Sunset className="w-4 h-4 text-orange-400" />
                  <div>
                    <div className="text-[10px] text-white/60">Sunset</div>
                    <div className="text-xs font-bold">{currentCity.sunset}</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-white/70 border-t border-white/10 pt-3">Golden hour approaching</div>
            </div>

            {/* Humidity */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-300" /> Humidity
                </span>
                <span className="text-xs text-sky-200">Optimal</span>
              </div>
              <div className="my-4">
                <div className="text-3xl font-black">{currentCity.humidity}%</div>
                <p className="text-xs text-white/70 mt-1">Comfortable moisture levels.</p>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full rounded-full" style={{ width: `${currentCity.humidity}%` }}></div>
              </div>
            </div>

            {/* Radar Preview */}
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img src={currentCity.radarUrl} alt="Radar" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-300" /> Live Radar
                </span>
              </div>
              <div className="relative z-10 my-4">
                <div className="text-lg font-bold">Doppler Map</div>
                <p className="text-xs text-white/80">Clear skies nearby.</p>
              </div>
              <button onClick={() => alert("Launching live radar...")} className="relative z-10 w-full py-2 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold">
                View Full Map
              </button>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: 7-DAY & AI HEALTH */}
        <div className="space-y-6">

          {/* 7-DAY FORECAST */}
          <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-extrabold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-300" /> 7-Day Outlook
              </h3>
            </div>
            <div className="space-y-3.5">
              {currentCity.forecast.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-16 font-bold text-sm">{f.day}</div>
                  <div className="flex items-center gap-2">
                    {getWeatherIcon(f.icon, "w-5 h-5")}
                    <span className="text-xs text-white/80">{f.condition}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold">{formatTemp(f.highC, f.highF)}</span>
                    <span className="text-xs text-white/60 ml-2">{formatTemp(f.lowC, f.lowF)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI HEALTH ADVISOR */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/60 to-purple-950/80 backdrop-blur-2xl border border-white/25 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold flex items-center gap-2 text-amber-300">
                <Sparkles className="w-5 h-5" /> AI Health Advisor
              </h3>
            </div>
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-xs font-bold text-amber-200 mb-1">Fitness & Running</div>
                <p className="text-xs text-white/90">{currentCity.healthAdvice.running}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-xs font-bold text-sky-200 mb-1">Allergies</div>
                <p className="text-xs text-white/90">{currentCity.healthAdvice.allergy}</p>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* FAVORITES MODAL */}
      {showFavoritesDrawer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex justify-end">
          <div className="w-full max-w-md h-full bg-slate-900/95 p-6 flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <h2 className="text-lg font-bold text-white">Saved Cities ({favorites.length})</h2>
              <button onClick={() => setShowFavoritesDrawer(false)} className="p-2 text-white/70"><X className="w-5 h-5" /></button>
            </div>
            <div className="mt-6 space-y-3 flex-1">
              {favorites.map((favId) => {
                const cityObj = cities.find((c) => c.id === favId) || mockSearchDatabase.find((c) => c.id === favId);
                if (!cityObj) return null;
                return (
                  <div key={cityObj.id} onClick={() => { handleSelectCity(cityObj); setShowFavoritesDrawer(false); }} className="p-4 rounded-2xl bg-white/10 cursor-pointer flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{cityObj.name}, {cityObj.country}</div>
                      <div className="text-xs text-amber-300">{cityObj.condition}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-white">{formatTemp(cityObj.tempC, cityObj.tempF)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setShowFavoritesDrawer(false)} className="w-full py-3 rounded-2xl bg-amber-400 text-slate-950 font-bold mt-4">
              Close
            </button>
          </div>
        </div>
      )}

      {/* WEATHER ADVISORY MODAL */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-white/25 rounded-3xl p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <div className="flex items-center gap-2.5 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-bold">Weather Advisory</h3>
              </div>
              <button onClick={() => setShowAlertModal(false)} className="text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <p className="py-4 text-sm text-slate-300">
              Local meteorological advisory active for {currentCity.name}. Monitor UV levels and stay hydrated during outdoor activities.
            </p>
            <div className="flex justify-end pt-2">
              <button onClick={() => setShowAlertModal(false)} className="px-6 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-bold text-sm">
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
