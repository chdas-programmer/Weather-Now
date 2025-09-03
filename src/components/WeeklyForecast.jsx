import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { convertTemperature, formatDay, getWeatherDescription } from '../utils/weatherUtils';

const WeeklyForecast = ({ data, temperatureUnit }) => {
  const weeklyData = data.time.slice(0, 7).map((time, index) => ({
    date: time,
    maxTemp: data.temperature_2m_max[index],
    minTemp: data.temperature_2m_min[index],
    weatherCode: data.weather_code[index],
    precipitation: data.precipitation_sum[index],
    windSpeed: data.wind_speed_10m_max[index],
    uvIndex: data.uv_index_max[index],
  }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-6 h-6 text-white" />
        <h2 className="text-xl font-semibold text-white">7-Day Forecast</h2>
      </div>

      <div className="space-y-3">
        {weeklyData.map((day, index) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="weather-card glass rounded-2xl p-4 border border-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="text-white font-medium min-w-20">
                  {index === 0 ? 'Today' : formatDay(day.date)}
                </div>
                
                <div className="flex items-center gap-3">
                  <WeatherIcon 
                    code={day.weatherCode}
                    isDay={true}
                    size="small"
                  />
                  <div className="text-white/80 text-sm hidden sm:block">
                    {getWeatherDescription(day.weatherCode)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-white">
                {/* Precipitation */}
                {day.precipitation > 0 && (
                  <div className="text-blue-200 text-sm">
                    {day.precipitation.toFixed(1)}mm
                  </div>
                )}
                
                {/* Wind */}
                <div className="text-white/60 text-sm hidden md:block">
                  {Math.round(day.windSpeed)} km/h
                </div>
                
                {/* Temperature Range */}
                <div className="flex items-center gap-3 min-w-28">
                  <div className="flex items-center gap-1 text-white/80">
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-lg">
                      {Math.round(convertTemperature(day.minTemp, temperatureUnit))}°
                    </span>
                  </div>
                  
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-red-400 rounded-full"
                      style={{ 
                        width: `${((day.maxTemp - day.minTemp) / 40) * 100}%`,
                        marginLeft: `${((day.minTemp + 10) / 40) * 100}%`
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center gap-1 text-white">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-lg font-semibold">
                      {Math.round(convertTemperature(day.maxTemp, temperatureUnit))}°
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* UV Index for today */}
            {index === 0 && day.uvIndex && (
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">UV Index</span>
                  <div className="flex items-center gap-2">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      day.uvIndex <= 2 ? 'bg-green-500/20 text-green-200' :
                      day.uvIndex <= 5 ? 'bg-yellow-500/20 text-yellow-200' :
                      day.uvIndex <= 7 ? 'bg-orange-500/20 text-orange-200' :
                      'bg-red-500/20 text-red-200'
                    }`}>
                      {Math.round(day.uvIndex)} {
                        day.uvIndex <= 2 ? 'Low' :
                        day.uvIndex <= 5 ? 'Moderate' :
                        day.uvIndex <= 7 ? 'High' :
                        'Very High'
                      }
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeeklyForecast;