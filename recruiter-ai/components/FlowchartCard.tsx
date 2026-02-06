'use client';

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface FlowchartCardProps {
  number: string;
  title: string;
  subtitle: string;
  benefit: string;
  children?: ReactNode;
}

export default function FlowchartCard({ number, title, subtitle, benefit, children }: FlowchartCardProps) {
  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-accent-2 to-accent-3 rounded-2xl flex items-center justify-center text-dark-ink font-bold">
          {number}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-dark-ink">{title}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
      
      <div className="mb-6 bg-dark-ink rounded-2xl p-4">
        {children}
      </div>
      
      <p className="text-sm text-gray-700 bg-primary-bg rounded-lg p-3 border-l-4 border-primary">
        ✓ {benefit}
      </p>
    </motion.div>
  );
}
