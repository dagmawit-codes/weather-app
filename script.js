// 1. Get HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const message = document.getElementById("message");

// 2. Listen for button click
searchBtn.addEventListener("click", getWeather);

// 3. Main weather function
async function getWeather() {
  const city = cityInput.value.trim();

  // Check empty input
  if (city === "") {
    message.textContent = "Please enter a city name.";
    return;
  }

  try {
    message.textContent = "Loading weather...";
    weatherResult.innerHTML = "";

    // 4. Get city coordinates
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
      throw new Error("Could not search for city.");
    }

    const geoData = await geoResponse.json();

    // Check if city exists
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another city.");
    }

    const location = geoData.results[0];

    const latitude = location.latitude;
    const longitude = location.longitude;

    // 5. Get weather information
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
      throw new Error("Could not get weather information.");
    }

    const weatherData = await weatherResponse.json();

    const temperature = weatherData.current.temperature_2m;
    const windSpeed = weatherData.current.wind_speed_10m;

    // 6. Display weather information
    message.textContent = "";

    weatherResult.innerHTML = `
            <h2>${location.name}, ${location.country}</h2>

            <div class="weather-icon">🌤️</div>

            <div class="temperature">
                ${temperature}°C
            </div>

            <p>🌬️ Wind Speed: ${windSpeed} km/h</p>
        `;
  } catch (error) {
    message.textContent = error.message;
    weatherResult.innerHTML = "";
  }
}

// 7. Allow Enter key to search
cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});
