const apiKey = "6e7b05e30a1b1a2458fe7c218e74518b";

function getWeather() {
  const city = document.getElementById("cityinput").value;

  if (!city) {
    document.getElementById("weatherResult").innerHTML = "Enter a city!";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.cod != 200) {
        document.getElementById("weatherResult").innerHTML = "City not found! Try again";
        return;
      }

      const date = new Date().toLocaleString();
      const temp = data.main.temp;
      const weather = data.weather[0].description.toLowerCase();
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      let iconClass = "fa-cloud";

      if (weather.includes("clear")) iconClass = "fa-sun";
      else if (weather.includes("rain")) iconClass = "fa-cloud-rain";
      else if (weather.includes("cloud")) iconClass = "fa-cloud";
      else if (weather.includes("snow")) iconClass = "fa-snowflake";

      if (weather.includes("clear")) {
        document.body.style.background =
          "linear-gradient(to right, #fceabb, #f8b500)";
      } else if (weather.includes("rain")) {
        document.body.style.background =
          "linear-gradient(to right, #4e54c8, #8f94fb)";
      }

      document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}</h2>
        <p><i class="fas fa-temperature-high"></i> ${temp}°C</p>
        <p><i class="fas ${iconClass}"></i> ${weather}</p>
        <p><i class="fas fa-droplet"></i> ${humidity}%</p>
        <p><i class="fa-solid fa-wind"></i>${wind}m/s</p>
        <p><i class="fa-regular fa-calendar"></i>${date}</p>
      `;
    })

    .catch((err) => {
      console.error(err);
      document.getElementById("weatherResult").innerHTML = "City not Found!";
    });
}

document.getElementById("cityinput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});
