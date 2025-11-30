import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudDrizzle, Droplets } from 'lucide-react';

interface HourlyData {
  time: string;
  temp: number;
  icon: string;
  precipitation: number;
}

interface HourlyForecastProps {
  hourly: HourlyData[];
}

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  const getWeatherIcon = (icon: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'sun': <Sun className="w-7 h-7 text-yellow-400" />,
      'partly-cloudy': <Cloud className="w-7 h-7 text-blue-200" />,
      'cloudy': <Cloud className="w-7 h-7 text-gray-300" />,
      'rain': <CloudRain className="w-7 h-7 text-blue-300" />,
      'snow': <CloudSnow className="w-7 h-7 text-white" />,
      'drizzle': <CloudDrizzle className="w-7 h-7 text-blue-200" />,
    };
    return iconMap[icon] || iconMap['sun'];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
    >
      <h3 className="text-white mb-6">Hourly Forecast</h3>
      
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 pb-2">
          {hourly.map((hour, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              }}
              className="flex flex-col items-center gap-3 min-w-[80px] p-4 rounded-2xl transition-all cursor-pointer"
            >
              <p className="text-white/90 whitespace-nowrap">{hour.time}</p>
              
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {getWeatherIcon(hour.icon)}
              </motion.div>
              
              <p className="text-white text-xl">{hour.temp}°</p>
              
              <div className="flex items-center gap-1 text-blue-300">
                <Droplets className="w-4 h-4" />
                <span className="text-sm">{hour.precipitation}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
