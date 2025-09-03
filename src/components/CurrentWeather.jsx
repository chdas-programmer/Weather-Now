import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Thermometer, Eye, Wind } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { getWeatherDescription, convertTemperature, formatTime } from '../utils/weatherUtils';

const CurrentWeather = ({ data, location, temperatureUnit }) => {
  const temperature = convertTemperature(data.temperature_2m, temperatureUnit);
  const feelsLike = convertTemperature(data.apparent_temperature, temperatureUnit);
  const description = getWeatherDescription(data.weather_code);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-4xl p-8 md:p-10"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-8 gap-8 rounded-2xl  bg-gray-900">
        {/* Location and Time */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-white/80 mb-2">
            <MapPin className="w-5 h-5" />
            <span className="text-lg font-medium">{location}</span>
          </div>
          <div className="text-white/60 text-sm mb-6">
            {formatTime(data.time)}
          </div>
          
          <div className="flex items-center gap-6">
            <div>
              <div className="text-6xl md:text-7xl font-light text-white mb-2">
                {Math.round(temperature)}°
              </div>
              <div className="text-white/80 text-xl font-medium mb-1">
                {description}
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Thermometer className="w-4 h-4" />
                <span>Feels like {Math.round(feelsLike)}°</span>
              </div>
            </div>
          </div>
        </div>

        {/* Weather Icon */}
        <div className="flex-shrink-0">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <WeatherIcon 
              code={data.weather_code}
              isDay={data.is_day}
              size="large"
            />
          </motion.div>
        </div>

        {/* Quick Stats */}
        <div className="flex lg:flex-col gap-6 lg:gap-4 text-white/80">
          <div className="text-center">
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-4 h-4" />
              <span className="text-sm font-medium">Wind</span>
            </div>
            <div className="text-2xl font-semibold">
              {Math.round(data.wind_speed_10m)}
            </div>
            <div className="text-xs text-white/60">km/h</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">Visibility</span>
            </div>
            <div className="text-2xl font-semibold">
              {Math.round(data.visibility / 1000)}
            </div>
            <div className="text-xs text-white/60">km</div>
          </div>
          
          <div className="text-center">
            <div className="text-sm font-medium mb-1">Humidity</div>
            <div className="text-2xl font-semibold">
              {Math.round(data.relative_humidity_2m)}%
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentWeather;