import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import CosmicBackground from './components/CosmicBackground';
import WaterCursor from './components/WaterCursor';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import TrainingCertifications from './components/TrainingCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Monitor loading screen timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Monitor scroll progress percent
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollPercent((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
            className="fixed inset-0 bg-dark-950 flex flex-col items-center justify-center z-[9999]"
          >
            <div className="relative flex flex-col items-center gap-4">
              {/* Spinning loading frame */}
              <div className="w-16 h-16 rounded-2xl border-2 border-primary-500/20 border-t-primary-500 animate-spin flex items-center justify-center shadow-lg shadow-primary-500/5" />
              {/* Logo inside */}
              <div className="absolute top-[18px] text-primary-400 animate-pulse">
                <Terminal size={26} />
              </div>
              {/* Name text */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-display font-bold text-lg tracking-widest text-slate-300"
              >
                R S <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">SHARAN</span>
              </motion.div>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest animate-pulse">
                Loading Environment...
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen bg-transparent text-slate-100 selection:bg-primary-500/30 selection:text-primary-300 overflow-x-hidden">
          {/* Top Scroll Progress Indicator */}
          <div
            className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary-500 via-primary-400 to-secondary-500 z-50 transition-all duration-75"
            style={{ width: `${scrollPercent}%` }}
          />

          {/* Cosmic Space Background */}
          <CosmicBackground />

          {/* Interactive water ripples and bubble cursor trails */}
          <WaterCursor />

          {/* Navigation Bar */}
          <Navbar />

          {/* Body Sections */}
          <main className="relative z-10">
            <Hero />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <About />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <Skills />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <Education />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <Projects />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <TrainingCertifications />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-white/5" />
            </div>
            <Contact />
          </main>

          {/* Footer & Back to Top */}
          <Footer />
        </div>
      )}
    </>
  );
}
