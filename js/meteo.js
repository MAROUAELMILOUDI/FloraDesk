const closeBtn = document.querySelector(".close-meteo");
const meteoBtn = document.getElementById("weather-btn");
const overlay = document.getElementById("meteo-overlay");
const sideBar = document.getElementById("meteo-sidebar");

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