import { motion } from 'motion/react';
import { Wind, Activity } from 'lucide-react';

interface AirQualityProps {
  airQuality: {
    aqi: number;
    level: string;
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
  };
}

export function AirQuality({ airQuality }: AirQualityProps) {
  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return { bg: 'from-green-500 to-emerald-500', text: 'text-green-400' };
    if (aqi <= 100) return { bg: 'from-yellow-500 to-amber-500', text: 'text-yellow-400' };
    if (aqi <= 150) return { bg: 'from-orange-500 to-red-500', text: 'text-orange-400' };
    if (aqi <= 200) return { bg: 'from-red-500 to-pink-500', text: 'text-red-400' };
    return { bg: 'from-purple-500 to-pink-500', text: 'text-purple-400' };
  };

  const colors = getAQIColor(airQuality.aqi);

  const pollutants = [
    { label: 'PM2.5', value: airQuality.pm25, unit: 'μg/m³', max: 100 },
    { label: 'PM10', value: airQuality.pm10, unit: 'μg/m³', max: 150 },
    { label: 'O₃', value: airQuality.o3, unit: 'ppb', max: 100 },
    { label: 'NO₂', value: airQuality.no2, unit: 'ppb', max: 100 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-2 mb-6">
        <Wind className="w-5 h-5 text-white" />
        <h3 className="text-white">Air Quality</h3>
      </div>

      <div className="relative mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="12"
                fill="none"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke="url(#aqiGradient)"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 352" }}
                animate={{ strokeDasharray: `${(airQuality.aqi / 200) * 352} 352` }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />
              <defs>
                <linearGradient id="aqiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" className={`bg-gradient-to-r ${colors.bg}`} stopColor="#10b981" />
                  <stop offset="100%" className={`bg-gradient-to-r ${colors.bg}`} stopColor="#34d399" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 }}
                className={`text-3xl ${colors.text}`}
              >
                {airQuality.aqi}
              </motion.span>
              <span className="text-white/60 text-sm">AQI</span>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className={`mt-4 px-4 py-2 rounded-full bg-gradient-to-r ${colors.bg}`}
          >
            <span className="text-white">{airQuality.level}</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="space-y-3">
        {pollutants.map((pollutant, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-white/60" />
              <span className="text-white/80">{pollutant.label}</span>
            </div>
            <div className="flex items-center gap-3 flex-1 ml-4">
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(pollutant.value / pollutant.max) * 100}%` }}
                  transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                  className={`h-full bg-gradient-to-r ${colors.bg} rounded-full`}
                />
              </div>
              <span className="text-white min-w-[60px] text-right">
                {pollutant.value} {pollutant.unit}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
