const userlocation = document.getElementById("userlocation"),
weatherIcon = document.querySelector(".weatherIcon"),
temperature = document.querySelector(".temperature"),
feelslike = document.querySelector(".feelslike"),
description = document.querySelector(".description"),
date = document.querySelector(".date"),
city = document.querySelector(".city"),
HValue = document.getElementById("HValue"),
WValue = document.getElementById("WValue"),
CValue = document.getElementById("CValue"),
PValue = document.getElementById("PValue"),
SRValue = document.getElementById("SRValue"),
SSValue = document.getElementById("SSValue"),
TLValue= document.getElementById("TLValue"),
TMValue =document.getElementById("TMValue"),
VValue= document.getElementById("VValue"),
Forecast = document.querySelector(".Forecast");

const WEATHER_API_ENDPOINT =
`https://api.openweathermap.org/data/2.5/weather?appid=b04b6a57cdfb87cb3726c293b028e2c0&q=`;

const WEATHER_FORECAST_ENDPOINT =
`https://api.openweathermap.org/data/2.5/forecast?appid=b04b6a57cdfb87cb3726c293b028e2c0&units=metric&`;

function findUserLocation() {
    loadCityWeather(userlocation.value);
}

function loadCityWeather(cityName) {
    fetch(WEATHER_API_ENDPOINT + cityName)
        .then(res => res.json())
        .then(data => {
            if (data.cod != 200) return;

            city.innerHTML = `${data.name}, ${data.sys.country}`;
            weatherIcon.style.backgroundImage =
                `url(https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png)`;

            temperature.innerHTML = Math.round(data.main.temp - 273.15) + "°C";
            feelslike.innerHTML = "Feels like: " + Math.round(data.main.feels_like - 273.15);
            description.innerHTML = data.weather[0].description;

            HValue.innerHTML = data.main.humidity + "%";
            WValue.innerHTML = data.wind.speed + " km/h";
            CValue.innerHTML = data.clouds.all + "%";
            PValue.innerHTML = data.main.pressure + " mb";
            TMValue.innerHTML = Math.round(data.main.temp_max - 273.15) + "°C";
            TLValue.innerHTML = Math.round(data.main.temp_min - 273.15) + "°C";
            VValue.innerHTML= (data.visibility / 1000) + " km";

            const sunrise = new Date((data.sys.sunrise + data.timezone) * 1000);
            const sunset = new Date((data.sys.sunset + data.timezone) * 1000);
            SRValue.innerHTML = sunrise.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "UTC"
            })

            SSValue.innerHTML = sunset.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "UTC"
            })

            

            updateTime(data.timezone);

            fetch(`${WEATHER_FORECAST_ENDPOINT}lat=${data.coord.lat}&lon=${data.coord.lon}`)
                .then(res => res.json())
                .then(displayForecast);
        });
}

function updateTime(offset) {
    function tick() {
        const nowUTC = Date.now() / 1000;
        const local = new Date((nowUTC + offset) * 1000);
        date.innerHTML = local.toLocaleString([], {
            weekday: "long",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            hour12: true,
            timeZone: "UTC"
        });
    }
    tick();
    setInterval(tick, 60000);
}

function displayForecast(forecastData) {
    Forecast.innerHTML = "";
    const used = new Set();

    forecastData.list.forEach(item => {
        const d = new Date(item.dt * 1000);
        const key = d.toDateString();
        if (used.has(key)) return;
        used.add(key);

        const div = document.createElement("div");
        div.className = "forecast-day";
        div.innerHTML = `
            <h3>${d.toLocaleDateString([], { weekday: "long" })}</h3>
            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
            <p>${item.weather[0].description}</p>
            <p>${Math.round(item.main.temp)}°C</p>
        `;
        Forecast.appendChild(div);
    });
}

window.addEventListener("load", () => {
    loadCityWeather("Sydney");
});
