import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Sparkles, Terminal } from 'lucide-react';

const roles = [
  'Full Stack Developer',
  'Backend Developer',
  'Computer Science Student',
  'Problem Solver'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && displayText === currentFullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentFullText.substring(0, displayText.length - 1)
            : currentFullText.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 glow-blur-teal animate-glow-pulse -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 glow-blur-indigo animate-glow-pulse -z-10" />
      <div className="absolute inset-0 grid-overlay -z-20 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs sm:text-sm font-semibold tracking-wide"
          >
            <Sparkles size={14} className="animate-spin-slow text-primary-400" />
            <span>WELCOME TO MY PORTFOLIO</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary-400 via-primary-300 to-secondary-400 bg-clip-text text-transparent">
                R S SHARAN
              </span>
            </h1>

            <div className="h-10 md:h-12 flex items-center text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300">
              {/* <span>I build robust &nbsp;</span> */}
              <span className="text-primary-400 typing-cursor font-mono border-r-2 border-primary-400 pr-1">
                {displayText}
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed"
          >
            Computer Science and Engineering undergraduate with strong foundations in Python, Java, Data Structures, Algorithms, and Object-Oriented Programming. Experienced in full-stack web applications, RESTful APIs, machine learning, and database-driven systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl text-base font-semibold bg-gradient-to-r from-primary-500 to-secondary-500 text-dark-950 hover:opacity-95 shadow-lg shadow-primary-500/10 hover:scale-[1.02] transition-all"
            >
              <span>Explore My Work</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-base font-semibold border border-dark-700 hover:border-slate-500 bg-dark-900/50 hover:bg-dark-800 text-slate-300 hover:text-white transition-all"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Portrait Photo Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Main Photo Frame - Circular layout */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-1.5 bg-gradient-to-tr from-primary-500 via-primary-400 to-secondary-500 shadow-2xl shadow-primary-500/10">
            {/* Inner rounded wrapper */}
            <div className="w-full h-full rounded-full overflow-hidden bg-dark-950 border-2 border-dark-900 shadow-inner">
              <img
                src="/sharan_photo.jpg"
                alt="R S Sharan"
                className="w-full h-full object-cover filter brightness-[1.01] contrast-[1.01] saturate-[0.98]"
              />
            </div>

            {/* Glowing borders */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary-500 via-primary-400 to-secondary-500 blur-sm -z-10 opacity-30 animate-pulse" />
          </div>

          {/* Floating extra visual decorations */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-500/10 rounded-full blur-xl -z-20 animate-pulse" />
          <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-secondary-500/10 rounded-full blur-xl -z-20 animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
