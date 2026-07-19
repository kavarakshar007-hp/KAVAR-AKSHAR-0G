import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, MapPin, Award, ShieldAlert, Sparkles, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { TiltCard } from './TiltCard';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background ambient mesh */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-white/[0.005] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase"
          >
            · 01 // ABOUT ME ·
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3"
          >
            Building Systems, Leading Tribes
          </motion.h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Biography Block (Large - Spans 8 cols on MD) */}
          <TiltCard className="md:col-span-8 p-8 rounded-3xl glass-panel relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                  <User size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-white">The Narrative</h3>
              </div>
              <p className="font-sans text-brand-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                I am <span className="text-brand-white font-medium">Kavar Akshar</span>, a second-year Computer Science Engineering student currently enrolled at MSU Baroda. I operate at the intersection of technical architecture and community leadership. I don't just study code; I build, deploy, and organize environments where developers can collaborate and push boundaries.
              </p>
              <p className="font-sans text-brand-gray-400 text-sm sm:text-base leading-relaxed">
                As the founder of <span className="text-brand-white font-medium">CodeLab</span>, I actively guide peers through full-stack pipelines and backend principles. Whether I am writing algorithmic solvers in C++ or setting up event architectures for student programming contests, I strive for operational excellence, clean typography, and robust performance.
              </p>
            </div>
            
            {/* Quick quote block */}
            <div className="mt-8 border-l-2 border-white/20 pl-4 py-1">
              <p className="font-mono text-xs italic text-brand-gray-400">
                "We code by day to understand the compilers; we lead by instinct to design the future."
              </p>
            </div>
          </TiltCard>

          {/* Academic Snapshot Card (Small - Spans 4 cols on MD) */}
          <TiltCard className="md:col-span-4 p-8 rounded-3xl glass-panel flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                  <BookOpen size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-white">Academics</h3>
              </div>
              <div className="space-y-4 font-mono text-xs">
                <div>
                  <span className="text-brand-gray-500 uppercase block text-[10px] tracking-wider mb-1">UNIVERSITY</span>
                  <span className="text-brand-white block font-sans text-sm font-semibold leading-snug">
                    {PERSONAL_INFO.education.college}
                  </span>
                </div>
                <div>
                  <span className="text-brand-gray-500 uppercase block text-[10px] tracking-wider mb-1">DEGREE / BRANCH</span>
                  <span className="text-brand-white block font-sans text-sm font-semibold">
                    BE - Computer Science
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-brand-gray-500 uppercase block text-[10px] tracking-wider mb-1">STATUS</span>
                    <span className="text-brand-white block font-sans text-sm font-semibold">{PERSONAL_INFO.education.year}</span>
                  </div>
                  <div>
                    <span className="text-brand-gray-500 uppercase block text-[10px] tracking-wider mb-1">LOCATION</span>
                    <span className="text-brand-white block font-sans text-sm font-semibold">
                      {PERSONAL_INFO.education.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-8 text-brand-gray-400 text-xs font-mono">
              <MapPin size={13} />
              <span>Gujarat, India</span>
            </div>
          </TiltCard>

          {/* Interactive Core Philosophies Bento Card (Spans 6 cols on MD) */}
          <TiltCard className="md:col-span-6 p-8 rounded-3xl glass-panel">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                <Sparkles size={18} />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-white">Product Philosophies</h3>
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="font-mono text-brand-gray-500 text-xs mt-1">01/</span>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-brand-white">Ship Real Impact</h4>
                  <p className="font-sans text-xs text-brand-gray-400 mt-1">
                    Theoretical computer science gets unlocked when code is compiled and delivered directly to the user.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-brand-gray-500 text-xs mt-1">02/</span>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-brand-white">Community Over Silos</h4>
                  <p className="font-sans text-xs text-brand-gray-400 mt-1">
                    The absolute best engineers are also community leaders who lift their entire ecosystem through sharing.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-brand-gray-500 text-xs mt-1">03/</span>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-brand-white">Restrained Polish</h4>
                  <p className="font-sans text-xs text-brand-gray-400 mt-1">
                    Design is not just what it looks like; it is the rhythm of micro-interactions and rigorous typography.
                  </p>
                </div>
              </li>
            </ul>
          </TiltCard>

          {/* Quick Metrics / Focus Bento Card (Spans 6 cols on MD) */}
          <TiltCard className="md:col-span-6 p-8 rounded-3xl glass-panel flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                  <Award size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-white">Leadership Focus</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <span className="font-mono text-2xl font-bold text-brand-white">1</span>
                  <p className="font-sans text-[10px] text-brand-gray-400 uppercase tracking-wider mt-1">
                    Club Founded
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <span className="font-mono text-2xl font-bold text-brand-white">150+</span>
                  <p className="font-sans text-[10px] text-brand-gray-400 uppercase tracking-wider mt-1">
                    Event Attendees
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <span className="font-mono text-2xl font-bold text-brand-white">15+</span>
                  <p className="font-sans text-[10px] text-brand-gray-400 uppercase tracking-wider mt-1">
                    Active Collaborators
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <span className="font-mono text-2xl font-bold text-brand-white">4+</span>
                  <p className="font-sans text-[10px] text-brand-gray-400 uppercase tracking-wider mt-1">
                    Core Compilers
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-brand-gray-500 font-mono text-[10px] tracking-widest uppercase">
              <ShieldAlert size={12} />
              <span>SPONSORED BY CAWACH KENDRA</span>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};
