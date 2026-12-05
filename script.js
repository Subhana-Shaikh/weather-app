let cInp = document.querySelector("#city");
let srchbtn = document.querySelector("#button");
let result = document.querySelector("#result");
let temperature = document.querySelector("#temperature");
let humidity = document.querySelector("#humidity");

srchbtn.addEventListener("click", function() {
    let city = cInp.value.trim();

    if (city === "") {
        result.innerText = "Please enter a city";
        temperature.innerText = "";
        humidity.innerText = "";
        return;
    }

    result.innerText = "Loading...";
    temperature.innerText = "";
    humidity.innerText = "";

    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Request failed");
            }
            return response.json();
        })
        .then(data => {
            if (!data.results || data.results.length === 0) {
                result.innerText = "City not found";
                return;
            }

            let latitude = data.results[0].latitude;
            let longitude = data.results[0].longitude;
            let cityname = data.results[0].name;

            result.innerText = cityname;

            let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`;

            return fetch(weatherUrl);
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Weather request failed");
            }
            return response.json();
        })
        .then(weatherData => {
            temperature.innerText = "Temperature: " + weatherData.current.temperature_2m + " °C";
            humidity.innerText = "Humidity: " + weatherData.current.relative_humidity_2m + " %";
        })
        .catch(error => {
            result.innerText = "Something went wrong. Please try again.";
            console.log(error);
        });
});