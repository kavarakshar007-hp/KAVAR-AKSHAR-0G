import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowRight, Github, Linkedin, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ImageSlot } from './ImageSlot';
import { TiltCard } from './TiltCard';

export const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'Computer Science Student',
    'Founder of CodeLab',
    'Lead Event Coordinator',
    'Full-Stack Developer'
  ];
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
        setTypingSpeed(40); // Faster delete
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
        setTypingSpeed(100); // Standard type speed
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentFullText) {
      // Pause at full text
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    // Elegant system feedback indicating download or showing a notification
    alert('Resume download triggered. (In production, replace with resume.pdf path)');
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-brand-black"
    >
      {/* Dynamic Cyber Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Cybernetic horizontal scanline scanning the screen */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-white/20 opacity-30 shadow-[0_0_10px_#fff] animate-scanline pointer-events-none z-0" />

      {/* Radiant ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Copy & Taglines */}
        <div className="md:col-span-7 flex flex-col items-start text-left order-2 md:order-1">
          {/* Micro tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-white"></span>
            </span>
            <span className="font-mono text-[10px] tracking-widest text-brand-gray-400 uppercase">
              BE 2ND YEAR • MSU BARODA
            </span>
          </motion.div>

          {/* Core Brand Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4"
          >
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tighter text-brand-white leading-[0.9] uppercase mb-4">
              {PERSONAL_INFO.fullName}
            </h1>
            <p className="font-mono text-xs sm:text-sm text-brand-gray-500 mt-2 tracking-widest uppercase">
              alias:{' '}
              <span className="text-brand-white font-semibold relative inline-block group font-mono">
                @{PERSONAL_INFO.username}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </span>
            </p>
          </motion.div>

          {/* Dynamic Typist Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-10 sm:h-12 flex items-center mb-6"
          >
            <span className="font-mono text-base sm:text-xl text-brand-gray-300 tracking-wide font-medium">
              &gt; {typedText}
              <span className="animate-pulse font-bold text-brand-white">|</span>
            </span>
          </motion.div>

          {/* Bio Snippet */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-sans text-sm text-brand-gray-400 leading-relaxed max-w-xl mb-10"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              onClick={scrollToContact}
              className="group relative flex items-center justify-center gap-2 px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] active:scale-95 w-full sm:w-auto"
            >
              Contact Me
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            <button
              onClick={handleDownloadResume}
              className="group flex items-center justify-center gap-2 px-8 py-3 bg-transparent border border-white/20 hover:border-white/40 text-brand-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/5 transition-all duration-300 hover:scale-[1.03] active:scale-95 w-full sm:w-auto"
            >
              <FileText size={14} />
              Download CV
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex items-center gap-5 mt-12 border-t border-white/5 pt-8 w-full max-w-sm"
          >
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-gray-400 hover:text-brand-white transition-colors duration-300"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-gray-400 hover:text-brand-white transition-colors duration-300"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <span className="h-4 w-[1px] bg-white/10" />
            <span className="font-mono text-[10px] text-brand-gray-500 uppercase tracking-widest">
              Let's connect
            </span>
          </motion.div>
        </div>

        {/* Right Column: Hero Photo (Grayscale to Color with Tilt Card) */}
        <div className="md:col-span-5 flex justify-center order-1 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-[340px]"
          >
            <TiltCard className="p-3 rounded-3xl glass-panel glow-border-white-hover">
              <div className="relative group overflow-hidden rounded-2xl bg-brand-gray-950">
                {/* Image slot for Personal Profile Headshot */}
                <ImageSlot
                  storageKey="profile_photo"
                  label="My Portrait"
                  aspectRatioClass="aspect-[4/5]"
                  defaultPlaceholderType="profile"
                />

                {/* Status Badge overlay */}
                <div className="absolute bottom-4 left-4 z-10 font-mono text-[9px] tracking-wider uppercase px-3 py-1 bg-black/80 border border-white/10 text-brand-white rounded-lg">
                  Status: Active Builder
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Down arrow scroll helper */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <motion.a
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="p-2 rounded-full border border-white/5 hover:border-white/15 bg-brand-black/40 backdrop-blur text-brand-gray-400 hover:text-brand-white transition-colors"
          title="Scroll Down"
        >
          <ArrowDown size={14} />
        </motion.a>
      </div>
    </section>
  );
};
