import React from 'react';
import SpotlightCard from '../components/SpotlightCard';
import { GraduationCap, Code, Brain, Zap, Terminal, Award, BookOpen } from 'lucide-react';

const interests = [
  {
    title: 'AI Systems & Machine Learning',
    desc: 'Building intelligent workflows, computer vision pipelines (OpenCV, MediaPipe), and predictive ensemble models.',
    icon: <Brain size={17} className="text-accent" />,
  },
  {
    title: 'Full Stack Platforms',
    desc: 'Crafting responsive web applications with React, FastAPI, Django, and Node.js — architected for high throughput and security.',
    icon: <Code size={17} className="text-accent-cyan" />,
  },
  {
    title: 'Data Analytics & Power BI',
    desc: 'Transforming raw transactional datasets into clear executive dashboards using Python, Pandas, SQL, and Power BI.',
    icon: <Zap size={17} className="text-accent-purple" />,
  },
  {
    title: 'Software Engineering Best Practices',
    desc: 'Applying modular architecture, Git version control, JWT authentication, and structured error handling in team workflows.',
    icon: <GraduationCap size={17} className="text-emerald-400" />,
  },
];

export const About: React.FC = () => (
  <section id="about" className="relative py-16 sm:py-24 w-full overflow-hidden">
    <div className="w-[92%] sm:w-[90%] max-w-6xl mx-auto z-10 relative">
      
      {/* Heading */}
      <div className="text-left mb-10 sm:mb-16 space-y-2">
        <p className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-widest">// ABOUT ME</p>
        <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
          Graduate Engineer <span className="text-accent-cyan">'26</span>
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
          Computer Engineering graduate passionate about building intelligent systems, solving real-world challenges, and continuous engineering growth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
        
        {/* Left Column: Detailed Bio & Education */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
          {/* Bio Spotlight Card */}
          <SpotlightCard className="p-5 sm:p-6" spotlightColor="rgba(170,59,255,0.08)">
            <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
              <p>
                I'm <strong className="text-white font-semibold">Aditya Rajkumar Bhiste</strong>, a Computer Engineering graduate (Class of 2026) from
                ICEM, Pune — Savitribai Phule Pune University — with an aggregate CGPA of <span className="text-accent-cyan font-semibold">7.92</span> and 4th Year SGPA of <span className="text-accent-purple font-semibold">8.82</span>.
              </p>
              <p>
                I specialize in <strong className="text-white font-semibold">intelligent, scalable full-stack applications and data systems</strong>. My toolkit covers Python, SQL, React.js, FastAPI, Django, and Power BI. I have engineered and deployed real-world solutions including <strong className="text-amber-400">RetailIQ</strong> (ML demand forecasting platform) and <strong className="text-accent-purple">Signify.AI</strong> (real-time computer vision gesture translator).
              </p>
              <p>
                During my internship as a Full Stack Developer at Skills IT Academy, I delivered end-to-end features across the SDLC with REST APIs, database design, and Git collaboration. Currently <strong className="text-emerald-400 font-semibold">actively seeking opportunities</strong> to build impactful systems and grow with a forward-thinking engineering team.
              </p>
            </div>
          </SpotlightCard>

          {/* Education Snapshot */}
          <div className="border-l-2 border-accent/40 pl-4 sm:pl-5 space-y-1 bg-zinc-950/40 p-3.5 rounded-r-xl border-y border-r border-white/5">
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-accent" />
              <h4 className="text-[10px] sm:text-xs font-mono text-zinc-400 uppercase tracking-widest">Academic Credentials</h4>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white">Bachelor of Engineering in Computer Engineering</p>
            <p className="text-xs text-zinc-400">ICEM, Pune · Savitribai Phule Pune University (SPPU)</p>
            <p className="text-xs text-zinc-400">2022 – 2026 · <span className="text-emerald-400 font-semibold">Graduated ✓</span></p>
            <p className="text-xs font-mono text-accent-purple font-medium">Cumulative CGPA: 7.92 / 10.0 (Final Year SGPA: 8.82)</p>
          </div>

          {/* Focus Domains Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase font-mono tracking-wider">Engineering Focus Areas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {interests.map((item) => (
                <SpotlightCard key={item.title} className="p-3.5" spotlightColor="rgba(0,240,255,0.06)">
                  <div className="flex gap-3 items-start">
                    <div className="p-2 rounded-lg bg-zinc-950/70 border border-white/5 shrink-0">
                      {item.icon}
                    </div>
                    <div className="text-left space-y-1">
                      <h4 className="text-[11px] sm:text-xs font-semibold text-white uppercase tracking-wide font-mono">{item.title}</h4>
                      <p className="text-[10.5px] sm:text-[11px] text-zinc-400 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Profile Console / Terminal */}
        <div className="lg:col-span-5 w-full space-y-5">
          <SpotlightCard className="p-1" spotlightColor="rgba(0, 240, 255, 0.12)">
            <div className="bg-black/95 rounded-2xl p-4 sm:p-5 border border-white/10 space-y-3.5 text-left">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="text-[10px] font-mono text-zinc-400 ml-2">aditya@portfolio:~</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-500">
                  <Terminal size={12} />
                  <span className="text-[9px] font-mono">BASH</span>
                </div>
              </div>

              {/* Terminal Code Log */}
              <div className="space-y-2.5 font-mono text-[10.5px] sm:text-[11px] text-left leading-relaxed max-h-72 overflow-y-auto no-scrollbar">
                <div className="flex gap-2">
                  <span className="text-zinc-600">$</span>
                  <span className="text-zinc-300">cat profile.json</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-[9.5px] sm:text-[10px] text-zinc-300 space-y-1">
                  <p className="text-accent-purple">{'{'}</p>
                  <p className="pl-3">"name": "Aditya Rajkumar Bhiste",</p>
                  <p className="pl-3">"degree": "B.E. Computer Engineering",</p>
                  <p className="pl-3">"college": "ICEM, Pune (SPPU)",</p>
                  <p className="pl-3">"graduated": 2026,</p>
                  <p className="pl-3">"cgpa": 7.92,</p>
                  <p className="pl-3">"sgpa_4th_year": 8.82,</p>
                  <p className="pl-3">"roles_targeted": [</p>
                  <p className="pl-6">"Graduate Engineer",</p>
                  <p className="pl-6">"Full Stack Developer",</p>
                  <p className="pl-6">"Data / BI Analyst"</p>
                  <p className="pl-3">],</p>
                  <p className="pl-3">"status": "actively_seeking_opportunities"</p>
                  <p className="text-accent-purple">{'}'}</p>
                </div>

                <div className="flex gap-2">
                  <span className="text-zinc-600">$</span>
                  <span className="text-accent-cyan">verify-competencies --all</span>
                </div>
                <div className="pl-3 space-y-1 text-zinc-400 text-[10px]">
                  <p className="text-emerald-400">✓ Full Stack SDLC (FastAPI, React, Django)</p>
                  <p className="text-cyan-400">✓ Machine Learning (TensorFlow, XGBoost, OpenCV)</p>
                  <p className="text-amber-400">✓ Data Analytics & Dashboards (Power BI, Pandas)</p>
                </div>

                <div className="flex gap-2 items-center">
                  <span className="text-zinc-600">$</span>
                  <span className="text-zinc-200 animate-pulse">_</span>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                <div className="text-center bg-white/5 p-2 rounded-lg border border-white/5">
                  <p className="text-[8px] font-mono text-zinc-400 uppercase">CGPA</p>
                  <p className="text-xs font-semibold text-white font-mono mt-0.5">7.92</p>
                </div>
                <div className="text-center bg-white/5 p-2 rounded-lg border border-white/5">
                  <p className="text-[8px] font-mono text-zinc-400 uppercase">4TH YR SGPA</p>
                  <p className="text-xs font-semibold text-accent-cyan font-mono mt-0.5">8.82</p>
                </div>
                <div className="text-center bg-white/5 p-2 rounded-lg border border-white/5">
                  <p className="text-[8px] font-mono text-zinc-400 uppercase">YEAR</p>
                  <p className="text-xs font-semibold text-accent-purple font-mono mt-0.5">2026</p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Quick Certification Ribbon */}
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-white/10 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
              <Award size={18} />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-mono text-zinc-400 uppercase">Certified Credentials</p>
              <p className="text-xs text-white font-medium">Cisco Networking Academy & Infosys Springboard</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default About;
