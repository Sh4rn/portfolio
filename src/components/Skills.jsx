import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Compass, Cpu, Database, Eye, Terminal } from 'lucide-react';
import { getTechLogo } from '../utils/techLogos';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-primary-400/10 to-secondary-300/10 text-primary-400 border-primary-400/10',
    skills: ['Java', 'Python', 'C', 'C++']
  },
  {
    title: 'Backend',
    icon: Cpu,
    color: 'from-secondary-300/10 to-primary-400/10 text-primary-400 border-primary-400/10',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs']
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-primary-400/10 to-dark-600/20 text-primary-400 border-primary-400/10',
    skills: ['MongoDB', 'MySQL', 'SQL', 'Database Management']
  },
  {
    title: 'Frontend',
    icon: Eye,
    color: 'from-secondary-300/10 to-dark-600/20 text-primary-400 border-primary-400/10',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js']
  },
  {
    title: 'Tools',
    icon: Terminal,
    color: 'from-dark-600/20 to-primary-400/10 text-primary-400 border-primary-400/10',
    skills: ['Git', 'GitHub', 'VS Code']
  },
  {
    title: 'Concepts',
    icon: Compass,
    color: 'from-primary-400/10 to-primary-500/10 text-primary-400 border-primary-400/10',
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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } }
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 glow-blur-teal opacity-25 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Technical Arsenal
          </h3>
          <p className="text-sm text-slate-400">
            Languages, frameworks, database systems, and development tools I work with.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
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
                className="glass-card rounded-2xl p-6 relative group overflow-hidden"
              >
                {/* Background Hover glow gradient */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />

                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-dark-900 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={20} className="text-primary-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-primary-300 transition-colors">
                    {cat.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-950/60 border border-white/5 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-500 transition-all cursor-default"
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
