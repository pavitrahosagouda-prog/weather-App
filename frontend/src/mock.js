// ==================== MOCK DATA & CITY DATABASE ====================
// This file holds all sample weather data used by the app before a real
// weather API is wired up in server.py. Keeping it separate from App.js
// makes it easy to swap for live API calls later.

export const initialCities = [
  {
    id: "new-york",
    name: "New York",
    country: "United States",
    timezone: "EDT (UTC-4)",
    tempC: 22,
    tempF: 72,
    feelsLikeC: 23,
    feelsLikeF: 73,
    condition: "Partly Cloudy",
    conditionCode: "partly-cloudy",
    highC: 26,
    highF: 79,
    lowC: 17,
    lowF: 63,
    humidity: 58,
    windSpeedKmh: 14,
    windSpeedMph: 9,
    windDirection: "NW",
    windDegree: 310,
    pressure: 1014,
    visibilityKm: 16,
    visibilityMi: 10,
    uvIndex: 5,
    uvLevel: "Moderate",
    aqi: 42,
    aqiStatus: "Good",
    aqiPollutant: "PM2.5",
    sunrise: "06:12 AM",
    sunset: "07:48 PM",
    daylightHours: "13h 36m",
    healthAdvice: {
      running: "Great conditions for a morning run! Mild air and good visibility.",
      allergy: "Moderate tree pollen levels. Sensitive individuals should take precautions.",
      uv: "Sunscreen recommended if spending over 30 minutes outdoors between 11 AM - 3 PM.",
      outdoor: "Ideal weather for outdoor dining, gardening, and walking."
    },
    hourly: [
      { time: "12 AM", tempC: 18, tempF: 64, condition: "Clear", icon: "moon" },
      { time: "3 AM", tempC: 17, tempF: 63, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 19, tempF: 66, condition: "Sunrise", icon: "sunrise" },
      { time: "9 AM", tempC: 21, tempF: 70, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "12 PM", tempC: 25, tempF: 77, condition: "Sunny", icon: "sun" },
      { time: "3 PM", tempC: 26, tempF: 79, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "6 PM", tempC: 23, tempF: 73, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "9 PM", tempC: 20, tempF: 68, condition: "Clear", icon: "moon" }
    ],
    forecast: [
      { day: "Today", condition: "Partly Cloudy", highC: 26, highF: 79, lowC: 17, lowF: 63, icon: "cloud-sun", rainChance: "10%" },
      { day: "Fri", condition: "Sunny", highC: 28, highF: 82, lowC: 18, lowF: 64, icon: "sun", rainChance: "5%" },
      { day: "Sat", condition: "Thunderstorm", highC: 24, highF: 75, lowC: 16, lowF: 61, icon: "cloud-lightning", rainChance: "85%" },
      { day: "Sun", condition: "Heavy Rain", highC: 20, highF: 68, lowC: 15, lowF: 59, icon: "cloud-rain", rainChance: "90%" },
      { day: "Mon", condition: "Sunny", highC: 23, highF: 73, lowC: 14, lowF: 57, icon: "sun", rainChance: "0%" },
      { day: "Tue", condition: "Partly Cloudy", highC: 25, highF: 77, lowC: 16, lowF: 61, icon: "cloud-sun", rainChance: "20%" },
      { day: "Wed", condition: "Sunny", highC: 27, highF: 81, lowC: 18, lowF: 64, icon: "sun", rainChance: "5%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1527489377706-5bf97e601852?auto=format&fit=crop&w=800&q=80",
    gradient: "from-sky-500 via-indigo-600 to-slate-900"
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    timezone: "JST (UTC+9)",
    tempC: 28,
    tempF: 82,
    feelsLikeC: 31,
    feelsLikeF: 88,
    condition: "Sunny",
    conditionCode: "sunny",
    highC: 31,
    highF: 88,
    lowC: 22,
    lowF: 72,
    humidity: 65,
    windSpeedKmh: 8,
    windSpeedMph: 5,
    windDirection: "SE",
    windDegree: 140,
    pressure: 1010,
    visibilityKm: 14,
    visibilityMi: 9,
    uvIndex: 8,
    uvLevel: "Very High",
    aqi: 68,
    aqiStatus: "Moderate",
    aqiPollutant: "O3",
    sunrise: "04:45 AM",
    sunset: "06:52 PM",
    daylightHours: "14h 07m",
    healthAdvice: {
      running: "High UV and humidity. Best to run early morning before 8 AM.",
      allergy: "Low pollen count. Good day for outdoor activities.",
      uv: "Very High UV! Apply SPF 50+ sunscreen and wear sunglasses.",
      outdoor: "Stay hydrated during afternoon outings."
    },
    hourly: [
      { time: "12 AM", tempC: 24, tempF: 75, condition: "Clear", icon: "moon" },
      { time: "3 AM", tempC: 23, tempF: 73, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 25, tempF: 77, condition: "Sunrise", icon: "sunrise" },
      { time: "9 AM", tempC: 28, tempF: 82, condition: "Sunny", icon: "sun" },
      { time: "12 PM", tempC: 31, tempF: 88, condition: "Sunny", icon: "sun" },
      { time: "3 PM", tempC: 30, tempF: 86, condition: "Sunny", icon: "sun" },
      { time: "6 PM", tempC: 27, tempF: 81, condition: "Sunset", icon: "sunset" },
      { time: "9 PM", tempC: 25, tempF: 77, condition: "Clear", icon: "moon" }
    ],
    forecast: [
      { day: "Today", condition: "Sunny", highC: 31, highF: 88, lowC: 22, lowF: 72, icon: "sun", rainChance: "0%" },
      { day: "Fri", condition: "Sunny", highC: 32, highF: 90, lowC: 23, lowF: 73, icon: "sun", rainChance: "5%" },
      { day: "Sat", condition: "Partly Cloudy", highC: 29, highF: 84, lowC: 21, lowF: 70, icon: "cloud-sun", rainChance: "15%" },
      { day: "Sun", condition: "Showers", highC: 26, highF: 79, lowC: 20, lowF: 68, icon: "cloud-rain", rainChance: "80%" },
      { day: "Mon", condition: "Thunderstorm", highC: 25, highF: 77, lowC: 19, lowF: 66, icon: "cloud-lightning", rainChance: "90%" },
      { day: "Tue", condition: "Cloudy", highC: 27, highF: 81, lowC: 20, lowF: 68, icon: "cloud", rainChance: "30%" },
      { day: "Wed", condition: "Sunny", highC: 30, highF: 86, lowC: 22, lowF: 72, icon: "sun", rainChance: "10%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    gradient: "from-amber-500 via-orange-600 to-rose-900"
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    timezone: "BST (UTC+1)",
    tempC: 16,
    tempF: 61,
    feelsLikeC: 15,
    feelsLikeF: 59,
    condition: "Light Rain",
    conditionCode: "rain",
    highC: 18,
    highF: 64,
    lowC: 11,
    lowF: 52,
    humidity: 82,
    windSpeedKmh: 22,
    windSpeedMph: 14,
    windDirection: "WSW",
    windDegree: 240,
    pressure: 1008,
    visibilityKm: 10,
    visibilityMi: 6,
    uvIndex: 3,
    uvLevel: "Moderate",
    aqi: 28,
    aqiStatus: "Good",
    aqiPollutant: "PM10",
    sunrise: "05:04 AM",
    sunset: "09:12 PM",
    daylightHours: "16h 08m",
    healthAdvice: {
      running: "Cool and crisp air, but bring a waterproof jacket for sudden showers.",
      allergy: "Very low pollen levels. Great for allergy sufferers.",
      uv: "Low UV index today. Sun protection optional.",
      outdoor: "Umbrella needed. Puddles expected around parks."
    },
    hourly: [
      { time: "12 AM", tempC: 13, tempF: 55, condition: "Light Rain", icon: "cloud-rain" },
      { time: "3 AM", tempC: 12, tempF: 54, condition: "Cloudy", icon: "cloud" },
      { time: "6 AM", tempC: 13, tempF: 55, condition: "Sunrise", icon: "sunrise" },
      { time: "9 AM", tempC: 15, tempF: 59, condition: "Light Rain", icon: "cloud-rain" },
      { time: "12 PM", tempC: 18, tempF: 64, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "3 PM", tempC: 17, tempF: 63, condition: "Showers", icon: "cloud-rain" },
      { time: "6 PM", tempC: 16, tempF: 61, condition: "Cloudy", icon: "cloud" },
      { time: "9 PM", tempC: 14, tempF: 57, condition: "Cloudy", icon: "cloud" }
    ],
    forecast: [
      { day: "Today", condition: "Light Rain", highC: 18, highF: 64, lowC: 11, lowF: 52, icon: "cloud-rain", rainChance: "75%" },
      { day: "Fri", condition: "Cloudy", highC: 19, highF: 66, lowC: 12, lowF: 54, icon: "cloud", rainChance: "35%" },
      { day: "Sat", condition: "Partly Cloudy", highC: 21, highF: 70, lowC: 13, lowF: 55, icon: "cloud-sun", rainChance: "20%" },
      { day: "Sun", condition: "Sunny", highC: 23, highF: 73, lowC: 14, lowF: 57, icon: "sun", rainChance: "10%" },
      { day: "Mon", condition: "Light Rain", highC: 17, highF: 63, lowC: 11, lowF: 52, icon: "cloud-rain", rainChance: "80%" },
      { day: "Tue", condition: "Cloudy", highC: 18, highF: 64, lowC: 12, lowF: 54, icon: "cloud", rainChance: "40%" },
      { day: "Wed", condition: "Sunny", highC: 20, highF: 68, lowC: 13, lowF: 55, icon: "sun", rainChance: "15%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=800&q=80",
    gradient: "from-slate-600 via-blue-800 to-zinc-900"
  }
];

export const mockSearchDatabase = [
  {
    name: "Paris", country: "France", tempC: 20, tempF: 68, condition: "Partly Cloudy", conditionCode: "partly-cloudy",
    highC: 23, highF: 73, lowC: 13, lowF: 55, humidity: 62, windSpeedKmh: 12, windSpeedMph: 7,
    windDirection: "W", windDegree: 270, pressure: 1015, visibilityKm: 15, visibilityMi: 9,
    uvIndex: 4, uvLevel: "Moderate", aqi: 35, aqiStatus: "Good", aqiPollutant: "PM2.5",
    sunrise: "05:58 AM", sunset: "09:30 PM", daylightHours: "15h 32m",
    healthAdvice: {
      running: "Pleasant temperatures for a jog.",
      allergy: "Moderate grass pollen.",
      uv: "Moderate UV.",
      outdoor: "Great for café hopping."
    },
    hourly: [
      { time: "12 AM", tempC: 15, tempF: 59, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 14, tempF: 57, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 20, tempF: 68, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "6 PM", tempC: 19, tempF: 66, condition: "Sunny", icon: "sun" }
    ],
    forecast: [
      { day: "Today", condition: "Partly Cloudy", highC: 23, highF: 73, lowC: 13, lowF: 55, icon: "cloud-sun", rainChance: "10%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    gradient: "from-blue-500 via-indigo-600 to-slate-900"
  },
  {
    name: "Sydney", country: "Australia", tempC: 24, tempF: 75, condition: "Sunny", conditionCode: "sunny",
    highC: 26, highF: 79, lowC: 15, lowF: 59, humidity: 52, windSpeedKmh: 16, windSpeedMph: 10,
    windDirection: "ENE", windDegree: 70, pressure: 1022, visibilityKm: 20, visibilityMi: 12,
    uvIndex: 6, uvLevel: "High", aqi: 32, aqiStatus: "Good", aqiPollutant: "PM2.5",
    sunrise: "06:34 AM", sunset: "05:21 PM", daylightHours: "10h 47m",
    healthAdvice: {
      running: "Splendid running weather along the harbor!",
      allergy: "Low pollen.",
      uv: "High UV.",
      outdoor: "Perfect for beach walks."
    },
    hourly: [
      { time: "12 AM", tempC: 17, tempF: 63, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 16, tempF: 61, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 24, tempF: 75, condition: "Sunny", icon: "sun" },
      { time: "6 PM", tempC: 21, tempF: 70, condition: "Sunset", icon: "sunset" }
    ],
    forecast: [
      { day: "Today", condition: "Sunny", highC: 26, highF: 79, lowC: 15, lowF: 59, icon: "sun", rainChance: "0%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    gradient: "from-blue-600 via-teal-700 to-emerald-950"
  },
  {
    name: "Mumbai", country: "India", tempC: 31, tempF: 88, condition: "Humid", conditionCode: "cloud-sun",
    highC: 33, highF: 91, lowC: 26, lowF: 79, humidity: 78, windSpeedKmh: 10, windSpeedMph: 6,
    windDirection: "SW", windDegree: 220, pressure: 1008, visibilityKm: 8, visibilityMi: 5,
    uvIndex: 9, uvLevel: "Very High", aqi: 95, aqiStatus: "Moderate", aqiPollutant: "PM2.5",
    sunrise: "06:15 AM", sunset: "07:05 PM", daylightHours: "12h 50m",
    healthAdvice: {
      running: "High humidity — hydrate well and avoid midday runs.",
      allergy: "Moderate pollution levels may affect sensitive individuals.",
      uv: "Very High UV. Sunscreen essential.",
      outdoor: "Best enjoyed in early morning or evening."
    },
    hourly: [
      { time: "12 AM", tempC: 27, tempF: 81, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 26, tempF: 79, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 31, tempF: 88, condition: "Humid", icon: "cloud-sun" },
      { time: "6 PM", tempC: 29, tempF: 84, condition: "Sunset", icon: "sunset" }
    ],
    forecast: [
      { day: "Today", condition: "Humid", highC: 33, highF: 91, lowC: 26, lowF: 79, icon: "cloud-sun", rainChance: "40%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=800&q=80",
    gradient: "from-orange-500 via-amber-600 to-slate-900"
  },
  {
    name: "Delhi", country: "India", tempC: 29, tempF: 84, condition: "Sunny", conditionCode: "sunny",
    highC: 34, highF: 93, lowC: 22, lowF: 72, humidity: 45, windSpeedKmh: 8, windSpeedMph: 5,
    windDirection: "N", windDegree: 10, pressure: 1006, visibilityKm: 6, visibilityMi: 4,
    uvIndex: 10, uvLevel: "Extreme", aqi: 158, aqiStatus: "Unhealthy", aqiPollutant: "PM2.5",
    sunrise: "05:45 AM", sunset: "07:20 PM", daylightHours: "13h 35m",
    healthAdvice: {
      running: "Poor air quality — consider indoor exercise instead.",
      allergy: "High pollution and dust levels today.",
      uv: "Extreme UV. Avoid direct sun 11 AM - 4 PM.",
      outdoor: "Wear a mask if sensitive to air pollution."
    },
    hourly: [
      { time: "12 AM", tempC: 24, tempF: 75, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 23, tempF: 73, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 33, tempF: 91, condition: "Sunny", icon: "sun" },
      { time: "6 PM", tempC: 30, tempF: 86, condition: "Sunset", icon: "sunset" }
    ],
    forecast: [
      { day: "Today", condition: "Sunny", highC: 34, highF: 93, lowC: 22, lowF: 72, icon: "sun", rainChance: "5%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
    gradient: "from-yellow-500 via-orange-600 to-red-900"
  },
  {
    name: "Bangalore", country: "India", tempC: 24, tempF: 75, condition: "Partly Cloudy", conditionCode: "partly-cloudy",
    highC: 27, highF: 81, lowC: 18, lowF: 64, humidity: 60, windSpeedKmh: 12, windSpeedMph: 7,
    windDirection: "E", windDegree: 90, pressure: 1013, visibilityKm: 12, visibilityMi: 7,
    uvIndex: 7, uvLevel: "High", aqi: 55, aqiStatus: "Moderate", aqiPollutant: "PM10",
    sunrise: "06:05 AM", sunset: "06:40 PM", daylightHours: "12h 35m",
    healthAdvice: {
      running: "Pleasant weather for outdoor activity all day.",
      allergy: "Low to moderate pollen count.",
      uv: "High UV around midday, sunscreen recommended.",
      outdoor: "Great weather for parks and outdoor cafes."
    },
    hourly: [
      { time: "12 AM", tempC: 19, tempF: 66, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 18, tempF: 64, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 26, tempF: 79, condition: "Partly Cloudy", icon: "cloud-sun" },
      { time: "6 PM", tempC: 23, tempF: 73, condition: "Sunset", icon: "sunset" }
    ],
    forecast: [
      { day: "Today", condition: "Partly Cloudy", highC: 27, highF: 81, lowC: 18, lowF: 64, icon: "cloud-sun", rainChance: "25%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1580658205085-376a496e2e7f?auto=format&fit=crop&w=800&q=80",
    gradient: "from-emerald-500 via-teal-600 to-slate-900"
  },
  {
    name: "Dubai", country: "United Arab Emirates", tempC: 38, tempF: 100, condition: "Sunny", conditionCode: "sunny",
    highC: 41, highF: 106, lowC: 30, lowF: 86, humidity: 35, windSpeedKmh: 15, windSpeedMph: 9,
    windDirection: "N", windDegree: 350, pressure: 1004, visibilityKm: 10, visibilityMi: 6,
    uvIndex: 11, uvLevel: "Extreme", aqi: 62, aqiStatus: "Moderate", aqiPollutant: "PM10",
    sunrise: "05:35 AM", sunset: "07:10 PM", daylightHours: "13h 35m",
    healthAdvice: {
      running: "Extreme heat — exercise only in early morning or evening.",
      allergy: "Low pollen, occasional dust.",
      uv: "Extreme UV, seek shade whenever possible.",
      outdoor: "Stay hydrated and avoid midday sun exposure."
    },
    hourly: [
      { time: "12 AM", tempC: 32, tempF: 90, condition: "Clear", icon: "moon" },
      { time: "6 AM", tempC: 31, tempF: 88, condition: "Sunrise", icon: "sunrise" },
      { time: "12 PM", tempC: 40, tempF: 104, condition: "Sunny", icon: "sun" },
      { time: "6 PM", tempC: 36, tempF: 97, condition: "Sunset", icon: "sunset" }
    ],
    forecast: [
      { day: "Today", condition: "Sunny", highC: 41, highF: 106, lowC: 30, lowF: 86, icon: "sun", rainChance: "0%" }
    ],
    radarUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    gradient: "from-amber-400 via-yellow-600 to-orange-900"
  }
];