import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code, Globe, GraduationCap, MapPin } from 'lucide-react';

const competencies = [
  'Problem Solving',
  'Data Structures',
  'Algorithms',
  'Object-Oriented Programming',
  'REST API Development',
  'Database Management',
];

const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Tamil', level: 'Native / Bilingual' },
  { name: 'Malayalam', level: 'Native / Bilingual' }
];

export default function About() {
  return (
    <section id="about" className="relative py-20 overflow-hidden bg-dark-950/20">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-radial from-primary-400/5 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            About
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Get to Know Me
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full" />
        </div>

        {/* Grid Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Biography Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="text-primary-400" />
                <span>Academic & Development Profile</span>
              </h4>
              <div className="space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
                <p>
                  Driven by curiosity and a commitment to software craftsmanship, I am a Computer Science and Engineering undergraduate focused on creating robust backend systems, clean database designs, and functional full-stack interfaces.
                </p>
                <p>
                  I hold strong foundations in fundamental computer science concepts like Data Structures, Algorithms, and Object-Oriented Programming. I leverage this theoretical knowledge directly inside backend microservices, database management, and machine learning pipelines to solve real-world problems.
                </p>
              </div>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
              <div className="flex items-center space-x-3 text-slate-400">
                <MapPin size={20} className="text-secondary-400 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase font-mono text-slate-500">Location</div>
                  <div className="text-sm font-semibold text-slate-200">Erode, Tamil Nadu, India</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-400">
                <Award size={20} className="text-primary-400 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase font-mono text-slate-500">Focus</div>
                  <div className="text-sm font-semibold text-slate-200">Backend & Full Stack</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Languages & Competencies Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Core Competencies Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card-indigo glass-card p-6 rounded-2xl flex-1"
            >
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Code size={18} className="text-secondary-400" />
                <span>Core Competencies</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {competencies.map((comp) => (
                  <span
                    key={comp}
                    className="px-3 py-1.5 rounded-lg bg-dark-900 border border-white/5 text-xs font-medium text-slate-300 hover:border-secondary-400/30 hover:text-white transition-all cursor-default"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Spoken Languages Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card p-6 rounded-2xl"
            >
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Globe size={18} className="text-primary-400" />
                <span>Languages</span>
              </h4>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex justify-between items-center bg-dark-950/40 p-2.5 rounded-lg border border-white/5">
                    <span className="text-sm font-semibold text-slate-200">{lang.name}</span>
                    <span className="text-xs text-primary-400 font-mono font-medium">{lang.level}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
