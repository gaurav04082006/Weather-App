const apiKey = "d5bd403e00f5d16a2fafe2bf37e25f3a";

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod == 404) {
            alert("City not found!");
            return;
        }

        displayWeather(data);
        getForecast(city);

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}

// Display Weather
function displayWeather(data) {
    document.getElementById("cityName").innerHTML =
        data.name + ", " + data.sys.country;

    document.getElementById("temp").innerHTML =
        data.main.temp + " °C";

    document.getElementById("condition").innerHTML =
        "Condition: " + data.weather[0].main;

    document.getElementById("humidity").innerHTML =
        "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerHTML =
        "Wind Speed: " + data.wind.speed + " m/s";
}

// Get Current Location
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

                try {
                    const response = await fetch(url);
                    const data = await response.json();

                    displayWeather(data);
                    getForecastByLocation(lat, lon);

                } catch (error) {
                    console.log(error);
                    alert("Unable to fetch weather.");
                }

            },
            () => {
                alert("Location permission denied!");
            }
        );
    } else {
        alert("Geolocation is not supported in this browser.");
    }
}
async function getForecast(city) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        const forecastBox = document.getElementById("forecast");
        forecastBox.innerHTML = "";

        // Every 8th item = Next Day (3hr interval × 8 = 24hr)
        for (let i = 0; i < data.list.length; i += 8) {

            const item = data.list[i];

            const date = new Date(item.dt_txt);

            const day = date.toLocaleDateString("en-US", {
                weekday: "short"
            });

            forecastBox.innerHTML += `
                <div class="forecast-card">
                    <h4>${day}</h4>
                    <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                    <h3>${Math.round(item.main.temp)}°C</h3>
                    <p>${item.weather[0].main}</p>
                </div>
            `;
        }

    } catch (error) {
        console.log(error);
    }
}
async function getForecastByLocation(lat, lon) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        const forecastBox = document.getElementById("forecast");
        forecastBox.innerHTML = "";

        for (let i = 0; i < data.list.length; i += 8) {

            const item = data.list[i];

            const day = new Date(item.dt_txt).toLocaleDateString("en-US", {
                weekday: "short"
            });

            forecastBox.innerHTML += `
                <div class="forecast-card">
                    <h4>${day}</h4>
                    <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                    <h3>${Math.round(item.main.temp)}°C</h3>
                    <p>${item.weather[0].main}</p>
                </div>
            `;
        }

    } catch (error) {
        console.log(error);
    }
}
