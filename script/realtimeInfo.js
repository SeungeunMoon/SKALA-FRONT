import { fetchWeather } from "./module/weatherAPI.js";

let element = document.getElementById("select-weather");

const getWeather = async () => {
    let box = document.getElementById("weather-box");

    let location = element.value.split(",");
    let lat = Number(location[0]);
    let lng = Number(location[1]);

    box.innerHTML = `
        <div class="weather-coords">위도 ${lat} · 경도 ${lng}</div>
        <div class="weather-loading">Loading...🚗</div>
    `;

    const weather = await fetchWeather(lat, lng);

    box.innerHTML = `
        <div class="weather-coords">위도 ${lat} · 경도 ${lng}</div>
        <div class="weather-temp">${weather.current["temperature_2m"]}°C</div>
        <div class="weather-humidity">💧 습도 ${weather.current["relative_humidity_2m"]}%</div>
    `;
};

element.addEventListener("change", getWeather);
