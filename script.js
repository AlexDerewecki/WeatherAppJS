const cityInput = document.querySelector(`.cityInput`)
const weatherForm = document.querySelector(`.weatherForm`)
const weatherInfo = document.querySelector(`.weatherInfo`);
const API_key = `8801e239f582bc2db4ca0b32497330b8`;

weatherForm.addEventListener(`submit`, async event => {
    event.preventDefault();
    const city = cityInput.value.trim();
   
    if (city){
        try {
            const weatherData = await fetchweatherInfo(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            displayError(error);
        }
    }else{
        console.error(`Please enter a city name`);
        displayError("Please enter a city name");
    }
})

async function fetchweatherInfo(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}`
    const response = await fetch(url);
    console.log(response);
    if (!response.ok){
        throw new Error(`City not found`);
    }
    return await response.json();
}

function displayWeatherInfo(data){
    const { name: cityName, 
        main: {temp, humidity}, 
        weather: [{id: weatherId, description: weatherDescription}],
        wind: {speed: weatherWindSpeed}
    } = data;

    weatherInfo.textContent = ``;
    weatherInfo.style.display = `flex`;

    const cityNameElement = document.createElement("h2");
    cityNameElement.textContent = `${cityName}`;
    weatherInfo.appendChild(cityNameElement);
    cityNameElement.classList.add("cityName");

    const temperatureElement = document.createElement("p");
    temperatureElement.textContent = `Temperature: ${(temp - 273.15).toFixed(1)}°C`;
    weatherInfo.appendChild(temperatureElement);
    temperatureElement.classList.add("temperature");

    const weatherIconElement = document.createElement("p");
    weatherIconElement.textContent = getweatherIcon(weatherId);
    weatherInfo.appendChild(weatherIconElement);
    weatherIconElement.classList.add("weatherIcon");

    const humidityElement = document.createElement("p");
    humidityElement.textContent = `Humidity: ${humidity}%`;
    weatherInfo.appendChild(humidityElement);
    humidityElement.classList.add("humidity");

    const windSpeedElement = document.createElement("p");
    windSpeedElement.textContent = `Wind Speed: ${weatherWindSpeed} m/s`;
    weatherInfo.appendChild(windSpeedElement);
    windSpeedElement.classList.add("windSpeed");

    const descriptionElement = document.createElement("p");
    descriptionElement.textContent = `${weatherDescription}`;
    weatherInfo.appendChild(descriptionElement);
    descriptionElement.classList.add("description");
}




function getweatherIcon(weatherId){
    if (weatherId >= 200 && weatherId < 300){
        return `⛈️`;
    } else if (weatherId >= 300 && weatherId < 400){
        return `🌦️`;
    } else if (weatherId >= 500 && weatherId < 600){
        return `🌧️`;
    } else if (weatherId >= 600 && weatherId < 700){
        return `❄️`;
    } else if (weatherId >= 700 && weatherId < 800){
        return `🌫️`;
    } else if (weatherId === 800){
        return `☀️`;
    } else if (weatherId > 800 && weatherId < 900){
        return `☁️`;
    } else {
        return `🌈`;
    }
}

function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");
    
    weatherInfo.textContent = ``;
    weatherInfo.style.display = `flex`;
    weatherInfo.appendChild(errorDisplay);
}