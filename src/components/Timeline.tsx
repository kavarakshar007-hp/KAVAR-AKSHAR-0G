import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Terminal, Zap, Shield, Rocket } from 'lucide-react';
import { TIMELINE } from '../data';

export const Timeline: React.FC = () => {
  const getTimelineIcon = (id: string) => {
    switch (id) {
      case 'join-msu':
        return <Terminal size={14} />;
      case 'found-codelab':
        return <Rocket size={14} />;
      case 'launch-coderace':
        return <Shield size={14} />;
      default:
        return <Zap size={14} />;
    }
  };

  return (
    <section id="timeline" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-white/[0.003] blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 06 // HISTORIC STEPS ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            Chronological Journey
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative max-w-3xl mx-auto">
          {/* Central Vertical Spine (Hidden on small mobile, aligned left on mobile, centered on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-white/15 -translate-x-1/2 pointer-events-none z-0" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {TIMELINE.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={event.id}
                  className="relative flex flex-col md:flex-row items-stretch md:justify-between w-full"
                >
                  {/* Central Node Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="p-2 rounded-full bg-brand-black border-2 border-brand-white/40 group-hover:border-brand-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center text-brand-white h-8 w-8"
                    >
                      {getTimelineIcon(event.id)}
                    </motion.div>
                  </div>

                  {/* Left spacer block for desktop symmetry */}
                  <div className={`hidden md:block w-[45%] ${isEven ? 'order-1' : 'order-2'}`} />

                  {/* Visual Card containing Milestone text */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1], delay: index * 0.15 }}
                    className={`w-[90%] md:w-[45%] pl-10 md:pl-0 ${
                      isEven ? 'order-2 md:text-left' : 'order-1 md:text-right md:pr-10'
                    } self-start`}
                  >
                    <div className="p-6 rounded-xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 relative group">
                      {/* Floating year bubble */}
                      <span className="font-mono text-xs text-brand-white font-bold tracking-widest bg-white/5 border border-white/10 px-2.5 py-1 rounded-full inline-block mb-3">
                        {event.year}
                      </span>
                      
                      <h3 className="font-display text-sm sm:text-base font-bold text-brand-white mb-1 group-hover:text-brand-white transition-colors">
                        {event.title}
                      </h3>
                      
                      <p className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-wider mb-3">
                        {event.subtitle}
                      </p>

                      <p className="font-sans text-xs sm:text-sm text-brand-gray-400 leading-relaxed">
                        {event.description}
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
};
