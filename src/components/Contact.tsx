import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Send, Terminal, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { TiltCard } from './TiltCard';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    setIsSubmitting(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Auto-close success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Background ambient spotlight */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-white/[0.005] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 07 // SECURE CHANNEL ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            Establish Connection
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          {/* Left Column: Glass Form (Spans 7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <TiltCard className="p-8 rounded-3xl glass-panel relative overflow-hidden h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                  <Terminal size={18} />
                </div>
                <h3 className="font-display text-base font-bold text-brand-white uppercase tracking-wider">
                  POST_REQUEST // Secure Form
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Floating Name Input */}
                <div className="relative">
                  <input
                    type="text"
                    required
                    id="name"
                    value={formData.name}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-black/40 rounded-xl border border-white/10 focus:border-brand-white text-brand-white font-mono text-xs focus:outline-none transition-all duration-300"
                    placeholder=" "
                  />
                  <label
                    htmlFor="name"
                    className={`absolute left-4 font-mono text-[10px] uppercase tracking-wider text-brand-gray-500 transition-all duration-300 pointer-events-none ${
                      focusedField === 'name' || formData.name
                        ? '-top-2 bg-brand-black px-2 text-brand-white font-semibold'
                        : 'top-4'
                    }`}
                  >
                    Sender Name
                  </label>
                </div>

                {/* Floating Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    required
                    id="email"
                    value={formData.email}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 bg-black/40 rounded-xl border border-white/10 focus:border-brand-white text-brand-white font-mono text-xs focus:outline-none transition-all duration-300"
                    placeholder=" "
                  />
                  <label
                    htmlFor="email"
                    className={`absolute left-4 font-mono text-[10px] uppercase tracking-wider text-brand-gray-500 transition-all duration-300 pointer-events-none ${
                      focusedField === 'email' || formData.email
                        ? '-top-2 bg-brand-black px-2 text-brand-white font-semibold'
                        : 'top-4'
                    }`}
                  >
                    Sender Email
                  </label>
                </div>

                {/* Floating Message Input */}
                <div className="relative">
                  <textarea
                    required
                    id="message"
                    rows={4}
                    value={formData.message}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 bg-black/40 rounded-xl border border-white/10 focus:border-brand-white text-brand-white font-mono text-xs focus:outline-none transition-all duration-300 resize-none"
                    placeholder=" "
                  />
                  <label
                    htmlFor="message"
                    className={`absolute left-4 font-mono text-[10px] uppercase tracking-wider text-brand-gray-500 transition-all duration-300 pointer-events-none ${
                      focusedField === 'message' || formData.message
                        ? '-top-2 bg-brand-black px-2 text-brand-white font-semibold'
                        : 'top-4'
                    }`}
                  >
                    Payload / Message
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-white text-brand-black font-extrabold text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-98 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-brand-black border-t-transparent rounded-full animate-spin" />
                      <span>transmitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Message</span>
                      <Send size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </>
                  )}
                </button>
              </form>

              {/* Inline success toast notification */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute inset-x-6 bottom-6 p-4 rounded-xl bg-white/5 border border-white/20 backdrop-blur flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-brand-white shrink-0" size={18} />
                    <div className="font-mono text-[10px]">
                      <span className="text-brand-white font-semibold block">TRANSMISSION RECEIVED //</span>
                      <span className="text-brand-gray-400">Message logged securely. Kavar will verify shortly.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </TiltCard>
          </div>

          {/* Right Column: Cards info & direct contacts (Spans 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Quick stats / contacts card */}
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold tracking-wider text-brand-white uppercase">
                  Terminal Address
                </h3>
                <p className="font-sans text-xs text-brand-gray-400 leading-relaxed">
                  Have an event, a hackathon collaboration, or an industry project? Feel free to establish a direct link below. Response times are generally within 12 standard solar hours.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                {/* Email link */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white group-hover:bg-brand-white group-hover:text-brand-black transition-all duration-300">
                    <Mail size={15} />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-brand-gray-500 uppercase block tracking-widest">
                      Direct Email
                    </span>
                    <span className="font-mono text-xs text-brand-white break-all">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* LinkedIn Link */}
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white group-hover:bg-[#0077b5] group-hover:border-[#0077b5] transition-all duration-300">
                    <Linkedin size={15} />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-brand-gray-500 uppercase block tracking-widest">
                      LinkedIn Network
                    </span>
                    <span className="font-mono text-xs text-brand-white">
                      Akshar Kavar
                    </span>
                  </div>
                </a>

                {/* GitHub link */}
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white group-hover:bg-brand-white group-hover:text-brand-black transition-all duration-300">
                    <Github size={15} />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-brand-gray-500 uppercase block tracking-widest">
                      Developer Repository
                    </span>
                    <span className="font-mono text-xs text-brand-white">
                      kavarakshar007-hp
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Micro badge bottom */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
              <ShieldCheck className="text-brand-gray-500" size={20} />
              <div className="font-mono text-[9px] text-brand-gray-500 uppercase tracking-widest">
                Transport Layer Security Enabled // AES-256
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
