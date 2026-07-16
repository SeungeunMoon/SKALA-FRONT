const fetchWeather = async (lat, lng) => {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m`,
    );

    const resText = await response.json();

    return resText;
};

export { fetchWeather };
