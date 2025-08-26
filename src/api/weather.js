

const KEY = process.env.REACT_APP_OWM_KEY || process.env.VITE_OWM_KEY || ""; 
const BASE = "https://api.openweathermap.org/data/2.5";


const mockCurrent = (city) => ({
  name: city,
  sys: { country: "CZ" },
  dt: Math.floor(Date.now() / 1000),
  weather: [{ main: "Clear", icon: "01d" }],
  main: { temp: 22, temp_min: 19, temp_max: 25, feels_like: 22, humidity: 48, pressure: 1017 },
  wind: { speed: 3.7 },
  coord: { lon: 14.4, lat: 50.1 }
});

const mockHourly = () => ({
  hours: Array.from({ length: 12 }, (_, i) => ({ t: `${(i + 8) % 24}:00`, temp: 16 + Math.round(Math.sin(i / 2) * 6) }))
});

const mockDaily = () => ({
  days: Array.from({ length: 7 }, (_, i) => ({
    dt: Math.floor((Date.now() + i * 86400000) / 1000),
    temp: { day: 18 + (i % 3), night: 10 + (i % 2) },
    weather: [{ main: "Clear", icon: "01d" }]
  }))
});


export async function fetchCurrentWeather(city) {
  if (!KEY) return mockCurrent(city);
  try {
    const url = `${BASE}/weather?q=${encodeURIComponent(city)}&appid=${KEY}&units=metric`;
    const resp = await fetch(url);
    if (!resp.ok) return mockCurrent(city);
    const data = await resp.json();
    return data;
  } catch (err) {
    console.error("fetchCurrentWeather error:", err);
    return mockCurrent(city);
  }
}

export async function fetchHourly(city) {
  if (!KEY) return mockHourly();
  try {
   
    const geoResp = await fetch(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${KEY}`);
    if (!geoResp.ok) return mockHourly();
    const geo = await geoResp.json();
    const { lat, lon } = geo.coord || {};
    if (lat == null || lon == null) return mockHourly();

    
    const oneUrl = `${BASE}/onecall?lat=${lat}&lon=${lon}&exclude=minutely,daily,alerts&units=metric&appid=${KEY}`;
    const oneResp = await fetch(oneUrl);
    if (!oneResp.ok) return mockHourly();
    const one = await oneResp.json();
    const hours = (one.hourly || []).slice(0, 12).map((h, i) => ({
      t: new Date(h.dt * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      temp: Math.round(h.temp)
    }));
    return { hours };
  } catch (err) {
    console.error("fetchHourly error:", err);
    return mockHourly();
  }
}

export async function fetchWeekly(city) {
  if (!KEY) return mockDaily();
  try {
   
    const geoResp = await fetch(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${KEY}`);
    if (!geoResp.ok) return mockDaily();
    const geo = await geoResp.json();
    const { lat, lon } = geo.coord || {};
    if (lat == null || lon == null) return mockDaily();

    const oneUrl = `${BASE}/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&units=metric&appid=${KEY}`;
    const oneResp = await fetch(oneUrl);
    if (!oneResp.ok) return mockDaily();
    const one = await oneResp.json();
   
    return { days: (one.daily || []).slice(0, 7) };
  } catch (err) {
    console.error("fetchWeekly error:", err);
    return mockDaily();
  }
}


export const fetchWeatherByCity = fetchCurrentWeather;
export const fetchWeeklyForecast = fetchWeekly;


export default {
  fetchCurrentWeather,
  fetchHourly,
  fetchWeekly,
  fetchWeatherByCity,
  fetchWeeklyForecast
};
