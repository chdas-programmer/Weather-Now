// Weather utility functions for data processing and formatting

export const getWeatherDescription = (code) => {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  
  return descriptions[code] || 'Unknown';
};

export const getWeatherBackground = (code, isDay) => {
  // Clear sky
  if (code === 0) {
    return isDay ? 'bg-sunny-gradient' : 'bg-clear-night';
  }
  
  // Partly cloudy
  if ([1, 2, 3].includes(code)) {
    return 'bg-cloudy-gradient';
  }
  
  // Rain
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return 'bg-rainy-gradient';
  }
  
  // Snow
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return 'bg-snowy-gradient';
  }
  
  // Thunderstorm
  if ([95, 96, 99].includes(code)) {
    return 'bg-gradient-to-br from-gray-800 to-gray-900';
  }
  
  // Default
  return 'bg-default-gradient';
};

export const convertTemperature = (celsius, unit) => {
  if (unit === 'fahrenheit') {
    return (celsius * 9/5) + 32;
  }
  return celsius;
};

export const formatTime = (timeString) => {
  if (!timeString) return '';
  
  try {
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  } catch (error) {
    return '';
  }
};

export const formatDay = (dateString) => {
  try {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    }
    
    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    
    return date.toLocaleDateString([], { weekday: 'short' });
  } catch (error) {
    return '';
  }
};

export const formatHour = (timeString) => {
  try {
    const date = new Date(timeString);
    const hour = date.getHours();
    
    if (hour === 0) return '12 AM';
    if (hour === 12) return '12 PM';
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  } catch (error) {
    return '';
  }
};

export const getWindDirection = (degrees) => {
  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW'
  ];
  
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const getPressureTrend = (currentPressure, previousPressure) => {
  const diff = currentPressure - previousPressure;
  if (diff > 1) return 'rising';
  if (diff < -1) return 'falling';
  return 'steady';
};

export const getAirQualityLevel = (aqi) => {
  if (aqi <= 50) return { level: 'Good', color: 'green', description: 'Air quality is satisfactory' };
  if (aqi <= 100) return { level: 'Moderate', color: 'yellow', description: 'Air quality is acceptable' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'orange', description: 'Sensitive individuals may experience problems' };
  if (aqi <= 200) return { level: 'Unhealthy', color: 'red', description: 'Everyone may experience problems' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: 'purple', description: 'Health warnings for emergency conditions' };
  return { level: 'Hazardous', color: 'maroon', description: 'Health alert for everyone' };
};

export const isNightTime = (currentTime, sunrise, sunset) => {
  const current = new Date(currentTime);
  const sunriseTime = new Date(sunrise);
  const sunsetTime = new Date(sunset);
  
  return current < sunriseTime || current > sunsetTime;
};