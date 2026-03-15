import { useState } from "react";
import "./App.css";

import ClearImg from "./images/sunnySky.jpg";
import SunnyImg from "./images/sunnySky.jpg";
import CloudsImg from "./images/cloudy.jpg";
import RainImg from "./images/rainy.jpg";
import DrizzleImg from "./images/DrizzleSky.jpg";
import ThunderstormImg from "./images/thounderstorm.jpg";
import SnowImg from "./images/snow.jpg";
import MistImg from "./images/mist.jpg";
import FogImg from "./images/foggy.jpg";
import HazeImg from "./images/haze.jpg";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = process.env.REACT_APP_WEATHER_KEY;

  const weatherBg = {
    Clear: ClearImg,
    Sunny: SunnyImg,
    Clouds: CloudsImg,
    Rain: RainImg,
    Drizzle: DrizzleImg,
    Thunderstorm: ThunderstormImg,
    Snow: SnowImg,
    Mist: MistImg,
    Fog: FogImg,
    Haze: HazeImg,
  };

  const weatherIcons = {
    Clear: "🌞",
    Sunny: "🌞",
    Clouds: "🌨️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️",
  };

  const condition = weather?.weather?.[0]?.main;

  const bgImage = weatherBg[condition] || ClearImg;

  const icon = weatherIcons[condition] || " ";

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError(data.message);
        setWeather(null);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  const resetWeather = () => {
    setCity("");
    setWeather(null);
    setError("");
  };

  return (
    <div className="app" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="weather-container">
        <h1 className="title">Weatherly</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
          />

          <button onClick={getWeather}>Search</button>

          <button onClick={resetWeather} className="reset-btn">
            Reset
          </button>
        </div>

        {loading && <div className="loader"></div>}

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <div className="weather-main">
              <div className="weather-info">
                <h2>{weather.name}</h2>

                <h1>{Math.round(weather.main.temp)}°C</h1>

                <p>{weather.weather[0].main}</p>
              </div>

              <div className="weather-icon">{icon}</div>
            </div>

            <div className="weather-details">
              <div>
                <p>Humidity</p>
                <h3>{weather.main.humidity}%</h3>
              </div>

              <div>
                <p>Wind</p>
                <h3>{weather.wind.speed} km/h</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
