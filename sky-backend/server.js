const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

app.use(cors());

app.get("/weather", async (req, res) => {

    const city = req.query.city;

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );

        const geoData = await geoResponse.json();

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        res.json({
            city: city,
            temperature: weatherData.current_weather.temperature,
            windspeed: weatherData.current_weather.windspeed
        });

    } catch (error) {
        res.json({ error: "Could not fetch weather" });
    }

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});