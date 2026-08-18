import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import TechConstellation from '../components/TechConstellation';
import { Monitor, Server, Database, BrainCircuit, Wrench } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

interface Category {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
}

const categories: Category[] = [
  {
    title: 'Languages & Query',
    icon: <Wrench size={18} className="text-cyan-400" />,
    color: 'rgba(6,182,212,0.12)',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL (MySQL)', level: 85 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'C++', level: 75 },
    ],
  },
  {
    title: 'Data & BI',
    icon: <BrainCircuit size={18} className="text-purple-400" />,
    color: 'rgba(168,85,247,0.12)',
    skills: [
      { name: 'Power BI', level: 85 },
      { name: 'Pandas', level: 80 },
      { name: 'NumPy', level: 80 },
      { name: 'Matplotlib / Seaborn', level: 75 },
    ],
  },
  {
    title: 'Web & APIs',
    icon: <Monitor size={18} className="text-emerald-400" />,
    color: 'rgba(16,185,129,0.12)',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'FastAPI / Django', level: 85 },
      { name: 'REST APIs & JWT', level: 82 },
      { name: 'AngularJS', level: 70 },
    ],
  },
  {
    title: 'Databases',
    icon: <Database size={18} className="text-amber-400" />,
    color: 'rgba(245,158,11,0.12)',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: <Server size={18} className="text-blue-400" />,
    color: 'rgba(59,130,246,0.12)',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'MS Office 365', level: 85 },
      { name: 'Slack', level: 80 },
    ],
  },
];

export const Skills: React.FC = () => (
  <section id="skills" className="relative py-16 sm:py-24 w-full overflow-hidden">
    <div className="w-[92%] sm:w-[90%] max-w-6xl mx-auto z-10 relative space-y-12 sm:space-y-16">
      
      {/* ── Heading ── */}
      <div className="text-left space-y-2">
        <p className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-widest">// TECHNOLOGY ECOSYSTEM</p>
        <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
          Engineering Stack & 3D Constellation
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
          An interactive 3D constellation and continuous orbit stream of technologies, frameworks, databases, and BI tools used across my production builds.
        </p>
      </div>

      {/* ── 3D Constellation + Logo Loop Stream ── */}
      <TechConstellation />

      {/* ── Detailed Skill Metrics Breakdown ── */}
      <div className="space-y-6 pt-4">
        <div className="text-left">
          <p className="text-[11px] sm:text-xs font-mono text-zinc-500 uppercase tracking-widest">// DETAILED PROFICIENCY</p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Competency Breakdown</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <SpotlightCard className="p-5 sm:p-6 h-full flex flex-col" spotlightColor={cat.color}>
                {/* Header */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-3 mb-5">
                  <div className="p-2 rounded-xl bg-zinc-950/70 border border-white/5">{cat.icon}</div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">{cat.title}</h4>
                </div>

                {/* Skills */}
                <div className="space-y-4 flex-1">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5 text-left">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-zinc-300">{skill.name}</span>
                        <span className="text-zinc-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-accent via-accent-purple to-accent-cyan rounded-full shadow-[0_0_8px_rgba(0,240,255,0.4)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 text-[9px] font-mono text-zinc-500 uppercase tracking-widest text-left">
                  VERIFIED · ACTIVE USE
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Skills;
