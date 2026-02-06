'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  avatar: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  index: number;
}

export default function TestimonialCard({ avatar, quote, name, title, company, index }: TestimonialCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-8 shadow-md border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <div className="w-12 h-12 bg-gradient-to-br from-accent-1 to-accent-3 rounded-full flex items-center justify-center text-dark-ink font-bold text-sm mb-4">
        {avatar}
      </div>
      
      <p className="text-gray-700 mb-6 italic">"{quote}"</p>
      
      <div>
        <h4 className="font-semibold text-dark-ink">{name}</h4>
        <p className="text-sm text-gray-600">{title}, {company}</p>
      </div>
    </motion.div>
  );
}
