import React, { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {

  try {

    setLoading(true);
    setError("");

    const response = await fetch(`https://sky-predict-zt77.onrender.com/weather?city=${city}`);
    const data = await response.json();

    if (data.error) {
      setError("City not found");
      setWeather({});
    } else {
      setWeather(data);
    }

    setLoading(false);

  } catch (err) {
    setError("Something went wrong");
    setLoading(false);
  }

};

const getLocationWeather = () => {

  navigator.geolocation.getCurrentPosition(async (position) => {

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await response.json();

    setWeather({
      city: "Your Location",
      temperature: data.current_weather.temperature,
      windspeed: data.current_weather.windspeed
    });

  });

};

const getWeatherIcon = () => {

  if (weather.temperature > 30) {
    return "☀️ Hot";
  }

  if (weather.temperature > 20) {
    return "🌤 Pleasant";
  }

  return "❄️ Cold";
};

  return (
    <div className="container">

      <div className="weather-card">

        <h1>Sky Predict 🌤</h1>

        <input
          type="text"
          placeholder="Enter City"
          onChange={(e) => setCity(e.target.value)}
        />

        <br />

        <div className="button-group">
  <button onClick={getWeather}>Check Weather</button>
  <button onClick={getLocationWeather}>Use My Location 📍</button>
</div>
        {loading && <p>Loading weather...</p>}
        {error && <p style={{color:"red"}}>{error}</p>}

        <h2>City: {weather.city}</h2>
        <h3>Temperature: {weather.temperature} °C</h3>
        <h3>{getWeatherIcon()}</h3>
        <h3>Wind Speed: {weather.windspeed} km/h</h3>

      </div>

    </div>
  );
}

export default App;