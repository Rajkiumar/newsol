'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

export default function FAQItem({ question, answer, index }: FAQItemProps) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.details
      className="bg-white rounded-xl border border-gray-200 cursor-pointer overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      open={open}
      onToggle={() => setOpen(!open)}
    >
      <summary className="p-6 flex items-center justify-between font-semibold text-dark-ink list-none hover:bg-primary-bg transition cursor-pointer">
        {question}
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-primary flex-shrink-0">
          <ChevronDown size={20} />
        </motion.div>
      </summary>
      
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="px-6 pb-6 text-gray-700 border-t border-gray-100">{answer}</p>
      </motion.div>
    </motion.details>
  );
}
