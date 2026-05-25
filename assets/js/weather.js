// Quiz Blitz — weather widget
// Fetches current weather from OpenWeatherMap and updates the header widget.

const WEATHER_API_KEY = 'a9576d1057914b16e0bbff3959b8ffa9';
const FALLBACK_CITY = 'London';

// Map of API "main" condition + day/night flag to emoji.
const WEATHER_ICONS = {
  Clear:        { d: '☀️', n: '🌙' },
  Clouds:       { d: '☁️', n: '☁️' },
  Rain:         { d: '🌧️', n: '🌧️' },
  Drizzle:      { d: '🌦️', n: '🌧️' },
  Thunderstorm: { d: '⛈️', n: '⛈️' },
  Snow:         { d: '🌨️', n: '🌨️' },
  Mist:         { d: '🌫️', n: '🌫️' },
  Fog:          { d: '🌫️', n: '🌫️' },
  Haze:         { d: '🌫️', n: '🌫️' },
  Smoke:        { d: '🌫️', n: '🌫️' },
  Dust:         { d: '🌫️', n: '🌫️' }
};

async function fetchWeather(queryParams) {
  const url = `https://api.openweathermap.org/data/2.5/weather?${queryParams}&appid=${WEATHER_API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API responded with ${response.status}`);
  }
  return response.json();
}

function pickIcon(main, iconCode) {
  const period = iconCode && iconCode.endsWith('n') ? 'n' : 'd';
  return WEATHER_ICONS[main]?.[period] ?? '🌤️';
}

function updateWidget(data) {
  const iconEl = document.querySelector('#weather-widget .weather-icon');
  const tempEl = document.querySelector('#weather-widget .weather-temp');
  if (!iconEl || !tempEl) return;

  const main = data.weather[0].main;
  const iconCode = data.weather[0].icon;
  const temp = Math.round(data.main.temp);

  iconEl.textContent = pickIcon(main, iconCode);
  tempEl.textContent = `${temp}°`;
}

function getUserPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 5000,
      maximumAge: 10 * 60 * 1000 // cache position for 10 min
    });
  });
}

async function loadWeather() {
  let queryParams;

  // Try geolocation first. Fall back to default city on denial or error.
  try {
    const position = await getUserPosition();
    queryParams = `lat=${position.coords.latitude}&lon=${position.coords.longitude}`;
  } catch (err) {
    console.info('Geolocation unavailable, using fallback city:', err.message);
    queryParams = `q=${encodeURIComponent(FALLBACK_CITY)}`;
  }

  try {
    const data = await fetchWeather(queryParams);
    updateWidget(data);
  } catch (err) {
    console.warn('Weather fetch failed:', err.message);
    // Widget keeps its default --° placeholder.
  }
}

document.addEventListener('DOMContentLoaded', loadWeather);
