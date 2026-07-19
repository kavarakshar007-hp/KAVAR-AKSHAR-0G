import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Award, Shield, ChevronDown, Check } from 'lucide-react';
import { ACHIEVEMENTS } from '../data';
import { TiltCard } from './TiltCard';

export const Leadership: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('codelab-founding');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="leadership" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Background glowing circle */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-white/[0.005] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 02 // LEADERSHIP & COMMUNITY ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            CodeLab & Event Orchestration
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* Story Summary Card */}
        <div className="max-w-3xl mx-auto mb-12">
          <TiltCard className="p-8 rounded-3xl glass-panel relative overflow-hidden">
            {/* Visual background lines */}
            <div className="absolute top-0 right-0 h-32 w-32 opacity-[0.02] text-white pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="100" cy="0" r="80" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="100" cy="0" r="60" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
              </svg>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-brand-white self-start">
                <Users size={28} />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-white mb-2">The CodeLab Vision</h3>
                <p className="font-sans text-brand-gray-400 text-sm leading-relaxed">
                  Coding can sometimes feel like a solitary pursuit, but true breakthroughs occur when engineering is treated as a social contract. I founded <span className="text-brand-white font-semibold">CodeLab</span> to gather peer developers, promote competitive code runs, share stack techniques, and coordinate large-scale collaborative software projects.
                </p>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Detailed Timeline / Interactive Cards */}
        <div className="max-w-3xl mx-auto space-y-4">
          {ACHIEVEMENTS.map((ach) => {
            const isExpanded = expandedId === ach.id;
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isExpanded
                    ? 'bg-white/[0.03] border-white/25 shadow-[0_0_20px_rgba(255,255,255,0.05)]'
                    : 'bg-white/[0.01] border-white/5 hover:border-white/15'
                }`}
              >
                <button
                  onClick={() => toggleExpand(ach.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                    <span className="font-mono text-xs text-brand-gray-500 font-medium">
                      [{ach.date}]
                    </span>
                    <div>
                      <h4 className="font-sans text-sm sm:text-base font-semibold text-brand-white flex items-center gap-2">
                        {ach.title}
                        {ach.tag && (
                          <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-brand-gray-300">
                            {ach.tag}
                          </span>
                        )}
                      </h4>
                      <p className="font-sans text-xs text-brand-gray-400 mt-1">
                        {ach.subtitle}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-brand-gray-400"
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5 space-y-4">
                        <p className="font-sans text-xs sm:text-sm text-brand-gray-400 leading-relaxed">
                          {ach.description}
                        </p>

                        {/* If it's CodeRace, draw a special badge for Cawach Kendra */}
                        {ach.id === 'coderace-2k26' && (
                          <div className="flex items-center gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/15 max-w-md">
                            <Shield size={16} className="text-brand-white" />
                            <div className="font-mono text-[10px]">
                              <span className="text-brand-white font-semibold">Sponsorship Note:</span> Cawach Kendra backed the competition, fueling operational success and prizes.
                            </div>
                          </div>
                        )}

                        {ach.details && (
                          <div className="space-y-2.5 pt-2">
                            <span className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest block">
                              Key Records //
                            </span>
                            {ach.details.map((detail, index) => (
                              <div key={index} className="flex gap-2.5 items-start">
                                <span className="p-0.5 rounded bg-white/5 border border-white/10 mt-0.5 text-brand-white">
                                  <Check size={10} />
                                </span>
                                <span className="font-sans text-xs text-brand-gray-400 leading-normal">
                                  {detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
