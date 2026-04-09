import React from 'react';
import { motion } from 'framer-motion';

export default function Waveform({ active }) {
  // Simple animated bars
  const bars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center justify-center gap-2 h-24">
      {bars.map((bar) => (
        <motion.div
          key={bar}
          className="w-3 rounded-full bg-primary"
          animate={{
            height: active ? [20, 80, 20] : 20,
            opacity: active ? 1 : 0.4
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: bar * 0.1,
            ease: "easeInOut"
          }}
          style={{ height: 20 }}
        />
      ))}
    </div>
  );
}
