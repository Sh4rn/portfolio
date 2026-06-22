import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Credentials', href: '#training-certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll for styling and scrollspy active section
  useEffect(() => {
    const handleScroll = () => {
      // Background styling toggle
      setIsScrolled(window.scrollY > 20);

      // Scrollspy active section checking
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
      if (window.scrollY < 10) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass-panel py-3 shadow-lg shadow-dark-950/20' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-400 to-primary-500 flex items-center justify-center text-dark-950 font-bold group-hover:scale-105 transition-transform duration-300">
              <Terminal size={18} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              R S <span className="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">SHARAN</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 z-10 ${
                  activeSection === link.href
                    ? 'text-primary-400 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {link.name}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-primary-400/5 border border-primary-400/20 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  >
                    <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-primary-400 rounded-full" />
                  </motion.div>
                )}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-4 py-2 rounded-lg text-sm font-semibold bg-primary-400 text-dark-950 hover:bg-primary-300 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-dark-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-dark-950 border-t border-dark-700/50 shadow-2xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
        }`}
      >
        <div className="px-2 pt-3 pb-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                activeSection === link.href
                  ? 'bg-primary-400/10 text-primary-400 border-l-2 border-primary-400'
                  : 'text-slate-300 hover:bg-dark-800/50 hover:text-slate-100'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-4">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-lg text-base font-semibold bg-primary-400 text-dark-950 hover:opacity-90 transition-opacity"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
