import React, { useState, useEffect } from "react";
import axios from "axios";

function Weather() {
  
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

 const API_KEY = import.meta.env.VITE_API_KEY;

  
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const url =
            "https://api.openweathermap.org/data/2.5/weather?lat=" +
            lat +
            "&lon=" +
            lon +
            "&appid=" +
            API_KEY +
            "&units=metric";

          const response = await axios.get(url);
          setWeatherData(response.data);
        } catch (error) {
          console.log("Location weather error");
        }
      },
      function () {
        console.log("Location permission denied");
      }
    );
  }, []);

 
  async function handleSearch() {
    if (city === "") {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      
      const weatherUrl =
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        city +
        "&appid=" +
        API_KEY +
        "&units=metric";

      const weatherResponse = await axios.get(weatherUrl);
      setWeatherData(weatherResponse.data);

      const forecastUrl =
        "https://api.openweathermap.org/data/2.5/forecast?q=" +
        city +
        "&appid=" +
        API_KEY +
        "&units=metric";

      const forecastResponse = await axios.get(forecastUrl);

      
      let dailyForecast = [];

      for (let i = 0; i < forecastResponse.data.list.length; i += 8) {
        dailyForecast.push(forecastResponse.data.list[i]);
      }

      setForecast(dailyForecast);

      setCity("");
    } catch (err) {
      setWeatherData(null);
      setForecast([]);

      if (err.response && err.response.status === 404) {
        setError("City not found");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }
return (
  <main className="min-h-screen bg-black text-white p-6">

    {/* TOP BAR */}
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold">Weather Dashboard</h1>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search city..."
          className="bg-gray-800 px-4 py-2 rounded-lg outline-none"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-500 px-4 rounded-lg"
        >
          Search
        </button>
      </div>
    </div>

    {/* ERROR */}
    {error && (
      <div className="bg-red-500/20 p-3 rounded mb-4">
        {error}
      </div>
    )}

    {/* MAIN GRID */}
    {weatherData && (
      <div className="grid md:grid-cols-3 gap-6">

        {/* LEFT SIDE (MAIN WEATHER) */}
        <div className="md:col-span-1 bg-gray-900 p-6 rounded-2xl">

          <h2 className="text-xl">{weatherData.name}</h2>

          <p className="text-6xl font-bold mt-2">
            {weatherData.main.temp}°
          </p>

          <p className="text-gray-400 capitalize mt-2">
            {weatherData.weather[0].description}
          </p>

          <img
            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt="icon"
            className="mt-4"
          />
        </div>

        {/* RIGHT SIDE (DETAIL CARDS) */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">

          <div className="bg-gray-900 p-4 rounded-xl">
            <p className="text-gray-400">Feels Like</p>
            <p className="text-xl font-bold">
              {weatherData.main.feels_like}°C
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-xl">
            <p className="text-gray-400">Humidity</p>
            <p className="text-xl font-bold">
              {weatherData.main.humidity}%
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-xl">
            <p className="text-gray-400">Wind</p>
            <p className="text-xl font-bold">
              {weatherData.wind.speed} m/s
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-xl">
            <p className="text-gray-400">Pressure</p>
            <p className="text-xl font-bold">
              {weatherData.main.pressure} hPa
            </p>
          </div>

        </div>
      </div>
    )}

    {/* FORECAST */}
    {forecast.length > 0 && (
      <div className="mt-8">

        <h3 className="text-xl mb-4">5-Day Forecast</h3>

        <div className="flex gap-4 overflow-x-auto">

          {forecast.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 p-4 rounded-xl min-w-25 text-center"
            >
              <p>
                {new Date(item.dt_txt).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </p>

              <img
                src={`http://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt="icon"
                className="mx-auto"
              />

              <p className="font-bold">
                {Math.round(item.main.temp)}°
              </p>
            </div>
          ))}

        </div>

      </div>
    )}

  </main>
);
}

export default Weather;