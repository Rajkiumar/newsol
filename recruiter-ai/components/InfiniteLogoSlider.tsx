'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function InfiniteLogoSlider() {
  const logos = [
    { 
      name: 'LinkedIn',
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#3B82F6">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    { 
      name: 'Naukri',
      svg: (
        <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
          <rect width="80" height="24" rx="4" fill="#3B82F6"/>
          <text x="40" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="Arial, sans-serif">naukri.com</text>
        </svg>
      )
    },
    { 
      name: 'Indeed',
      svg: (
        <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#3B82F6"/>
          <text x="12" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="Arial, sans-serif">i</text>
          <text x="36" y="16" textAnchor="middle" fill="#3B82F6" fontSize="14" fontWeight="bold" fontFamily="Arial, sans-serif">indeed</text>
        </svg>
      )
    },
    { 
      name: 'AngelList',
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000">
          <path d="M12 2L9 9h6l-3-7zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 9a6 6 0 1 1 0-12 6 6 0 0 1 0 12z"/>
          <circle cx="12" cy="7" r="1.5" fill="#000000"/>
        </svg>
      )
    },
    { 
      name: 'Instahyre',
      svg: (
        <svg width="70" height="24" viewBox="0 0 70 24" fill="none">
          <rect width="70" height="24" rx="12" fill="#B197FC"/>
          <text x="35" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="Arial, sans-serif">INSTAHYRE</text>
        </svg>
      )
    },
    { 
      name: 'Wellfound',
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l2.5 7.5h8L16 14l2.5 8L12 17l-6.5 5L8 14 1.5 9.5h8L12 2z" fill="#000000"/>
        </svg>
      )
    },
    { 
      name: 'IIMJobs',
      svg: (
        <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
          <rect width="60" height="24" rx="4" fill="#3B82F6"/>
          <path d="M8 8h3v2l2-2h2v8h-2v-5l-2 2h-1v5H8V8z" fill="#FFFFFF"/>
          <text x="45" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="Arial, sans-serif">JOBS</text>
        </svg>
      )
    },
    { 
      name: 'Glassdoor',
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#3B82F6">
          <rect x="6" y="4" width="12" height="16" rx="1" fill="#3B82F6"/>
          <circle cx="12" cy="14" r="1.5" fill="#FFFFFF"/>
          <rect x="6" y="4" width="12" height="8" fill="#A5D8FF"/>
        </svg>
      )
    },
    { 
      name: 'Monster',
      svg: (
        <svg width="70" height="24" viewBox="0 0 70 24" fill="none">
          <rect width="70" height="24" rx="4" fill="#B197FC"/>
          <text x="35" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="Arial, sans-serif">monster</text>
        </svg>
      )
    },
    { 
      name: 'Cutshort',
      svg: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#3B82F6">
          <path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z"/>
        </svg>
      )
    },
  ];

  return (
    <div className="overflow-hidden bg-secondary">
      <motion.div
        className="flex gap-6 py-8"
        animate={{ x: '-50%' }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: 'linear',
          repeatType: "loop"
        }}
        style={{ willChange: 'transform' }}
      >
        {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
          <motion.div
            key={i}
            className="px-6 py-3 bg-white rounded-full border border-gray-200 whitespace-nowrap flex-shrink-0 flex items-center gap-3 shadow-sm"
            whileHover={{ y: -4, scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.15)' }}
            transition={{ duration: 0.2 }}
          >
            {logo.svg}
            <span className="text-sm font-semibold text-gray-700">{logo.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
