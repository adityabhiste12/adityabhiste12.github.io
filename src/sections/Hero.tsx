import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import { Magnetic } from '../components/Magnetic';
import { ArrowRight, ChevronRight, Download, Sparkles, Terminal } from 'lucide-react';

const roles = ['Computer Engineering Graduate', 'Building Intelligent Systems', 'Full Stack Developer', 'AI & Data Enthusiast', 'Problem Solver'];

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
      }, 40);
    } else {
      timer = window.setTimeout(() => {
        setTypedText(currentRole.substring(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 90);
    }
    if (!isDeleting && charIdx === currentRole.length) {
      timer = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setRoleIdx((r) => (r + 1) % roles.length);
    }
    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">

        {/* ── Left Column ── */}
        <div className="lg:col-span-7 text-left space-y-6">

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">
              Class of 2026 · Computer Engineering Graduate · Open to Opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-zinc-500 font-mono text-xs tracking-widest uppercase"
            >
              Hello, I'm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Aditya <br />
              <span className="bg-gradient-to-r from-accent via-accent-purple to-accent-cyan bg-clip-text text-transparent">
                Bhiste.
              </span>
            </motion.h1>

            {/* Typing Role */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-zinc-400 font-mono text-sm tracking-wide"
            >
              <span className="text-zinc-600">$&nbsp;</span>
              <span className="text-accent-cyan">{typedText}</span>
              <span className="animate-pulse text-accent">|</span>
            </motion.p>
          </div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-zinc-400 text-sm max-w-lg leading-relaxed"
          >
            A freshly graduated Computer Engineering engineer passionate about building intelligent,
            scalable systems — from AI-powered applications and full-stack platforms to data-driven
            solutions. Eager to contribute, learn, and grow through real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <Magnetic>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group flex items-center gap-2 bg-white text-black font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                View Projects
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group flex items-center gap-2 border border-accent/40 bg-accent/10 text-accent-purple font-mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-accent/20 transition-all hover:shadow-[0_0_15px_rgba(170,59,255,0.3)]"
              >
                Contact Me
                <ChevronRight size={13} />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="/Aditya_Bhiste_Resume.pdf"
                download="Aditya_Bhiste_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 border border-white/10 bg-zinc-900/30 backdrop-blur-sm text-zinc-300 font-mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:border-white/20 hover:text-white transition-all cursor-pointer"
              >
                <Download size={12} />
                Resume
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* ── Right Column: Terminal ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 w-full"
        >
          <SpotlightCard className="w-full p-1" spotlightColor="rgba(0, 240, 255, 0.10)">
            <div className="bg-black/90 rounded-2xl p-5 border border-white/5 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="text-[10px] font-mono text-zinc-500 ml-2">aditya@portfolio:~</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-500">
                  <Terminal size={11} />
                  <span className="text-[8px] font-mono">BASH</span>
                </div>
              </div>

              {/* Terminal content */}
              <div className="space-y-2 font-mono text-[11px] text-left leading-normal h-60 overflow-y-auto no-scrollbar">
                <div className="flex gap-2"><span className="text-zinc-600">$</span><span className="text-zinc-300">whoami</span></div>
                <div className="pl-4 text-zinc-400">Aditya Rajkumar Bhiste</div>

                <div className="flex gap-2"><span className="text-zinc-600">$</span><span className="text-accent-cyan">cat student.json</span></div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-[10px] text-zinc-300 space-y-1">
                  <p className="text-accent-purple">{'{'}</p>
                  <p className="pl-4">"college": "ICEM, Pune (SPPU)",</p>
                  <p className="pl-4">"degree": "B.E. Computer Engineering",</p>
                  <p className="pl-4">"graduated": 2026,</p>
                  <p className="pl-4">"cgpa": 7.92,</p>
                  <p className="pl-4">"open_to": ["Graduate Engineer", "Full Stack Dev", "Data Analyst"],</p>
                  <p className="pl-4">"status": "actively_seeking_opportunities"</p>
                  <p className="text-accent-purple">{'}'}</p>
                </div>

                <div className="flex gap-2"><span className="text-zinc-600">$</span><span className="text-zinc-300">ls projects/</span></div>
                <div className="pl-4 space-y-0.5 text-zinc-400">
                  <p><span className="text-amber-400">RetailIQ/</span></p>
                  <p><span className="text-accent-purple">Signify.AI/</span></p>
                  <p><span className="text-emerald-400">Portfolio/</span></p>
                </div>

                <div className="flex gap-2 items-center">
                  <span className="text-zinc-600">$</span>
                  <span className="text-zinc-300 animate-pulse">_</span>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-3">
                <div className="text-center bg-white/2 px-3 py-2 rounded-lg border border-white/5">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">CGPA</p>
                  <p className="text-sm font-semibold text-white font-mono mt-0.5">7.92</p>
                </div>
                <div className="text-center bg-white/2 px-3 py-2 rounded-lg border border-white/5">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">PROJECTS</p>
                  <p className="text-sm font-semibold text-accent-cyan font-mono mt-0.5">3</p>
                </div>
                <div className="text-center bg-white/2 px-3 py-2 rounded-lg border border-white/5">
                  <p className="text-[9px] font-mono text-zinc-500 uppercase">YEAR</p>
                  <p className="text-sm font-semibold text-accent-purple font-mono mt-0.5">2026</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Floating decorations */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ y: [0, -15, 0], x: [0, 8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[20%] right-[12%] opacity-15 text-accent">
          <Sparkles size={28} className="animate-pulse" />
        </motion.div>
        <motion.div animate={{ y: [0, 12, 0], x: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-[25%] left-[8%] opacity-10 text-accent-cyan">
          <Terminal size={32} />
        </motion.div>
      </div>
    </section>
  );
};
