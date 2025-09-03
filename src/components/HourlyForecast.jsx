import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { convertTemperature, formatHour } from '../utils/weatherUtils';

const HourlyForecast = ({ data, temperatureUnit }) => {
  const next24Hours = data.time.slice(0, 24).map((time, index) => ({
    time,
    temperature: data.temperature_2m[index],
    weatherCode: data.weather_code[index],
    precipitation: data.precipitation[index],
    windSpeed: data.wind_speed_10m[index],
  }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-6 h-6 text-white" />
        <h2 className="text-xl font-semibold text-white">24-Hour Forecast</h2>
      </div>

      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 pb-2" style={{ minWidth: 'max-content' }}>
          {next24Hours.map((hour, index) => (
            <motion.div
              key={hour.time}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex-shrink-0 weather-card glass rounded-2xl p-4 w-24 text-center border border-white/10"
            >
              <div className="text-white/80 text-sm mb-3 font-medium">
                {index === 0 ? 'Now' : formatHour(hour.time)}
              </div>
              
              <div className="mb-3 flex justify-center">
                <WeatherIcon 
                  code={hour.weatherCode}
                  isDay={index < 6 || index > 18} // Simple day/night logic
                  size="small"
                />
              </div>
              
              <div className="text-white text-lg font-semibold mb-2">
                {Math.round(convertTemperature(hour.temperature, temperatureUnit))}°
              </div>
              
              {hour.precipitation > 0 && (
                <div className="text-blue-200 text-xs">
                  {hour.precipitation.toFixed(1)}mm
                </div>
              )}
              
              <div className="text-white/60 text-xs mt-2">
                {Math.round(hour.windSpeed)} km/h
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default HourlyForecast;