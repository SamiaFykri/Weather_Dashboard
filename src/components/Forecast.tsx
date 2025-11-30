import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudDrizzle, Droplets, Wind } from 'lucide-react';

interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
}

interface ForecastProps {
  forecast: ForecastDay[];
}

export function Forecast({ forecast }: ForecastProps) {
  const getWeatherIcon = (icon: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'sun': <Sun className="w-10 h-10 text-yellow-400" />,
      'partly-cloudy': <Cloud className="w-10 h-10 text-blue-200" />,
      'cloudy': <Cloud className="w-10 h-10 text-gray-300" />,
      'rain': <CloudRain className="w-10 h-10 text-blue-300" />,
      'snow': <CloudSnow className="w-10 h-10 text-white" />,
      'drizzle': <CloudDrizzle className="w-10 h-10 text-blue-200" />,
    };
    return iconMap[icon] || iconMap['sun'];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
    >
      <h3 className="text-white mb-6">7-Day Forecast</h3>
      
      <div className="space-y-3">
        {forecast.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.02,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }}
            className="flex items-center justify-between p-4 rounded-2xl transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="min-w-[80px]">
                <p className="text-white">{day.day}</p>
                <p className="text-white/60">{day.date}</p>
              </div>
              
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {getWeatherIcon(day.icon)}
              </motion.div>
              
              <p className="text-white/80 flex-1 hidden md:block">{day.condition}</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-blue-300">
                <Droplets className="w-4 h-4" />
                <span>{day.precipitation}%</span>
              </div>

              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-white"
                >
                  {day.high}°
                </motion.div>
                <div className="w-20 h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((day.high - day.low) / day.high) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-blue-400 to-orange-400 rounded-full"
                  />
                </div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-white/60"
                >
                  {day.low}°
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
