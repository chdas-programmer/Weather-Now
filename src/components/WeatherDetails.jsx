import React from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Wind, 
  Eye, 
  Gauge, 
  Sun, 
  Sunset, 
  Sunrise,
  CloudRain,
  Thermometer,
  Activity
} from 'lucide-react';
import { convertTemperature, formatTime } from '../utils/weatherUtils';

const WeatherDetails = ({ current, daily, temperatureUnit }) => {
  const details = [
    {
      label: 'Humidity',
      value: `${Math.round(current.relative_humidity_2m)}%`,
      icon: Droplets,
      color: 'text-blue-300',
      description: current.relative_humidity_2m > 70 ? 'High' : current.relative_humidity_2m > 30 ? 'Comfortable' : 'Low'
    },
    {
      label: 'Wind Speed',
      value: `${Math.round(current.wind_speed_10m)} km/h`,
      icon: Wind,
      color: 'text-gray-300',
      description: `${Math.round(current.wind_direction_10m)}° ${getWindDirection(current.wind_direction_10m)}`
    },
    {
      label: 'Visibility',
      value: `${Math.round(current.visibility / 1000)} km`,
      icon: Eye,
      color: 'text-green-300',
      description: current.visibility > 10000 ? 'Excellent' : current.visibility > 5000 ? 'Good' : 'Poor'
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.surface_pressure)} hPa`,
      icon: Gauge,
      color: 'text-purple-300',
      description: current.surface_pressure > 1013 ? 'High' : current.surface_pressure > 1000 ? 'Normal' : 'Low'
    },
    {
      label: 'UV Index',
      value: daily.uv_index_max[0] ? Math.round(daily.uv_index_max[0]) : 'N/A',
      icon: Sun,
      color: 'text-yellow-300',
      description: getUVDescription(daily.uv_index_max[0])
    },
    {
      label: 'Precipitation',
      value: `${current.precipitation || 0} mm`,
      icon: CloudRain,
      color: 'text-blue-300',
      description: current.precipitation > 5 ? 'Heavy' : current.precipitation > 1 ? 'Light' : 'None'
    }
  ];

  const sunData = [
    {
      label: 'Sunrise',
      value: formatTime(daily.sunrise[0]),
      icon: Sunrise,
      color: 'text-orange-300'
    },
    {
      label: 'Sunset',
      value: formatTime(daily.sunset[0]),
      icon: Sunset,
      color: 'text-orange-400'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Weather Details */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Weather Details</h3>
        
        <div className="space-y-4">
          {details.map((detail, index) => (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <detail.icon className={`w-5 h-5 ${detail.color}`} />
                <div>
                  <div className="text-white/80 text-sm font-medium">
                    {detail.label}
                  </div>
                  <div className="text-white/60 text-xs">
                    {detail.description}
                  </div>
                </div>
              </div>
              <div className="text-white text-lg font-semibold">
                {detail.value}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sun Times */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-3xl p-6"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Sun Times</h3>
        
        <div className="space-y-4">
          {sunData.map((sun, index) => (
            <motion.div
              key={sun.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + 6) * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5"
            >
              <div className="flex items-center gap-3">
                <sun.icon className={`w-5 h-5 ${sun.color}`} />
                <span className="text-white/80 font-medium">{sun.label}</span>
              </div>
              <span className="text-white text-lg font-semibold">
                {sun.value}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Air Quality Placeholder */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-3xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-6 h-6 text-green-300" />
          <h3 className="text-xl font-semibold text-white">Air Quality</h3>
        </div>
        
        <div className="text-center py-8">
          <div className="text-4xl font-light text-white mb-2">Good</div>
          <div className="text-white/60 text-sm">Air quality is satisfactory</div>
          <div className="mt-4 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-green-500/20 border-4 border-green-400/30 flex items-center justify-center">
              <span className="text-2xl font-bold text-green-300">42</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Helper functions
const getWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

const getUVDescription = (uvIndex) => {
  if (!uvIndex) return 'N/A';
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  return 'Very High';
};

export default WeatherDetails;