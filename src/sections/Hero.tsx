import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Lanyard from '../components/Lanyard';
import { Magnetic } from '../components/Magnetic';
import { ArrowRight, ChevronRight, Download, Sparkles, Terminal } from 'lucide-react';

const roles = [
  'Computer Engineering Graduate',
  'Building Intelligent Systems',
  'Full Stack Developer',
  'AI & Data Enthusiast',
  'Problem Solver',
];

export const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIdx];
    let timer: number;
    if (isDeleting) {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.substring(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 35);
    } else {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.substring(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 75);
    }
    if (!isDeleting && charIdx === currentRole.length) {
      timer = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIdx === 0) {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((r) => (r + 1) % roles.length);
      }, 50);
    }
    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, roleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex items-center justify-center pt-16 sm:pt-24 pb-12 sm:pb-16 overflow-hidden"
    >
      <div className="w-[92%] sm:w-[90%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center z-10">
        
        {/* ── Left Column: Intro & Direct Call-to-Actions ── */}
        <div className="lg:col-span-7 text-left space-y-4 sm:space-y-6">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-md max-w-full"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] sm:text-xs font-mono text-zinc-200 uppercase tracking-wider sm:tracking-widest truncate">
              <span className="sm:hidden">2026 Grad · Computer Engineering</span>
              <span className="hidden sm:inline">Class of 2026 · Computer Engineering Graduate · Open to Opportunities</span>
            </span>
          </motion.div>

          {/* Main Title & Typing Subtitle */}
          <div className="space-y-1.5 sm:space-y-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-zinc-400 font-mono text-[11px] sm:text-xs tracking-widest uppercase"
            >
              Engineering Portfolio
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Aditya <br className="hidden xs:inline" />
              <span className="bg-gradient-to-r from-accent via-accent-purple to-accent-cyan bg-clip-text text-transparent">
                Bhiste.
              </span>
            </motion.h1>

            {/* Dynamic Typing Role */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-zinc-300 font-mono text-xs sm:text-sm tracking-wide pt-1 min-h-[24px]"
            >
              <span className="text-zinc-500">$&nbsp;</span>
              <span className="text-accent-cyan font-semibold">{typedText}</span>
              <span className="animate-pulse text-accent">|</span>
            </motion.p>
          </div>

          {/* Focused Bio */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-zinc-300 text-xs sm:text-sm max-w-lg leading-relaxed"
          >
            Computer Engineering graduate (Class of 2026, CGPA 7.92 / SGPA 8.82) passionate about architecting
            intelligent, scalable systems — combining end-to-end full-stack platforms, machine learning pipelines,
            and interactive modern web engineering.
          </motion.p>

          {/* Call To Action Buttons with Magnetic hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2"
          >
            <Magnetic>
              <a
                href="#projects"
                data-cursor="target"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex items-center justify-center gap-2 bg-white text-black font-semibold text-xs uppercase tracking-wider px-4 sm:px-5 py-3 rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] min-h-[44px] touch-target"
              >
                View Projects
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                data-cursor="target"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex items-center justify-center gap-2 border border-accent/40 bg-accent/15 text-white font-mono text-xs uppercase tracking-wider px-4 sm:px-5 py-3 rounded-full hover:bg-accent/25 transition-all hover:shadow-[0_0_20px_rgba(170,59,255,0.35)] min-h-[44px] touch-target"
              >
                Contact Me
                <ChevronRight size={13} />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="/Aditya_Bhiste_Resume.pdf"
                data-cursor="target"
                download="Aditya_Bhiste_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-2 border border-white/15 bg-zinc-900/50 backdrop-blur-md text-zinc-200 font-mono text-xs uppercase tracking-wider px-4 sm:px-5 py-3 rounded-full hover:border-white/30 hover:text-white transition-all min-h-[44px] touch-target"
              >
                <Download size={12} />
                Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="grid grid-cols-3 gap-2.5 pt-3 max-w-md border-t border-white/10"
          >
            <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-2.5 text-left">
              <span className="text-[9px] font-mono text-zinc-500 block uppercase">DEGREE</span>
              <span className="text-xs font-semibold text-white font-mono">B.E. Comp Eng</span>
            </div>
            <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-2.5 text-left">
              <span className="text-[9px] font-mono text-zinc-500 block uppercase">CGPA / SGPA</span>
              <span className="text-xs font-semibold text-accent-cyan font-mono">7.92 / 8.82</span>
            </div>
            <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-2.5 text-left">
              <span className="text-[9px] font-mono text-zinc-500 block uppercase">PROD APPS</span>
              <span className="text-xs font-semibold text-accent-purple font-mono">3 Deployed</span>
            </div>
          </motion.div>
        </div>

        {/* ── Right Column: Interactive 3D Lanyard Card ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 w-full flex flex-col items-center justify-center relative min-h-[380px] xs:min-h-[460px] sm:min-h-[540px]"
        >
          {/* Ambient graphite & violet glow */}
          <div className="absolute inset-0 m-auto w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-accent/15 filter blur-3xl pointer-events-none" />

          {/* Interactive Lanyard Component */}
          <div className="relative w-full h-full flex items-center justify-center">
            <Lanyard frontImage="/profile.jpg" />
          </div>

          {/* Interactive drag hint pill */}
          <div className="absolute bottom-2 sm:bottom-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950/80 border border-white/10 text-[9px] sm:text-[10px] font-mono text-zinc-400 backdrop-blur-md pointer-events-none shadow-lg">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-ping" />
            <span>DRAG PHYSICAL LANYARD CARD</span>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] right-[8%] opacity-15 text-accent"
        >
          <Sparkles size={26} className="animate-pulse" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0], x: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-[20%] left-[6%] opacity-10 text-accent-cyan"
        >
          <Terminal size={28} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
