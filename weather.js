function getWeather() {
    let city = document.getElementById("city").value;
    let result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "Please enter a city name ❌";
        return;
    }

    let apiKey = "b871acae5801b095d9c88d1ba2c39992";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                result.innerHTML = "City not found 😢";
            } else {
                result.innerHTML = `
    <i class="fa-solid fa-sun sun-icon"></i>
    <h2>${data.name}</h2>

    <div class="info">
        <div class="box">
            🌡️ <br>
            ${data.main.temp} °C
        </div>

        <div class="box">
            ☁️ <br>
            ${data.weather[0].main}
        </div>
    </div>
`;


                // result.innerHTML = `
                //     <img src="${iconUrl}" alt="weather icon">
                //     <h2>${data.name}</h2>

                //     <div class="info">
                //         <div class="box">
                //             🌡️ <br>
                //             ${data.main.temp} °C
                //         </div>

                //         <div class="box">
                //             ☁️ <br>
                //             ${data.weather[0].main}
                //         </div>
                //     </div>
                // `;
            }
        })
        .catch(error => {
            result.innerHTML = "Error fetching data 😐";
        });
}
