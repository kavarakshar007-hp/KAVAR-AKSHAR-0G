import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Code2, Layers } from 'lucide-react';
import { PROJECTS } from '../data';
import { TiltCard } from './TiltCard';
import { ImageSlot } from './ImageSlot';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-brand-black relative overflow-hidden border-t border-white/[0.02]">
      {/* Background soft spotlights */}
      <div className="absolute top-1/4 right-10 w-[350px] h-[350px] rounded-full bg-white/[0.004] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[350px] h-[350px] rounded-full bg-white/[0.004] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-gray-500 uppercase">
            · 05 // SYSTEM BLUEPRINTS ·
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-white mt-3">
            Selected Compilations
          </h2>
          <div className="h-[1px] w-12 bg-white/20 mt-4" />
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROJECTS.map((project) => (
            <TiltCard
              key={project.id}
              className="p-5 rounded-3xl glass-panel glow-border-white-hover flex flex-col justify-between h-full group"
            >
              <div className="space-y-4">
                {/* Image upload slot for this specific project */}
                <div className="relative overflow-hidden rounded-2xl bg-brand-gray-950 border border-white/5">
                  <ImageSlot
                    storageKey={`profile_photo_${project.id}` as any}
                    label={`Screenshot: ${project.title}`}
                    aspectRatioClass="aspect-[16/10]"
                    defaultPlaceholderType={`project-${project.imageUrl}` as any}
                  />
                </div>

                {/* Info and Tags */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base sm:text-lg font-bold text-brand-white group-hover:glow-text-white transition-all duration-300">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-brand-gray-400">
                      <Code2 size={13} />
                    </div>
                  </div>

                  <p className="font-sans text-xs text-brand-gray-400 leading-relaxed min-h-[50px]">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Footer row: Tech stack tags & URLs */}
              <div className="space-y-4 pt-4 mt-4 border-t border-white/5">
                {/* Tech Stack tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[8px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[9px] text-brand-gray-500 uppercase tracking-widest">
                    ID // {project.id}
                  </span>
                  
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-brand-gray-400 hover:text-brand-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                      title="GitHub Repository"
                    >
                      <Github size={14} />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 border border-white/10 text-brand-gray-400 hover:text-brand-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                        title="Live Demonstration"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
