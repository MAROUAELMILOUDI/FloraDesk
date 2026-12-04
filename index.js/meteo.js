const closeBtn = document.querySelector(".close-meteo");
const meteoBtn = document.getElementById("weather-btn");
const overlay = document.getElementById("meteo-overlay");
const sideBar = document.getElementById("meteo-sidebar");

const cityInput = document.getElementById("city");
const weatherLoad = document.getElementById("weather-loader");
const weatherErr = document.getElementById("weather-error");
const result = document.getElementById("weather-result");


function openSidebar(){
    overlay.classList.remove("hidden");
    sideBar.classList.remove("translate-x-full");
}

function closeSidebar(){
    overlay.classList.add("hidden");
    sideBar.classList.add("translate-x-full");
}

meteoBtn.addEventListener("click", openSidebar);
closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

function getAdvice(temp, rain){
    if(rain > 0) return "Risque de pluie : réduire l'arrosage extérieur.";
    if(temp >= 35)  return "Chaleur intense : surveille l’hydratation des plantes.";
    if(temp <= 5) return "Froid : protège les plantes sensibles.";
    return "Bonnes conditions : arrosage normal.";
}

async function searchWeather() {
    const city = cityInput.value.trim();
    if (city === "") return;

    weatherLoad.classList.remove("hidden");
    weatherErr.classList.add("hidden");
    result.classList.add("hidden");

    try {
        const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1";
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("Ville introuvable.");
        }

        const place = geoData.results[0];
        const latitude = place.latitude;
        const longitude = place.longitude;
        const cityName = place.name;

        const meteoUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude +
            "&longitude=" + longitude +
            "&current=temperature_2m,wind_speed_10m,precipitation";
        const meteoResponse = await fetch(meteoUrl);
        const meteoData = await meteoResponse.json();

        const temp = meteoData.current.temperature_2m;
        const wind = meteoData.current.wind_speed_10m;
        const rain = meteoData.current.precipitation;

        
        document.getElementById("weather-city").textContent = cityName;
        document.getElementById("weather-temp").textContent = temp + " °C";
        document.getElementById("weather-wind").textContent = "Vent: " + wind + " km/h";
        document.getElementById("weather-rain").textContent = "Pluie: " + rain + " mm";
        document.getElementById("weather-advice").textContent = getAdvice(temp, rain);
        result.classList.remove("hidden");

    } catch (error) {
        if (error.message === "Ville introuvable.") {
            weatherErr.textContent = "Ville introuvable.";
        } else {
            weatherErr.textContent = "Erreur réseau, essayer plus tard.";
        }
        weatherErr.classList.remove("hidden");
    }

    weatherLoad.classList.add("hidden");
}

cityInput.addEventListener("keydown", (e) =>{
    if(e.key === "Enter") searchWeather();
});