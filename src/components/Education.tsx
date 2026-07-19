import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BookOpen, GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ImageSlot } from './ImageSlot';
import { TiltCard } from './TiltCard';

export const Education: React.FC = () => {
  // Parallax hook
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="education" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Parallax background decoration element */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute right-10 top-20 w-[180px] h-[180px] text-white opacity-[0.015] pointer-events-none z-0"
      >
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M10 50 L90 50 M50 10 L50 90" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 04 // ACADEMIC FOUNDATION ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            Academic Anchorage
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* Major Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Block: College photo upload slot */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[420px]">
              <TiltCard className="p-3 rounded-3xl glass-panel glow-border-white-hover">
                <div className="relative group overflow-hidden rounded-2xl bg-brand-gray-950">
                  {/* Dynamic image upload zone for college picture */}
                  <ImageSlot
                    storageKey="college_photo"
                    label="MSU Baroda Photo"
                    aspectRatioClass="aspect-[4/3]"
                    defaultPlaceholderType="college"
                  />
                  
                  {/* Floating location label */}
                  <div className="absolute top-4 right-4 z-10 bg-black/80 backdrop-blur border border-white/10 px-3 py-1 rounded-lg font-mono text-[9px] tracking-wide text-brand-white flex items-center gap-1">
                    <MapPin size={10} />
                    <span>VADODARA, GUJARAT</span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Right Block: University descriptions & metrics */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-gray-400">
                <GraduationCap size={18} className="text-brand-white" />
                <span className="font-mono text-xs tracking-wider uppercase font-semibold">
                  Undergraduate Enrollment
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-white leading-tight">
                {PERSONAL_INFO.education.college}
              </h3>
              <p className="font-sans text-brand-gray-400 text-sm sm:text-base leading-relaxed">
                Currently pursuing a Bachelor of Engineering in Computer Science, deeply engaging with operational system layers, data configurations, and compiler design. Participating in inter-college forums, coding competitions, and leadership activities that elevate the institutional dev culture.
              </p>
            </div>

            {/* Quick Metrics timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="flex gap-4">
                <div className="p-2 h-10 w-10 rounded-xl bg-white/5 border border-white/10 text-brand-white flex items-center justify-center shrink-0">
                  <Calendar size={16} />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest mb-1">
                    Timeline Period
                  </h4>
                  <p className="font-sans text-sm font-semibold text-brand-white">
                    2025 — 2029
                  </p>
                  <p className="font-sans text-xs text-brand-gray-400 mt-1">
                    Current Year: {PERSONAL_INFO.education.year}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-2 h-10 w-10 rounded-xl bg-white/5 border border-white/10 text-brand-white flex items-center justify-center shrink-0">
                  <BookOpen size={16} />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest mb-1">
                    Primary focus
                  </h4>
                  <p className="font-sans text-sm font-semibold text-brand-white">
                    Computer Science & Eng.
                  </p>
                  <p className="font-sans text-xs text-brand-gray-400 mt-1">
                    C/C++, OOPs, Data Structures, Python
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights bullet-box */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <h4 className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest">
                Academic Highlights //
              </h4>
              <ul className="space-y-2 text-xs text-brand-gray-400 font-sans">
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-brand-white rounded-full" />
                  <span>Maintained exceptional academic standing in core technical courses.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-brand-white rounded-full" />
                  <span>Actively coordinates with university professors to run community coding bootcamps.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-brand-white rounded-full" />
                  <span>Organized flagship hackathons within university labs with official permissions and support.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
