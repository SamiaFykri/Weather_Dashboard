import { motion } from 'motion/react';
import { 
  Droplets, 
  Wind, 
  Gauge, 
  Eye, 
  Sun, 
  Sunrise, 
  Sunset,
  Thermometer,
  CloudRain
} from 'lucide-react';

interface WeatherDetailsProps {
  details: {
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDirection: string;
    pressure: number;
    visibility: number;
    uvIndex: number;
    sunrise: string;
    sunset: string;
    dewPoint: number;
    cloudCover: number;
  };
}

export function WeatherDetails({ details }: WeatherDetailsProps) {
  const detailItems = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: 'Feels Like',
      value: `${details.feelsLike}°C`,
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: 'Humidity',
      value: `${details.humidity}%`,
      color: 'from-blue-500 to-cyan-500',
      progress: details.humidity,
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: 'Wind Speed',
      value: `${details.windSpeed} km/h`,
      subValue: details.windDirection,
      color: 'from-teal-500 to-green-500',
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: 'Pressure',
      value: `${details.pressure} mb`,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: 'Visibility',
      value: `${details.visibility} km`,
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: <Sun className="w-5 h-5" />,
      label: 'UV Index',
      value: details.uvIndex.toString(),
      color: 'from-yellow-500 to-orange-500',
      progress: (details.uvIndex / 11) * 100,
    },
    {
      icon: <Sunrise className="w-5 h-5" />,
      label: 'Sunrise',
      value: details.sunrise,
      color: 'from-amber-500 to-yellow-500',
    },
    {
      icon: <Sunset className="w-5 h-5" />,
      label: 'Sunset',
      value: details.sunset,
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: 'Dew Point',
      value: `${details.dewPoint}°C`,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: <CloudRain className="w-5 h-5" />,
      label: 'Cloud Cover',
      value: `${details.cloudCover}%`,
      color: 'from-gray-500 to-slate-500',
      progress: details.cloudCover,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
    >
      <h3 className="text-white mb-6">Weather Details</h3>
      
      <div className="space-y-4">
        {detailItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ 
              scale: 1.02,
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
            className="p-4 rounded-xl transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`p-2 rounded-lg bg-gradient-to-br ${item.color}`}
                >
                  {item.icon}
                </motion.div>
                <span className="text-white/80">{item.label}</span>
              </div>
              <div className="text-right">
                <span className="text-white">{item.value}</span>
                {item.subValue && (
                  <p className="text-white/60 text-sm">{item.subValue}</p>
                )}
              </div>
            </div>
            
            {item.progress !== undefined && (
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mt-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.05 }}
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
