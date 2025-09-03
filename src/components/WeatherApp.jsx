import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from './SearchBar';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import WeeklyForecast from './WeeklyForecast';
import WeatherDetails from './WeatherDetails';
import ThemeToggle from './ThemeToggle';
import LoadingSpinner from './LoadingSpinner';
import { getWeatherData, getLocationCoordinates, getCurrentLocationWeather } from '../services/weatherService';
import { getWeatherBackground } from '../utils/weatherUtils';

const WeatherApp = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [temperatureUnit, setTemperatureUnit] = useState('celsius');
  const [currentLocation, setCurrentLocation] = useState('New York');

  useEffect(() => {
    // Check for system theme preference
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
    
    // Load initial weather data for New York
    handleLocationSearch('New York');
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLocationSearch = async (location) => {
    if (!location.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const coordinates = await getLocationCoordinates(location);
      const data = await getWeatherData(coordinates.latitude, coordinates.longitude);
      setWeatherData({ ...data, locationName: location });
      setCurrentLocation(location);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getCurrentLocationWeather();
      setWeatherData(data);
      setCurrentLocation(data.locationName);
    } catch (err) {
      setError('Failed to get current location weather. Please search manually.');
      console.error('Geolocation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const toggleTemperatureUnit = () => {
    setTemperatureUnit(temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const backgroundClass = weatherData 
    ? getWeatherBackground(weatherData.current.weather_code, weatherData.current.is_day)
    : 'bg-default-gradient';

  return (
    <div className={`min-h-screen transition-all duration-1000 ${backgroundClass}`}>
      <div className="min-h-screen bg-gray-900 px-24 py-12">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Header */}
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Weather Now
              </h1>
              <p className="text-white/80 text-sm md:text-base">
                Real-time weather for outdoor enthusiasts
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTemperatureUnit}
                className="glass text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/20 cursor-pointer transition-all duration-200"
              >
                °{temperatureUnit === 'celsius' ? 'C' : 'F'}
              </button>
              {/* <ThemeToggle darkMode={darkMode} onToggle={toggleTheme} /> */}
            </div>
          </motion.header>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <SearchBar 
              onSearch={handleLocationSearch}
              onCurrentLocation={handleCurrentLocation}
              loading={loading}
            />
          </motion.div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass border-red-400/50 bg-red-500/20 text-white p-4 rounded-xl mb-6"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading State */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center py-12"
              >
                <LoadingSpinner />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Weather Content */}
          <AnimatePresence>
            {weatherData && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                {/* Current Weather */}
                <CurrentWeather 
                  data={weatherData.current}
                  location={currentLocation}
                  temperatureUnit={temperatureUnit}
                />

                {/* Weather Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    {/* Hourly Forecast */}
                    <HourlyForecast 
                      data={weatherData.hourly}
                      temperatureUnit={temperatureUnit}
                    />
                    
                    {/* Weekly Forecast */}
                    <WeeklyForecast 
                      data={weatherData.daily}
                      temperatureUnit={temperatureUnit}
                    />
                  </div>
                  
                  <div>
                    {/* Weather Details */}
                    <WeatherDetails 
                      current={weatherData.current}
                      daily={weatherData.daily}
                      temperatureUnit={temperatureUnit}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;