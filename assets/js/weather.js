// Quiz Blitz — weather widget.
// Gets the current weather from OpenWeatherMap and shows it in the header.

const WEATHER_API_KEY = 'a9576d1057914b16e0bbff3959b8ffa9';
const FALLBACK_CITY = 'London';

// Emoji for each weather condition (day / night).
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


// Build the request URL and send it. Returns a promise with the JSON data.
function fetchWeather(queryParams) {
  const url =
    'https://api.openweathermap.org/data/2.5/weather?' +
    queryParams +
    '&appid=' + WEATHER_API_KEY +
    '&units=metric';

  return fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error('Weather API responded with ' + response.status);
    }
    return response.json();
  });
}

// Choose an emoji based on the weather condition and time of day.
function pickIcon(main, iconCode) {
  // OpenWeatherMap icon codes end with 'd' for day and 'n' for night.
  let period = 'd';
  if (iconCode && iconCode.endsWith('n')) {
    period = 'n';
  }

  if (WEATHER_ICONS[main] && WEATHER_ICONS[main][period]) {
    return WEATHER_ICONS[main][period];
  }
  return '🌤️';
}

// Put the icon and temperature into the page.
function updateWidget(data) {
  const iconEl = document.querySelector('#weather-widget .weather-icon');
  const tempEl = document.querySelector('#weather-widget .weather-temp');
  if (!iconEl || !tempEl) return;

  const main = data.weather[0].main;
  const iconCode = data.weather[0].icon;
  const temp = Math.round(data.main.temp);

  iconEl.textContent = pickIcon(main, iconCode);
  tempEl.textContent = temp + '°';
}

// Ask the browser for the user's location. Wrapped in a Promise.
function getUserPosition() {
  return new Promise(function (resolve, reject) {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 5000,
      maximumAge: 10 * 60 * 1000 // cache position for 10 minutes
    });
  });
}

// Main: figure out query params (geolocation or fallback city), then fetch the weather.
function loadWeather() {
  // Step 1: build the query params.
  const paramsPromise = getUserPosition()
    .then(function (position) {
      return 'lat=' + position.coords.latitude + '&lon=' + position.coords.longitude;
    })
    .catch(function (err) {
      console.info('Geolocation unavailable, using fallback city:', err.message);
      return 'q=' + encodeURIComponent(FALLBACK_CITY);
    });

  // Step 2: get the weather and update the widget.
  paramsPromise
    .then(function (queryParams) {
      return fetchWeather(queryParams);
    })
    .then(function (data) {
      updateWidget(data);
    })
    .catch(function (err) {
      console.warn('Weather fetch failed:', err.message);
      // Widget keeps its default --° placeholder.
    });
}

document.addEventListener('DOMContentLoaded', loadWeather);
