import React, { useState, useEffect } from 'react';
import { ArrowUp, Terminal } from 'lucide-react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    import('gsap').then(({ default: gsap }) => {
      const obj = { y: window.scrollY };
      gsap.to(obj, {
        y: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        onUpdate: () => {
          window.scrollTo(0, obj.y);
        }
      });
    });
  };

  const handleFooterLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        import('gsap').then(({ default: gsap }) => {
          const obj = { y: window.scrollY };
          const targetPos = target.getBoundingClientRect().top + window.scrollY;
          gsap.to(obj, {
            y: targetPos,
            duration: 1.2,
            ease: 'power3.inOut',
            onUpdate: () => {
              window.scrollTo(0, obj.y);
            }
          });
        });
      }
    }
  };

  return (
    <footer className="relative bg-dark-950 border-t border-primary-400/20 py-12 overflow-hidden">
      {/* City control panel telemetry background lines */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-400/5 to-transparent opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 font-mono">
        {/* Brand */}
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary-400 to-secondary-400 flex items-center justify-center text-dark-950 font-bold shadow-[0_0_8px_rgba(0,240,255,0.4)]">
            <Terminal size={14} />
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-white">
            R S <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">SHARAN</span>
          </span>
        </div>

        {/* Copy */}
        <p className="text-xs text-slate-500 text-center order-3 md:order-2">
          &copy; {new Date().getFullYear()} R S Sharan. All rights reserved. Rebuilt with premium design.
        </p>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 order-2 md:order-3">
          <a href="#about" onClick={(e) => handleFooterLinkClick(e, '#about')} className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// About</a>
          <a href="#skills" onClick={(e) => handleFooterLinkClick(e, '#skills')} className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// Skills</a>
          <a href="#projects" onClick={(e) => handleFooterLinkClick(e, '#projects')} className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// Projects</a>
          <a href="https://github.com/Sh4rn" target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// GitHub</a>
          <a href="https://leetcode.com/u/SHARAN_24CSE/" target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// LeetCode</a>
          <a href="#contact" onClick={(e) => handleFooterLinkClick(e, '#contact')} className="text-xs text-slate-400 hover:text-primary-400 transition-colors">// Contact</a>
        </div>
      </div>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-lg bg-dark-900 border border-primary-400/30 text-primary-400 hover:text-white hover:border-primary-400 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-6 invisible'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
