import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Users, Cpu, Shield, HelpCircle } from 'lucide-react';
import { SKILLS } from '../data';

export const Skills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const technicalSkills = SKILLS.filter(s => s.category === 'technical');
  const softSkills = SKILLS.filter(s => s.category === 'soft');

  const getSkillIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'c':
      case 'c++':
      case 'oops':
        return <Cpu size={14} />;
      case 'java':
      case 'python':
      case 'html':
      case 'css':
      case 'bootstrap':
      case 'sql':
      case 'git':
        return <Code size={14} />;
      default:
        return <Users size={14} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Background soft glowing spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-white/[0.003] blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 03 // SKILLS TAXONOMY ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            Engineered Aptitude
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* 2 Column Skill Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills Column */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                <Code size={18} />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-white uppercase tracking-wider">
                Technical Systems
              </h3>
            </div>

            <div className="space-y-6">
              {technicalSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="group relative"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-gray-400 group-hover:text-brand-white transition-colors duration-300">
                        {getSkillIcon(skill.name)}
                      </span>
                      <span className="font-mono text-xs tracking-wider uppercase font-semibold text-brand-gray-300 group-hover:text-brand-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-brand-gray-500 group-hover:text-brand-white transition-colors duration-300">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="h-[3px] bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.25, 0.8, 0.25, 1] }}
                      className={`h-full bg-brand-white rounded-full ${
                        hoveredSkill === skill.name ? 'shadow-[0_0_10px_rgba(255,255,255,0.8)]' : ''
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills Column */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-brand-white">
                <Users size={18} />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-white uppercase tracking-wider">
                Leadership Vectors
              </h3>
            </div>

            <div className="space-y-6">
              {softSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="group relative"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-gray-400 group-hover:text-brand-white transition-colors duration-300">
                        {getSkillIcon(skill.name)}
                      </span>
                      <span className="font-mono text-xs tracking-wider uppercase font-semibold text-brand-gray-300 group-hover:text-brand-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-brand-gray-500 group-hover:text-brand-white transition-colors duration-300">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="h-[3px] bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.25, 0.8, 0.25, 1] }}
                      className={`h-full bg-brand-white rounded-full ${
                        hoveredSkill === skill.name ? 'shadow-[0_0_10px_rgba(255,255,255,0.8)]' : ''
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
