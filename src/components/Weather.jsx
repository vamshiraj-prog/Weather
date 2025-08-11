import React, { useEffect, useState } from 'react';
import './Weather.css';
// Add your own weather icons here
console.log("API Key from .env:", import.meta.env.VITE_APP_ID);


const Weather = () => {
  const [city, setCity] = useState('London');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

const allIcons = {
  "01d": "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  "01n": "https://cdn-icons-png.flaticon.com/512/1146/1146869.png",
  "02d": "https://cdn-icons-png.flaticon.com/512/1163/1163624.png",
  "02n": "https://cdn-icons-png.flaticon.com/512/1163/1163628.png",
  "03d": "https://cdn-icons-png.flaticon.com/512/414/414825.png",
  "03n": "https://cdn-icons-png.flaticon.com/512/414/414825.png",
  "04d": "https://cdn-icons-png.flaticon.com/512/414/414825.png",
  "04n": "https://cdn-icons-png.flaticon.com/512/414/414825.png",
};


  const search = async (cityName) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setError('City not found');
        setWeatherData(null);
        return;
      }

      const iconCode = data.weather[0].icon;
      const icon = allIcons[iconCode] || clear_icon;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        clouds: data.clouds.all,
        icon: icon,
      });

      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data');
      setWeatherData(null);
    }
  };



    useEffect(() => {
  if (city.trim() !== '') {
    search(city);
  }
}, [city]);


  const handleSearchClick = () => {
    if (city.trim() !== '') {
      search(city);
    }
  };


  return (
    <div className='weather'>
      <div className='search-bar'>
        <input
          type='text'
          placeholder='Search city...'
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <img
          src="https://cdn.pixabay.com/photo/2021/07/02/04/48/search-6380865_640.png"
          alt="search"
          width="40"
          height="40"
          onClick={handleSearchClick}
          style={{ cursor: 'pointer' }}
        />
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weatherData && (
        <>
          <div className='weather-info'>
            <div className='weather-icons'>
              <img src={weatherData.icon} alt="weather" />
            </div>
            <h2>{weatherData.location}</h2>
            <h1>{weatherData.temperature}°C</h1>
          </div>

          <div className='humidity info-item'>
            <img
              src="https://cdn-icons-png.flaticon.com/128/4148/4148460.png"
              alt="Humidity"
            />
            <span>Humidity: {weatherData.humidity}%</span>
          </div>

          <div className="info-item">
            <img src="https://cdn-icons-png.flaticon.com/128/616/616490.png" alt="wind" />
            <span>Wind: {weatherData.windSpeed} km/h</span>
          </div>

          <div className="info-item">
            <img src="https://cdn-icons-png.flaticon.com/128/414/414825.png" alt="cloud" />
            <span>Clouds: {weatherData.clouds}%</span>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
