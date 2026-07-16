const fetchWeather = async (lat, lng) => {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m`,
    );

    const resText = await response.json();

    return resText;
};

const getWeather = async () => {
    let box = document.getElementById("weather-box");

    let location = element.value.split(",");
    let lat = Number(location[0]);
    let lng = Number(location[1]);

    box.innerHTML = `
        - 위도: ${lat} 
        - 경도: ${lng} 
        `;

    box.innerHTML += `\n Loading...🚗`;
    const weather = await fetchWeather(lat, lng);

    box.innerHTML += `
        현재 기온: ${weather.current["temperature_2m"]}
        현재 습도: ${weather.current["relative_humidity_2m"]}
    
    `;
};

let element = document.getElementById("select-weather");
element.addEventListener("change", getWeather);
