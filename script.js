async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "d5bd403e00f5d16a2fafe2bf37e25f3a";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.cod == 404) {
            alert("City not found!");
            return;
        }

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

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}