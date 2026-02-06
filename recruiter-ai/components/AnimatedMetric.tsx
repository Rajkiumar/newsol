'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedMetricProps {
  value: number;
  label: string;
  description: string;
  barColor: string;
}

export default function AnimatedMetric({ value, label, description, barColor }: AnimatedMetricProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 shadow-md flex flex-col h-full"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onViewportEnter={() => setIsVisible(true)}
    >
      <motion.div
        className={`h-24 rounded-xl mb-4 ${barColor}`}
        initial={{ scaleY: 0 }}
        animate={isVisible ? { scaleY: value / 100 } : { scaleY: 0 }}
        transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
        style={{ transformOrigin: 'bottom' }}
      />
      
      <h4 className="text-2xl font-bold text-primary mb-1">{(value / 10).toFixed(1)}x</h4>
      <p className="text-xs text-gray-600">{description}</p>
    </motion.div>
  );
}
