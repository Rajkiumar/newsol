'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProblemBubbleProps {
  name: string;
  role: string;
  quote: string;
  delay: number;
  position: 'tl' | 'tr' | 'bl' | 'br';
}

export default function ProblemBubble({ name, role, quote, delay, position }: ProblemBubbleProps) {
  const positionClass = {
    tl: 'top-20 left-4 md:left-8',
    tr: 'top-20 right-4 md:right-8',
    bl: 'bottom-24 left-4 md:left-8',
    br: 'bottom-24 right-4 md:right-8',
  }[position];

  return (
    <motion.div
      className={`absolute w-64 ${positionClass} hidden md:block`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
    >
      <motion.div
        className="bg-white/40 backdrop-blur-md border border-gray-200/50 rounded-2xl p-4 shadow-xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ 
          delay: delay + 0.5, 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut",
          repeatType: "loop"
        }}
      >
        <p className="text-sm font-semibold text-primary mb-2">{name}</p>
        <p className="text-xs text-gray-600 mb-3">{role}</p>
        <p className="text-sm text-gray-800 italic font-medium">"{quote}"</p>
      </motion.div>
    </motion.div>
  );
}
