import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-brand-black relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side: Brand Credits */}
        <div className="flex items-center gap-2 text-brand-gray-500 font-mono text-[10px] uppercase tracking-widest">
          <Terminal size={12} className="text-brand-gray-500" />
          <span>© {currentYear} {PERSONAL_INFO.fullName} • All Rights Reserved</span>
        </div>

        {/* Center: Authoring credit */}
        <div className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest text-center sm:text-left">
          Designed & Built by{' '}
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-white font-bold hover:glow-text-white hover:underline transition-all duration-300"
          >
            {PERSONAL_INFO.username}
          </a>
        </div>

        {/* Right Side: Back to top control */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand-gray-400 hover:text-brand-white transition-colors duration-300"
          title="Scroll to Top"
        >
          <span>Back to Top</span>
          <motion.div
            whileHover={{ y: -3 }}
            className="p-1.5 rounded bg-white/5 border border-white/10 group-hover:border-white/25 transition-colors"
          >
            <ArrowUp size={12} />
          </motion.div>
        </button>

      </div>
    </footer>
  );
};
