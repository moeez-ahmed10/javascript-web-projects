const apiKey = "YOUR_OPENWEATHER_API_KEY"; // Replace with your own key. Never commit a real key.

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

if (searchBtn) {
  searchBtn.addEventListener("click", async function () {
    const cityName = cityInput.value.trim();

    if (cityName === "") {
      alert("Please enter a city name");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      document.getElementById("weatherInfo").classList.remove("hidden");
      document.getElementById("city").innerText = data.name;
      document.getElementById("temp").innerText = data.main.temp + "°C";
      document.getElementById("condition").innerText =
        "Condition: " + data.weather[0].main;
      document.getElementById("wind").innerText =
        "Wind Speed: " + data.wind.speed + " m/s";
      document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";
      document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    } catch (error) {
      alert("Error fetching weather. Please try again.");
      console.error(error);
    }
  });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    try {
      const name = contactForm.querySelector("input[type='text']").value.trim();
      const email = contactForm.querySelector("input[type='email']").value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      if (name === "" || email === "" ||!email.includes("@")|| message === "") {
        throw new Error("Empty fields");
      }

      alert(`Thank you ${name}! Your message has been sent.`);
      contactForm.reset();

    } catch (error) {
      alert("Please fill all fields correctly.");
    }
  });
}
