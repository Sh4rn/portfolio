import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Compass, Cpu, Database, Eye, Terminal } from 'lucide-react';
import { getTechLogo } from '../utils/techLogos';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-primary-400/20 to-secondary-400/20 text-primary-400 border-primary-400/30',
    skills: ['Java', 'Python', 'C', 'C++']
  },
  {
    title: 'Backend',
    icon: Cpu,
    color: 'from-secondary-400/20 to-primary-400/20 text-secondary-400 border-secondary-400/30',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs']
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-primary-400/20 to-dark-600/30 text-primary-400 border-primary-400/30',
    skills: ['MongoDB', 'MySQL', 'SQL', 'Database Management']
  },
  {
    title: 'Frontend',
    icon: Eye,
    color: 'from-secondary-400/20 to-dark-600/30 text-secondary-400 border-secondary-400/30',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js']
  },
  {
    title: 'Tools',
    icon: Terminal,
    color: 'from-dark-600/30 to-primary-400/20 text-primary-400 border-primary-400/30',
    skills: ['Git', 'GitHub', 'VS Code']
  },
  {
    title: 'Concepts',
    icon: Compass,
    color: 'from-primary-400/20 to-primary-400/10 text-primary-400 border-primary-400/30',
    skills: ['Data Structures', 'Algorithms', 'Problem Solving', 'OOP', 'REST API Development']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 85 } 
  }
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-radial from-primary-400/10 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
            Technical Arsenal
          </h3>
          <p className="text-sm text-slate-400 font-mono">
            // Languages, frameworks, database systems, and development tools I work with.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                variants={cardVariants}
                whileHover={{ 
                  y: -8, 
                  boxShadow: '0 0 30px rgba(0, 240, 255, 0.25)',
                  borderColor: 'rgba(0, 240, 255, 0.6)'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card rounded-xl p-6 relative group overflow-hidden border border-primary-400/20 shadow-[0_0_15px_rgba(0,0,0,0.3)]"
              >
                {/* Background Hover glow gradient */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${cat.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500 -z-10`} />

                {/* Holographic target circle lines (representing node tower structure) */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 border border-dashed border-primary-400/15 rounded-full group-hover:border-primary-400/40 group-hover:scale-125 transition-all duration-700 pointer-events-none" />
                <div className="absolute -right-10 -bottom-10 w-32 h-32 border border-double border-secondary-400/10 rounded-full group-hover:border-secondary-400/30 group-hover:scale-110 transition-all duration-700 pointer-events-none" />

                {/* Holographic grid scan line effect inside card */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,240,255,0.03)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 rounded-lg bg-dark-900 border border-primary-400/30 group-hover:scale-110 group-hover:border-primary-400 group-hover:shadow-[0_0_12px_rgba(0,240,255,0.6)] transition-all duration-300">
                    <Icon size={20} className="text-primary-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-primary-300 transition-colors font-mono">
                    {cat.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-dark-950/80 border border-primary-400/20 text-xs font-semibold text-slate-300 hover:text-white hover:border-primary-400 hover:shadow-[0_0_8px_rgba(0,240,255,0.4)] transition-all cursor-default font-mono"
                    >
                      {getTechLogo(skill, 14)}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
