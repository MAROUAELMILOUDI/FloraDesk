const closeBtn = document.querySelector(".close-meteo");
const meteoBtn = document.getElementById("weather-btn");
const overlay = document.getElementById("meteo-overlay");
const sideBar = document.getElementById("meteo-sidebar");

const cityInput = document.getElementById("city");
const weatherLoad = document.getElementById("weather-loader");
const weatherErr = document.getElementById("weather-error");
const result = document.getElementById("weather-result");


function open(){
    overlay.classList.remove("hidden");
    sideBar.classList.remove("translate-x-full");
}

function close(){
    overlay.classList.add("hidden");
    sideBar.classList.add("translate-x-full");
}

meteoBtn.addEventListener("click", open);
closeBtn.addEventListener("click", close);
overlay.addEventListener("click", close);

function getAdvice(temp, rain){
    if(rain > 0) return "Risk of rain: reduce outdoor watering.";
    if(temp >= 35)  return "Strong heat: watch plant hydration.";
    if(temp <= 5) return "Cold: protect sensitive plants.";
    return "Good conditions: normal watering.";
}

async function searchWeather() {
    const city = cityInput.value.trim();
    if (city === "") return;

    weatherLoad.classList.remove("hidden");
    weatherErr.classList.add("hidden");
    result.classList.add("hidden");

    try {
        // 1. City name -> coordinates
        const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1";
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found.");
        }

        const place = geoData.results[0];
        const latitude = place.latitude;
        const longitude = place.longitude;
        const cityName = place.name;

        // 2. Coordinates -> current weather
        const meteoUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude +
            "&longitude=" + longitude +
            "&current=temperature_2m,wind_speed_10m,precipitation";
        const meteoResponse = await fetch(meteoUrl);
        const meteoData = await meteoResponse.json();

        const temp = meteoData.current.temperature_2m;
        const wind = meteoData.current.wind_speed_10m;
        const rain = meteoData.current.precipitation;

        // 3. Display
        document.getElementById("weather-city").textContent = cityName;
        document.getElementById("weather-temp").textContent = temp + " °C";
        document.getElementById("weather-wind").textContent = "Wind: " + wind + " km/h";
        document.getElementById("weather-rain").textContent = "Rain: " + rain + " mm";
        document.getElementById("weather-advice").textContent = getAdvice(temp, rain);
        result.classList.remove("hidden");

    } catch (error) {
        if (error.message === "City not found.") {
            weatherErr.textContent = "City not found.";
        } else {
            weatherErr.textContent = "Network error, please try again.";
        }
        weatherErr.classList.remove("hidden");
    }

    weatherLoad.classList.add("hidden");
}

cityInput.addEventListener("keydown", (e) =>{
    if(e.key === "Enter") searchWeather();
})