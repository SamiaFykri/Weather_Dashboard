import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (location: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput('');
    }
  };

  const popularLocations = ['London', 'Tokyo', 'New York', 'Paris', 'Dubai'];

  return (
    <div>
      <form onSubmit={handleSubmit} className="relative">
        <motion.div
          animate={{ 
            boxShadow: isFocused 
              ? '0 0 0 3px rgba(59, 130, 246, 0.3)' 
              : '0 0 0 0px rgba(59, 130, 246, 0)'
          }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for a city..."
            className="w-full px-6 py-4 pl-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60 focus:outline-none transition-all"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl text-white transition-colors"
          >
            Search
          </motion.button>
        </motion.div>
      </form>

      <div className="flex flex-wrap gap-2 mt-4">
        {popularLocations.map((loc) => (
          <motion.button
            key={loc}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSearch(loc)}
            className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white/80 hover:bg-white/20 transition-all flex items-center gap-2"
          >
            <MapPin className="w-3 h-3" />
            {loc}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
