// Open-Meteo API service for weather data
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const getLocationCoordinates = async (locationName) => {
  try {
    const response = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(locationName)}&count=1&language=en&format=json`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch location data');
    }
    
    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      throw new Error('Location not found');
    }
    
    return {
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude,
      name: data.results[0].name,
      country: data.results[0].country
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    throw error;
  }
};

export const getWeatherData = async (latitude, longitude) => {
  try {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'wind_speed_10m',
        'wind_direction_10m',
        'surface_pressure',
        'visibility'
      ].join(','),
      hourly: [
        'temperature_2m',
        'weather_code',
        'precipitation',
        'wind_speed_10m'
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'sunrise',
        'sunset',
        'uv_index_max',
        'precipitation_sum',
        'wind_speed_10m_max'
      ].join(','),
      timezone: 'auto',
      forecast_days: 7
    });

    const response = await fetch(`${WEATHER_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    
    // Add current time to the data
    data.current.time = new Date().toISOString();
    
    return data;
  } catch (error) {
    console.error('Weather API error:', error);
    throw error;
  }
};

export const getCurrentLocationWeather = async () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          // Reverse geocoding to get location name
          const geoResponse = await fetch(
            `${GEOCODING_URL}?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`
          );
          
          let locationName = 'Current Location';
          if (geoResponse.ok) {
            const geoData = await geoResponse.json();
            if (geoData.results && geoData.results.length > 0) {
              locationName = `${geoData.results[0].name}, ${geoData.results[0].country}`;
            }
          }
          
          const weatherData = await getWeatherData(latitude, longitude);
          resolve({ ...weatherData, locationName });
        } catch (error) {
          reject(error);
        }
      },
      (error) => {
        reject(new Error('Failed to get current location'));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  });
};