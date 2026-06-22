import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, MapPin } from 'lucide-react';

const educationData = [
  {
    institution: 'Kongu Engineering College',
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    timeline: '2024 – 2028',
    location: 'Perundurai, Tamil Nadu',
    metricType: 'CGPA',
    metricValue: '8.3 / 10.0',
    details: 'Undergraduate study focused on core software engineering principles, algorithms, data structures, and computer organization.'
  },
  {
    institution: 'Higher Secondary Education',
    degree: 'Kerala State Board (Class XII)',
    timeline: '2022 – 2024',
    location: 'Kerala, India',
    metricType: 'Score',
    metricValue: '1102 / 1200',
    details: 'Completed major courses in Physics, Chemistry, Mathematics, and Computer Science.'
  },
  {
    institution: 'Secondary Education',
    degree: 'Kerala State Board (Class X)',
    timeline: '2021 – 2022',
    location: 'Kerala, India',
    metricType: 'Score',
    metricValue: '380 / 500',
    details: 'General elementary education covering core subjects and fundamental science, mathematics, and linguistics.'
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-20 overflow-hidden bg-dark-950/40">
      {/* Background gradients */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-radial from-primary-400/5 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Education
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Academic Background
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical central line for desktop */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary-400/80 via-secondary-400/50 to-dark-700 md:-translate-x-1/2 -z-10" />

          <div className="space-y-12">
            {educationData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } items-start md:items-center justify-between`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-dark-950 border-4 border-primary-400 -translate-x-[11px] md:-translate-x-3 shadow-lg shadow-primary-400/30 flex items-center justify-center z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>

                  {/* Empty space filler for spacing on desktop */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Details Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, type: 'spring', bounce: 0.15 }}
                    className="w-full md:w-[45%] pl-12 md:pl-0"
                  >
                    <div className="glass-card p-6 rounded-2xl relative">
                      {/* Interactive hover glowing line */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-t-2xl opacity-50" />

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2 mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-white leading-snug">
                            {item.institution}
                          </h4>
                          <h5 className="text-sm font-semibold text-slate-300 mt-1">
                            {item.degree}
                          </h5>
                        </div>
                        <span className="inline-flex items-center text-xs font-semibold text-primary-400 font-mono gap-1 shrink-0">
                          <Calendar size={12} />
                          {item.timeline}
                        </span>
                      </div>

                      {/* Info lines */}
                      <div className="flex flex-wrap gap-4 text-xs text-slate-400 mb-4 font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} className="text-slate-500" />
                          {item.location}
                        </span>
                        <span className="flex items-center gap-1 bg-primary-400/10 text-primary-300 px-2 py-0.5 rounded border border-primary-400/10">
                          <Award size={12} />
                          {item.metricType}: <strong className="font-mono text-white">{item.metricValue}</strong>
                        </span>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
