'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-lg border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold font-display text-dark-ink">RecruiterAI</div>
        
        <nav className="hidden md:flex gap-8 text-sm text-gray-600">
          <a href="#flows" className="hover:text-primary transition">Workflows</a>
          <a href="#impact" className="hover:text-primary transition">Impact</a>
          <a href="#reach" className="hover:text-primary transition">Reach</a>
          <a href="#faq" className="hover:text-primary transition">FAQ</a>
        </nav>

        <div className="hidden md:flex gap-3">
          <button className="px-6 py-2.5 border border-primary text-primary rounded-full font-semibold hover:bg-primary-bg transition">
            See How It Works
          </button>
          <button className="px-6 py-2.5 bg-primary text-white rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition">
            Start Hiring Smarter
          </button>
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
