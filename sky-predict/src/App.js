import React, { useState } from "react";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({});

  const getWeather = async () => {

    const response = await fetch(`http://localhost:5000/weather?city=${city}`);
    const data = await response.json();

    setWeather(data);
  };

  return (

    <div style={{textAlign:"center", marginTop:"120px"}}>

      <h1>Sky Predict 🌤</h1>

      <input
        type="text"
        placeholder="Enter City"
        onChange={(e) => setCity(e.target.value)}
      />

      <br/><br/>

      <button onClick={getWeather}>Check Weather</button>

      <h2>City: {weather.city}</h2>
<h2>Temperature: {weather.temperature} °C</h2>
<h2>Wind Speed: {weather.windspeed} km/h</h2>

    </div>

  );
}

export default App;