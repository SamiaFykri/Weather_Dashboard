import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudDrizzle, Droplets, MapPin } from 'lucide-react';

interface CurrentWeatherProps {
  location: string;
  country: string;
  current: {
    temp: number;
    condition: string;
    icon: string;
    high: number;
    low: number;
    precipitation: number;
  };
}

export function CurrentWeather({ location, country, current }: CurrentWeatherProps) {
  const getWeatherIcon = (icon: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'sun': <Sun className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_30px_rgba(251,191,36,0.6)]" />,
      'partly-cloudy': <Cloud className="w-32 h-32 text-blue-200 drop-shadow-[0_0_30px_rgba(191,219,254,0.6)]" />,
      'cloudy': <Cloud className="w-32 h-32 text-gray-300 drop-shadow-[0_0_30px_rgba(209,213,219,0.6)]" />,
      'rain': <CloudRain className="w-32 h-32 text-blue-300 drop-shadow-[0_0_30px_rgba(147,197,253,0.6)]" />,
      'snow': <CloudSnow className="w-32 h-32 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]" />,
      'drizzle': <CloudDrizzle className="w-32 h-32 text-blue-200 drop-shadow-[0_0_30px_rgba(191,219,254,0.6)]" />,
    };
    return iconMap[icon] || iconMap['sun'];
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-8 border border-white/20 overflow-hidden"
    >
      {/* Animated background effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-20 -right-20 w-60 h-60 bg-blue-400/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-400/30 rounded-full blur-3xl"
      />

      <div className="relative">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-white/70" />
          <div>
            <h2 className="text-white">{location}</h2>
            <p className="text-white/60">{country}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              className="flex items-baseline"
            >
              <span className="text-8xl text-white">{current.temp}</span>
              <span className="text-5xl text-white/70 ml-2">°C</span>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/90 mt-4 text-xl"
            >
              {current.condition}
            </motion.p>
            
            <div className="flex gap-6 mt-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col"
              >
                <span className="text-white/60">High</span>
                <span className="text-white text-2xl">{current.high}°</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col"
              >
                <span className="text-white/60">Low</span>
                <span className="text-white text-2xl">{current.low}°</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col"
              >
                <span className="text-white/60 flex items-center gap-1">
                  <Droplets className="w-4 h-4" />
                  Precip
                </span>
                <span className="text-white text-2xl">{current.precipitation}%</span>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
          >
            {getWeatherIcon(current.icon)}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
