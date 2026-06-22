import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

const itemsList = [
  {
    id: 'dreamwork',
    title: 'Full Stack Development Inplant Training',
    subtitle: 'Internship & Inplant Training - Dreamwork Digital Solution (DDS)',
    badge: 'Internship',
    score: 'Full Stack',
    desc: 'Successfully completed inplant training in Full Stack Development from June 7 to June 15, 2025. Coordinated by Dreamwork Digital Solution, Erode.',
    hasCertificate: true,
    certPdf: '/zen1_cert.pdf', // Points to verified DDS Full Stack PDF
    type: 'training'
  },
  {
    id: 'zen1',
    title: 'Java Programming Inplant Training',
    subtitle: 'Industrial Inplant Training - Zen1 Tech Park',
    badge: 'Inplant Training',
    score: 'Java',
    desc: 'Completed Java development training from December 12 to December 21, 2025 at Zen1 Tech Park, Erode. Focused on core Java elements, database connectivity, and application structures.',
    hasCertificate: true,
    certPdf: '/dreamwork_cert.pdf', // Points to verified Zen1 Java PDF
    type: 'training'
  },
  {
    id: 'nptel',
    title: 'NPTEL Human Computer Interaction (HCI)',
    subtitle: 'Elite Online Certification (Funded by MoE, Govt. of India)',
    badge: 'NPTEL Elite',
    score: 'Score: 96%',
    desc: 'Consolidated score of 96% (Assignments: 25/25, Proctored Exam: 71.25/75). Completed in Jan-Apr 2026. Roll No: NPTEL26CS70S254501893. Course coordinated by IIIT Delhi & IIT Madras.',
    hasCertificate: true,
    certPdf: '/nptel_cert.pdf', // Verified NPTEL PDF
    type: 'certification'
  },
  {
    id: 'infosys',
    title: 'Programming Using C++',
    subtitle: 'Infosys Springboard Course Completion Certificate',
    badge: 'Infosys',
    score: 'May 28, 2025',
    desc: 'Successfully completed the C++ Programming training curriculum. Issued on Wednesday, June 4, 2025. Authenticity verifiable by scanning QR code or visiting verify.onwingspan.com.',
    hasCertificate: true,
    certPdf: '/infosys_cert.pdf', // Verified Infosys PDF
    type: 'certification'
  },
  {
    id: 'accenture',
    title: 'Data Processing & Visualisation',
    subtitle: 'Accenture Participation - FutureSkills Prime',
    badge: 'Accenture',
    score: 'Level 2 - AI Ready',
    desc: 'Completed Data processing and visualisation (Level 2 - AI Ready of AI ASCEND) in emerging technologies. ID: FSP/2025/11/1218341. Aligned to NASSCOM standards.',
    hasCertificate: true,
    certPdf: '/accenture_cert.pdf', // Verified Accenture PDF
    type: 'certification'
  }
];

export default function TrainingCertifications() {
  return (
    <section id="training-certifications" className="relative py-20 overflow-hidden bg-dark-950/40">
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-radial from-primary-400/5 to-transparent blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-radial from-secondary-400/5 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Credentials
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Training & Certifications
          </h3>
          <p className="text-sm text-slate-400">
            Professional inplant training, internships, and standardized certifications.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full" />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {itemsList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card p-6 rounded-2xl relative flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-dark-950 border border-white/5 text-primary-400">
                      {item.type === 'training' ? (
                        <Briefcase size={20} />
                      ) : item.id === 'nptel' ? (
                        <GraduationCap size={20} />
                      ) : (
                        <Award size={20} />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-white leading-tight">{item.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 uppercase font-mono">{item.type}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-primary-500/10 border border-primary-500/20 text-[9px] font-mono font-semibold text-primary-400 uppercase shrink-0">
                    {item.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <span className="text-[11px] text-slate-500">
                  Detail: <strong className="text-slate-300 font-mono">{item.score}</strong>
                </span>

                {item.hasCertificate && (
                  <a
                    href={item.certPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-primary-400 to-secondary-400 text-dark-950 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    View Certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
