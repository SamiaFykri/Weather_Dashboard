import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

interface WeatherMapProps {
  location: string;
}

export function WeatherMap({ location }: WeatherMapProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-white" />
          <h3 className="text-white">Location</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
        >
          <Navigation className="w-4 h-4 text-white" />
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/50 to-slate-900/50"
      >
        {/* Animated map placeholder with grid */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`h-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="absolute w-full h-px bg-white/20"
              style={{ top: `${(i + 1) * 12.5}%` }}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="absolute h-full w-px bg-white/20"
              style={{ left: `${(i + 1) * 12.5}%` }}
            />
          ))}
        </div>

        {/* Location marker */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            delay: 0.8,
            type: "spring",
            stiffness: 200,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-500/30 rounded-full blur-xl" />
            <div className="relative bg-blue-500 p-3 rounded-full">
              <MapPin className="w-6 h-6 text-white" />
            </div>
          </motion.div>
        </motion.div>

        {/* Animated ripple effect */}
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-blue-400 rounded-full"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-4 text-center"
      >
        <p className="text-white/80">{location}</p>
        <p className="text-white/60 text-sm mt-1">Current Location</p>
      </motion.div>
    </motion.div>
  );
}
