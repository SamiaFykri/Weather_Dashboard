import { useState } from 'react';
import { motion } from 'motion/react';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { WeatherDetails } from './components/WeatherDetails';
import { SearchBar } from './components/SearchBar';
import { HourlyForecast } from './components/HourlyForecast';
import { TemperatureChart } from './components/TemperatureChart';
import { AirQuality } from './components/AirQuality';
import { WeatherMap } from './components/WeatherMap';

// Mock weather data
const weatherData = {
  location: 'San Francisco, CA',
  country: 'United States',
  current: {
    temp: 18,
    condition: 'Partly Cloudy',
    icon: 'partly-cloudy',
    high: 21,
    low: 14,
    precipitation: 20,
  },
  details: {
    feelsLike: 16,
    humidity: 72,
    windSpeed: 12,
    windDirection: 'NW',
    pressure: 1013,
    visibility: 10,
    uvIndex: 3,
    sunrise: '6:45 AM',
    sunset: '5:20 PM',
    dewPoint: 13,
    cloudCover: 45,
  },
  hourly: [
    { time: 'Now', temp: 18, icon: 'partly-cloudy', precipitation: 20 },
    { time: '14:00', temp: 19, icon: 'partly-cloudy', precipitation: 15 },
    { time: '15:00', temp: 20, icon: 'sun', precipitation: 10 },
    { time: '16:00', temp: 21, icon: 'sun', precipitation: 5 },
    { time: '17:00', temp: 20, icon: 'partly-cloudy', precipitation: 10 },
    { time: '18:00', temp: 19, icon: 'partly-cloudy', precipitation: 15 },
    { time: '19:00', temp: 18, icon: 'cloudy', precipitation: 25 },
    { time: '20:00', temp: 17, icon: 'cloudy', precipitation: 30 },
  ],
  forecast: [
    { day: 'Mon', date: 'Dec 2', high: 22, low: 15, condition: 'Sunny', icon: 'sun', precipitation: 5, humidity: 65 },
    { day: 'Tue', date: 'Dec 3', high: 20, low: 14, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 15, humidity: 70 },
    { day: 'Wed', date: 'Dec 4', high: 19, low: 13, condition: 'Cloudy', icon: 'cloudy', precipitation: 40, humidity: 75 },
    { day: 'Thu', date: 'Dec 5', high: 17, low: 12, condition: 'Rainy', icon: 'rain', precipitation: 80, humidity: 85 },
    { day: 'Fri', date: 'Dec 6', high: 18, low: 13, condition: 'Partly Cloudy', icon: 'partly-cloudy', precipitation: 20, humidity: 72 },
    { day: 'Sat', date: 'Dec 7', high: 21, low: 14, condition: 'Sunny', icon: 'sun', precipitation: 10, humidity: 68 },
    { day: 'Sun', date: 'Dec 8', high: 23, low: 16, condition: 'Sunny', icon: 'sun', precipitation: 5, humidity: 60 },
  ],
  temperatureData: [
    { time: '00:00', temp: 14 },
    { time: '03:00', temp: 13 },
    { time: '06:00', temp: 12 },
    { time: '09:00', temp: 15 },
    { time: '12:00', temp: 18 },
    { time: '15:00', temp: 21 },
    { time: '18:00', temp: 19 },
    { time: '21:00', temp: 16 },
    { time: '24:00', temp: 15 },
  ],
  airQuality: {
    aqi: 42,
    level: 'Good',
    pm25: 12,
    pm10: 20,
    o3: 35,
    no2: 18,
  },
};

export default function App() {
  const [location, setLocation] = useState(weatherData.location);

  const handleSearch = (searchLocation: string) => {
    setLocation(searchLocation);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-white mb-4">Weather Dashboard</h1>
          <SearchBar onSearch={handleSearch} />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="xl:col-span-8 space-y-6"
          >
            <CurrentWeather 
              location={location}
              country={weatherData.country}
              current={weatherData.current}
            />
            
            <HourlyForecast hourly={weatherData.hourly} />
            
            <TemperatureChart data={weatherData.temperatureData} />
            
            <Forecast forecast={weatherData.forecast} />
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="xl:col-span-4 space-y-6"
          >
            <WeatherDetails details={weatherData.details} />
            
            <AirQuality airQuality={weatherData.airQuality} />
            
            <WeatherMap location={location} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
