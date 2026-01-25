const WeatherForm_Element = document.querySelector(".WeatherForm")
const cityInput = document.querySelector(".CityInput")
const card = document.querySelector(".card")
const apiKey = "00f0db437275a10237beb15cf4cde301"
const Copy = card.innerHTML


WeatherForm_Element.addEventListener("submit",async event => {
    event.preventDefault()

    const city = cityInput.value
    if (city) {
        try {
            const data = await displayWeatherData(city)
            displayWeaterInfo(data)
            console.log(data)
        }catch (error) {
            console.log(error)
            displayError(error)
        }
    }else {
        displayError("Enter Name City")
    }

})

async function displayWeatherData(city) {
    const apiKey = "00f0db437275a10237beb15cf4cde301"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    const response = await fetch(url)
    const data = await response.json()

    return data
}

function displayWeaterInfo(data) {
    const cityDisplay = document.querySelector(".cityDisplay")
    const tempDisplay = document.querySelector(".tempDisplay")
    const humidityDisplay = document.querySelector(".humidityDisplay")
    const descDisplay = document.querySelector(".descDisplay")
    const weatherEmoji = document.querySelector(".weatherEmoji")

    card.innerHTML = Copy

    cityDisplay.innerHTML = data.name
    tempDisplay.innerHTML = `${data.main.temp} C`
    humidityDisplay.innerHTML = `Humidity : ${data.main.humidity}%`
    descDisplay.innerHTML = data.weather[0].description
    weatherEmoji.innerHTML = getWeaterEmoji(data.weather[0].id)
    
    card.style.display = "block"

}

function getWeaterEmoji(id) {
    switch(true) {
        case id >= 200 && id < 300:
        return "⛈️"; // Thunderstorm
        case id >= 300 && id < 500:
        return "🌦️"; // Drizzle
        case id >= 500 && id < 600:
        return "🌧️"; // Rain
        case id >= 600 && id < 700:
        return "❄️"; // Snow
        case id >= 700 && id < 800:
        return "🌫️"; // Fog / Mist
        case id === 800:
        return "☀️"; // Clear
        case id > 800 && id < 900:
        return "☁️"; // Clouds
        default:
        return "❓"; // Unknown
    }
}

function displayError(message) {
    const errorDisplay = document.createElement("p")

    errorDisplay.innerHTML = message
    errorDisplay.classList.add("errorDisplay")

    card.innerHTML = ""
    card.style.display = "flex" 
    card.append(errorDisplay)
}

console.log(Copy)