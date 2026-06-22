import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import confetti from 'canvas-confetti';

const professionalLinks = [
  {
    name: 'LinkedIn',
    tag: 'Professional Network',
    description: 'Connect with me for professional inquiries, career opportunities, and industry collaborations.',
    highlight: 'Open to Roles',
    url: 'https://www.linkedin.com/in/sharan-r-s-69041a378/',
    icon: FaLinkedin,
    brandColor: '#0a66c2',
    brandClass: 'group-hover:text-[#0a66c2]',
    bgHoverClass: 'group-hover:bg-[#0a66c2]/10 group-hover:border-[#0a66c2]/30',
    hoverBorder: 'hover:border-[#0a66c2]/40'
  },
  {
    name: 'GitHub',
    tag: 'Open Source & Projects',
    description: 'Explore my repositories, view open-source contributions, and inspect codebase architectures.',
    highlight: 'Active Developer',
    url: 'https://github.com/Sh4rn',
    icon: FaGithub,
    brandColor: '#ffffff',
    brandClass: 'group-hover:text-white',
    bgHoverClass: 'group-hover:bg-white/10 group-hover:border-white/20',
    hoverBorder: 'hover:border-white/30'
  },
  {
    name: 'LeetCode',
    tag: 'Problem Solving & DSA',
    description: 'Check out my competitive coding profile, algorithmic achievements, and data structures challenges.',
    highlight: 'DSA Enthusiast',
    url: 'https://leetcode.com/u/SHARAN_24CSE/',
    icon: SiLeetcode,
    brandColor: '#ffa116',
    brandClass: 'group-hover:text-[#ffa116]',
    bgHoverClass: 'group-hover:bg-[#ffa116]/10 group-hover:border-[#ffa116]/30',
    hoverBorder: 'hover:border-[#ffa116]/40'
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Celebration confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Reset form after a delay
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-radial from-primary-400/5 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Professional Links Subsection (Above Get In Touch) */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="text-center mb-12 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
              Connect
            </h4>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Professional Links
            </h3>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Explore my profiles to review my technical projects, open-source work, and competitive programming achievements.
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {professionalLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative glass-card p-6 rounded-2xl flex flex-col justify-between h-64 overflow-hidden border border-white/5 hover:scale-[1.03] active:scale-[0.98] transition-all duration-500 ${link.hoverBorder}`}
                >
                  {/* Background Radial Glow */}
                  <div 
                    className="absolute -right-10 -top-10 w-36 h-36 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                    style={{ background: link.brandColor }}
                  />
                  <div 
                    className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
                    style={{ background: link.brandColor }}
                  />

                  <div>
                    {/* Top Row: Tag & Icon */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 group-hover:text-slate-300 transition-colors">
                        // {link.tag}
                      </span>
                      <div className="text-slate-500 group-hover:text-primary-400 transition-colors duration-300">
                        <ExternalLink size={16} />
                      </div>
                    </div>

                    {/* Mid Section: Logo & Name */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-2xl bg-dark-950/60 border border-white/5 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 ${link.bgHoverClass}`}>
                        <Icon size={28} className="text-slate-300 transition-all duration-300" style={{ color: link.name === 'GitHub' ? undefined : link.brandColor }} />
                      </div>
                      <div>
                        <h5 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-300 flex items-center gap-1.5">
                          {link.name}
                        </h5>
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-white/5 border border-white/5 text-slate-400 group-hover:text-white transition-colors">
                          {link.highlight}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-500 leading-relaxed">
                      {link.description}
                    </p>
                  </div>

                  {/* Bottom Action Hint */}
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-slate-500 group-hover:text-primary-400 transition-colors duration-300 mt-4 pt-4 border-t border-white/5">
                    <span>VISIT PROFILE</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-5xl mx-auto my-16 border-t border-white/5" />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Contact
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Get In Touch
          </h3>
          <p className="text-sm text-slate-400">
            Have a question or opportunity? Send a message and I'll respond as soon as possible.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Left Column: Info list */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Let's Connect</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                I'm open to discussing full-stack developer roles, backend engineering internships, database projects, or other technical opportunities.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4">
                <a
                  href="mailto:sharan4160@gmail.com"
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-dark-950/40 border border-white/5 hover:border-primary-400/30 hover:bg-dark-950 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-primary-400/10 text-primary-400 group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-mono text-slate-500">Email Me</span>
                    <span className="text-sm font-semibold text-slate-300">sharan4160@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-dark-950/40 border border-white/5 cursor-default">
                  <div className="p-2 rounded-lg bg-primary-400/10 text-primary-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-mono text-slate-500">Location</span>
                    <span className="text-sm font-semibold text-slate-300">Erode, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400 font-mono">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-dark-950 border border-white/5 focus:border-primary-400/50 focus:ring-1 focus:ring-primary-400/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400 font-mono">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-dark-950 border border-white/5 focus:border-primary-400/50 focus:ring-1 focus:ring-primary-400/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400 font-mono">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full bg-dark-950 border border-white/5 focus:border-primary-400/50 focus:ring-1 focus:ring-primary-400/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 font-mono">
                  Message
                  <span className="text-slate-500"> (required)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Hi Sharan, I'd like to talk about..."
                  className="w-full bg-dark-950 border border-white/5 focus:border-primary-400/50 focus:ring-1 focus:ring-primary-400/50 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-all placeholder:text-slate-600 resize-none"
                />
              </div>

              {/* Submit / Success Indicator */}
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all ${
                  isSuccess
                    ? 'bg-green-500/10 border-green-500/30 text-green-400'
                    : 'bg-gradient-to-r from-primary-400 to-secondary-400 border-transparent text-dark-950 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-dark-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <Check size={18} className="animate-bounce" />
                    <span>Message Sent Successfully!</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
