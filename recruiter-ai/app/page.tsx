'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from '@/components/Header';
import FlowchartCard from '@/components/FlowchartCard';
import AnimatedMetric from '@/components/AnimatedMetric';
import InfiniteLogoSlider from '@/components/InfiniteLogoSlider';
import TestimonialCard from '@/components/TestimonialCard';
import FAQItem from '@/components/FAQItem';

export default function Home() {
  const tourSteps = [
    {
      title: 'Smart Intake',
      description: 'Collect candidates across all sources into a single pipeline.',
      highlights: ['Auto source tagging', 'One-click resume parsing', 'Duplicate detection'],
    },
    {
      title: 'AI Screening',
      description: 'Rank and shortlist based on role-fit, skills, and signals.',
      highlights: ['Custom scorecards', 'Bias checks', 'Instant shortlists'],
    },
    {
      title: 'Interview Automation',
      description: 'Schedule, assess, and follow up without manual coordination.',
      highlights: ['Auto scheduling', 'Async video rounds', 'Candidate nudges'],
    },
  ];

  const faqs = [
    {
      question: 'How does AI screening work?',
      answer: 'RecruiterAI parses resumes, scores candidates against your role using machine learning, and automatically highlights the top matches based on skills, experience, and cultural fit.',
    },
    {
      question: 'Does RecruiterAI integrate with our existing ATS?',
      answer: 'Yes, we offer plug-and-play integrations with popular ATS platforms like Greenhouse, Lever, and BambooHR, plus support for custom workflows for growing teams.',
    },
    {
      question: 'What\'s the pricing structure?',
      answer: 'Pricing scales with your hiring volume. Start with a free trial and upgrade when you\'re ready to automate more roles. Volume discounts available for larger organizations.',
    },
    {
      question: 'How long does setup take?',
      answer: 'Most teams launch their first workflow in under 30 minutes with our guided templates and dedicated onboarding support team.',
    },
    {
      question: 'Is candidate data secure?',
      answer: 'We use enterprise-grade encryption (AES-256), role-based access controls, and comply with GDPR, CCPA, and SOC 2 Type II standards.',
    },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [teamSize, setTeamSize] = useState(12);
  const [avgSalary, setAvgSalary] = useState(600000);
  const [hiresPerMonth, setHiresPerMonth] = useState(2);
  const [showSticky, setShowSticky] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 25, mass: 0.25 });

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 420);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hiresPerYear = Math.max(0, hiresPerMonth) * 12;
  const daysSavedPerHire = 30;
  const costPerDay = Math.max(0, avgSalary) / 260;
  const annualSavings = Math.round(hiresPerYear * daysSavedPerHire * costPerDay);
  const daysSavedPerYear = Math.round(hiresPerYear * daysSavedPerHire);

  return (
    <main className="overflow-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary/20 z-50">
        <motion.div className="h-full bg-primary origin-left" style={{ scaleX: progress }} />
      </motion.div>

      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
        {/* Background gradients */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-accent-1/70 via-accent-2/30 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Center content */}
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.p 
              className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              AI recruiting that feels human
            </motion.p>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              Every Hire, Faster and Better
            </motion.h1>
            
            <motion.p 
              className="text-lg text-gray-600 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <motion.button
                className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: 0.98 }}
              >
                Start Hiring Smarter
              </motion.button>
              <motion.button
                className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold text-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(63, 130, 246, 0.1)' }}
                whileTap={{ scale: 0.98 }}
              >
                See How It Works
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white/50 backdrop-blur border border-white rounded-2xl p-8 shadow-xl"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <motion.p 
                  className="text-4xl font-bold text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >250+</motion.p>
                <p className="text-sm text-gray-600">Applications screened in minutes</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <motion.p 
                  className="text-4xl font-bold text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                >12 Days</motion.p>
                <p className="text-sm text-gray-600">Average time-to-hire</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <motion.p 
                  className="text-4xl font-bold text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 0.5 }}
                >500+</motion.p>
                <p className="text-sm text-gray-600">Teams hiring smarter</p>
              </motion.div>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              {['SOC 2 Type II', 'GDPR Ready', '99.9% Uptime', 'AES-256 Encryption'].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary bg-white/70 border border-white rounded-full shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Workflows - Flowchart Section */}
      <section id="flows" className="py-24 bg-primary-bg">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              AI Recruiting Software That Works Like Your Own HR Team
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Build custom hiring workflows in minutes. No coding required.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, staggerChildren: 0.2 }}
          >
            <FlowchartCard
              number="01"
              title="Screening + Scheduling"
              subtitle="Auto-rank and schedule"
              benefit="Screen 250+ applications in minutes vs. 8 hours manually."
            >
              <svg viewBox="0 0 320 300" className="w-full h-32 text-white">
                <g stroke="#A5D8FF" strokeWidth="2" fill="none">
                  <line x1="160" y1="40" x2="160" y2="70" markerEnd="url(#arrowhead)" />
                  <line x1="160" y1="120" x2="160" y2="150" />
                </g>
                <g fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1">
                  <rect x="80" y="15" width="160" height="35" rx="6" />
                  <text x="160" y="36" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="bold">New Application</text>
                  
                  <rect x="80" y="70" width="160" height="35" rx="6" />
                  <text x="160" y="91" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="bold">AI Screening</text>
                  
                  <polygon points="160,150 200,195 160,240 120,195" fill="#D0BCFF" stroke="#FFFFFF" />
                  <text x="160" y="198" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">Score &gt; 75%</text>
                  
                  <rect x="30" y="250" width="100" height="35" rx="6" fill="#A5D8FF" stroke="#FFFFFF" />
                  <text x="80" y="271" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">Auto-Schedule</text>
                </g>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                    <polygon points="0 0, 10 5, 0 10" fill="#A5D8FF" />
                  </marker>
                </defs>
              </svg>
            </FlowchartCard>

            <FlowchartCard
              number="02"
              title="Multi-Stage Interview"
              subtitle="Automate assessments"
              benefit="Reduce time-to-hire from 42 days to 12 days."
            >
              <svg viewBox="0 0 320 300" className="w-full h-32 text-white">
                <g stroke="#A5D8FF" strokeWidth="2" fill="none">
                  <line x1="160" y1="40" x2="160" y2="70" />
                  <line x1="160" y1="120" x2="160" y2="150" />
                </g>
                <g fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1">
                  <rect x="60" y="15" width="200" height="35" rx="6" />
                  <text x="160" y="36" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontWeight="bold">Candidate Accepts</text>
                  
                  <rect x="80" y="70" width="160" height="35" rx="6" />
                  <text x="160" y="91" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontWeight="bold">AI Video Interview</text>
                  
                  <rect x="80" y="150" width="160" height="35" rx="6" fill="#D0BCFF" />
                  <text x="160" y="171" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">Score Responses</text>
                  
                  <rect x="120" y="250" width="80" height="35" rx="6" fill="#A5D8FF" />
                  <text x="160" y="271" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">Round 2</text>
                </g>
              </svg>
            </FlowchartCard>

            <FlowchartCard
              number="03"
              title="Re-engagement Engine"
              subtitle="Nurture talent pools"
              benefit="Build a qualified talent pipeline automatically—never start from zero."
            >
              <svg viewBox="0 0 320 300" className="w-full h-32 text-white">
                <g stroke="#A5D8FF" strokeWidth="2" fill="none">
                  <line x1="160" y1="40" x2="160" y2="70" />
                  <line x1="160" y1="120" x2="160" y2="150" />
                  <line x1="160" y1="200" x2="120" y2="235" />
                  <line x1="160" y1="200" x2="200" y2="235" />
                </g>
                <g fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1">
                  <rect x="50" y="15" width="220" height="35" rx="6" />
                  <text x="160" y="36" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontWeight="bold">Borderline Candidate</text>
                  
                  <rect x="70" y="70" width="180" height="35" rx="6" fill="#D0BCFF" />
                  <text x="160" y="91" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">Future Talent DB</text>
                  
                  <polygon points="160,150 200,185 160,220 120,185" fill="#B197FC" stroke="#FFFFFF" />
                  <text x="160" y="188" textAnchor="middle" fontSize="11" fill="#000000" fontWeight="bold">New Role?</text>
                  
                  <rect x="50" y="245" width="140" height="35" rx="6" fill="#A5D8FF" />
                  <text x="120" y="266" textAnchor="middle" fontSize="10" fill="#000000" fontWeight="bold">Re-engage</text>
                </g>
              </svg>
            </FlowchartCard>
          </motion.div>
        </div>
      </section>

      {/* Product Tour Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              See the Workflow in Action
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              A guided product tour that shows how RecruiterAI moves candidates from intake to hire.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              {tourSteps.map((step, i) => (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left p-5 rounded-2xl border transition ${
                    activeStep === i
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg text-dark-ink">{step.title}</h3>
                    <span className="text-xs font-semibold text-primary">Step {i + 1}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{step.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {step.highlights.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>

            <motion.div
              className="bg-gradient-to-br from-primary/10 via-accent-1/20 to-accent-2/20 rounded-3xl p-8 border border-white shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-gray-500">Active Step</p>
                    <h4 className="text-lg font-semibold text-dark-ink">{tourSteps[activeStep].title}</h4>
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    Live Preview
                  </span>
                </div>
                <div className="space-y-3">
                  {tourSteps[activeStep].highlights.map((item, index) => (
                    <div key={item} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{item}</span>
                      <span className="text-primary font-semibold">{index + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(activeStep + 1) * 33}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              The RecruiterAI Advantage
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Proof that automation turns hiring into a repeatable growth engine.
            </motion.p>
          </motion.div>

          {/* Metrics Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, staggerChildren: 0.15 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <AnimatedMetric value={100} label="10x" description="Faster screening for 250+ applications per day." barColor="bg-blue-500" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <AnimatedMetric value={70} label="70%" description="Time-to-hire drops from 42 days to 12 days." barColor="bg-accent-1" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <AnimatedMetric value={95} label="25x" description="Automated interview capacity vs. manual calls." barColor="bg-accent-2" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <AnimatedMetric value={89} label="89%" description="More qualified applications through JD optimization." barColor="bg-accent-3" />
            </motion.div>
          </motion.div>

          {/* Benefit Cards */}
          <motion.div
            className="bg-primary-bg rounded-3xl p-12"
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.h3 
              className="text-3xl font-display font-bold mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >Benefits that compound every hire</motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Fast resume processing', desc: 'Parse and rank hundreds of applications instantly.' },
                { title: 'Quick time-to-hire', desc: 'Accelerate hiring cycles without sacrificing quality.' },
                { title: 'Massive capacity', desc: 'Run 200+ automated screenings every day.' },
                { title: 'Less candidate drop-off', desc: 'Smart forms keep applicants engaged end-to-end.' },
                { title: 'Better applicants', desc: 'AI-optimized job descriptions attract the right people.' },
                { title: 'Lower expenses', desc: 'Cut agency spend and redundant software.' },
              ].map((benefit, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-gray-100"
                  whileHover={{ y: -8, scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
                >
                  <motion.h4 
                    className="font-bold text-dark-ink mb-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
                  >{benefit.title}</motion.h4>
                  <motion.p 
                    className="text-sm text-gray-600"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                  >{benefit.desc}</motion.p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Estimate Your Hiring ROI
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              See how much time and cost RecruiterAI can save your team each year.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Team Size</label>
                  <input
                    type="number"
                    min={1}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Avg Salary (INR)</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={avgSalary}
                    onChange={(e) => setAvgSalary(Number(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Hires per Month</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={hiresPerMonth}
                    onChange={(e) => setHiresPerMonth(Number(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Estimated Annual Savings</span>
                  <span className="text-2xl font-bold text-primary">
                    INR {annualSavings.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Days Saved per Year</span>
                  <span className="text-xl font-semibold text-dark-ink">{daysSavedPerYear}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Faster Time-to-Hire</span>
                  <span className="text-xl font-semibold text-dark-ink">30 days per hire</span>
                </div>
                <div className="bg-primary/5 rounded-2xl p-4 text-sm text-gray-700">
                  Based on reducing time-to-hire from 42 days to 12 days and saving team hours each month.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reach Section */}
      <section id="reach" className="py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-6 mb-12">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            >
              Post Once, Reach Everywhere
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              RecruiterAI automatically syncs your job postings across all major platforms.
            </motion.p>
          </motion.div>
        </div>
        <InfiniteLogoSlider />
      </section>

      {/* Founders Section */}
      <section className="py-24 bg-primary-bg">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Built by Founders, For Founders
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Meet the team behind RecruiterAI—founders who understand the hiring challenges you face every day.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, staggerChildren: 0.2 }}
          >
            {[
              {
                name: 'Piyush Sharma',
                role: 'Founder & CEO',
                bio: 'Built 3 startups before RecruiterAI. Experienced the hiring pain firsthand.',
                initials: 'PS',
                color: 'bg-blue-500',
              },
              {
                name: 'Ahan Verma',
                role: 'Co-founder & CTO',
                bio: 'AI/ML engineer with 8+ years in recruitment tech. Former lead at TalentOS.',
                initials: 'AV',
                color: 'bg-purple-500',
              },
              {
                name: 'Priya Desai',
                role: 'Co-founder & Head of Product',
                bio: 'Product leader from Greenhouse. Lived in the ATS world for 6 years.',
                initials: 'PD',
                color: 'bg-accent-1',
              },
            ].map((founder, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, boxShadow: "0 30px 60px rgba(0,0,0,0.15)" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    className={`w-16 h-16 ${founder.color} rounded-full flex items-center justify-center text-white font-bold text-xl`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {founder.initials}
                  </motion.div>
                  <div>
                    <motion.h3 
                      className="font-bold text-lg text-dark-ink"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.2, duration: 0.4 }}
                    >
                      {founder.name}
                    </motion.h3>
                    <motion.p 
                      className="text-sm text-primary font-semibold"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.4 }}
                    >
                      {founder.role}
                    </motion.p>
                  </div>
                </div>
                <motion.p 
                  className="text-gray-600 text-sm leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.4, duration: 0.4 }}
                >
                  {founder.bio}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Pricing Built for Growth
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Start free, upgrade when you scale. Transparent pricing with no hidden fees.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: 'Free',
                note: 'Best for early teams',
                features: ['5 active roles', 'Basic screening', 'Email support'],
              },
              {
                name: 'Growth',
                price: 'INR 20,000/mo',
                note: 'Most popular',
                features: ['Unlimited roles', 'AI screening', 'Auto scheduling', 'Priority support'],
                highlight: true,
              },
              {
                name: 'Enterprise',
                price: 'INR 60,000/year',
                note: 'For large orgs',
                features: ['Custom workflows', 'Dedicated success', 'Advanced security'],
              },
            ].map((plan) => (
              <motion.div
                key={plan.name}
                className={`rounded-3xl p-8 border shadow-lg ${
                  plan.highlight
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-100 bg-white'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-dark-ink">{plan.name}</h3>
                  {plan.highlight && (
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-3xl font-bold text-dark-ink mt-4">{plan.price}</p>
                <p className="text-sm text-gray-600 mt-2">{plan.note}</p>
                <ul className="mt-6 space-y-2 text-sm text-gray-700">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="mt-6 w-full py-3 rounded-full font-semibold text-sm border border-primary text-primary hover:bg-primary hover:text-white transition">
                  Choose {plan.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Teams Hiring Smarter Every Week
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Founders and hiring managers trust RecruiterAI to move faster.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, staggerChildren: 0.15 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <TestimonialCard
                avatar="SK"
                quote="Candidates wait 3 weeks for replies while I'm juggling everything. We're losing great talent to competitors."
                name="Sarah K."
                title="Founder"
                company="TechStart"
                index={0}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <TestimonialCard
                avatar="RM"
                quote="Posted on LinkedIn. Got 200 applications. Skimmed through 20. Hired on gut feeling. They quit in 2 months."
                name="Rahul M."
                title="Hiring Manager"
                company="GrowthCo"
                index={1}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <TestimonialCard
                avatar="PS"
                quote="I'm the CEO, product lead, AND now doing HR? There's zero time to read 200 resumes properly."
                name="Priya S."
                title="CEO"
                company="InnovateLabs"
                index={2}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <TestimonialCard
                avatar="AT"
                quote="Our best candidate accepted another offer while we were still scheduling interviews. This keeps happening."
                name="Amit T."
                title="Head of HR"
                company="ScaleUp"
                index={3}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-primary-bg">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know before getting started.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem
                key={`faq-${i}`}
                question={faq.question}
                answer={faq.answer}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="cta" className="py-24 bg-gradient-to-r from-dark-ink via-primary to-blue-700">
        <motion.div
          className="max-w-4xl mx-auto px-6 text-center text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-display font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Ready to Hire Better, Faster?
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Join 500+ companies hiring smarter with AI.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.button
              className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.05, boxShadow: '0 20px 40px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              Start Free Trial
            </motion.button>
            <motion.button
              className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold text-lg"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Demo
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      <motion.a
        href="#cta"
        className={`fixed bottom-6 right-6 z-40 px-5 py-3 rounded-full bg-primary text-white font-semibold shadow-xl transition ${
          showSticky ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showSticky ? 1 : 0, y: showSticky ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -4, scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        Start Free Trial
      </motion.a>

      {/* Footer */}
      <footer className="bg-dark-ink text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm">
          <p>RecruiterAI by OneSol AI Labs. Built for the Founder Intern assessment.</p>
        </div>
      </footer>
    </main>
  );
}
