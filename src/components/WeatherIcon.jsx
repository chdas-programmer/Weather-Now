import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudDrizzle,
  Moon,
  CloudyIcon as CloudMoon,
  Zap
} from 'lucide-react';

const WeatherIcon = ({ code, isDay, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-24 h-24'
  };

  const getIconAndAnimation = (weatherCode, isDayTime) => {
    const iconProps = {
      className: `${sizeClasses[size]} drop-shadow-lg`,
    };

    // Clear sky
    if (weatherCode === 0) {
      return {
        icon: isDayTime ? 
          <Sun {...iconProps} className={`${iconProps.className} text-yellow-300`} /> :
          <Moon {...iconProps} className={`${iconProps.className} text-gray-300`} />,
        animation: {
          rotate: isDayTime ? [0, 360] : [0, 10, -10, 0],
          transition: {
            duration: isDayTime ? 20 : 4,
            repeat: Infinity,
            ease: "linear"
          }
        }
      };
    }

    // Partly cloudy
    if ([1, 2, 3].includes(weatherCode)) {
      return {
        icon: <Cloud {...iconProps} className={`${iconProps.className} text-gray-300`} />,
        animation: {
          x: [0, 5, 0],
          transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }
      };
    }

    // Rain
    if ([61, 63, 65, 80, 81, 82].includes(weatherCode)) {
      return {
        icon: <CloudRain {...iconProps} className={`${iconProps.className} text-blue-400`} />,
        animation: {
          y: [0, -2, 0],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }
      };
    }

    // Drizzle
    if ([51, 53, 55, 56, 57].includes(weatherCode)) {
      return {
        icon: <CloudDrizzle {...iconProps} className={`${iconProps.className} text-blue-300`} />,
        animation: {
          y: [0, -1, 0],
          transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }
      };
    }

    // Snow
    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
      return {
        icon: <CloudSnow {...iconProps} className={`${iconProps.className} text-white`} />,
        animation: {
          y: [0, 3, 0],
          rotate: [0, 5, -5, 0],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }
      };
    }

    // Thunderstorm
    if ([95, 96, 99].includes(weatherCode)) {
      return {
        icon: <CloudLightning {...iconProps} className={`${iconProps.className} text-yellow-400`} />,
        animation: {
          scale: [1, 1.1, 1],
          transition: {
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut"
          }
        }
      };
    }

    // Default cloudy
    return {
      icon: <Cloud {...iconProps} className={`${iconProps.className} text-gray-400`} />,
      animation: {
        x: [0, 3, 0],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    };
  };

  const { icon, animation } = getIconAndAnimation(code, isDay);

  return (
    <motion.div
      animate={animation}
      className="flex items-center justify-center"
    >
      {icon}
    </motion.div>
  );
};

export default WeatherIcon;