import React from 'react';

import Lanyard from '../components/Lanyard';
import SpotlightCard from '../components/SpotlightCard';
import { GraduationCap, Code, Brain, Zap } from 'lucide-react';

const interests = [
  {
    title: 'AI Agents & Automation',
    desc: 'Building autonomous systems with LangChain, CrewAI, and custom tool-calling pipelines to automate complex workflows.',
    icon: <Brain size={17} className="text-accent" />,
  },
  {
    title: 'Full Stack Web Development',
    desc: 'Crafting end-to-end web applications with React, Node.js, Express, and MongoDB — optimised for speed and usability.',
    icon: <Code size={17} className="text-accent-cyan" />,
  },
  {
    title: 'Data Analytics & Visualisation',
    desc: 'Turning raw datasets into actionable insights using Python, SQL, Pandas, and Power BI interactive dashboards.',
    icon: <Zap size={17} className="text-accent-purple" />,
  },
  {
    title: 'Open Source & Learning',
    desc: 'Constantly experimenting with new frameworks, contributing projects to GitHub, and participating in hackathons.',
    icon: <GraduationCap size={17} className="text-accent-cyan" />,
  },
];

export const About: React.FC = () => (
  <section id="about" className="relative py-24 w-full overflow-hidden">
    <div className="w-[90%] max-w-6xl mx-auto z-10 relative">

      {/* Heading */}
      <div className="text-left mb-16 space-y-2">
        <p className="text-xs font-mono text-accent uppercase tracking-widest">// ABOUT ME</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Graduate Engineer <span className="text-accent-cyan">'26</span></h2>
        <p className="text-sm text-zinc-400 max-w-xl">
          Computer Engineering graduate passionate about building intelligent systems, solving real problems, and growing as an engineer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6 text-left">

          {/* Bio Card */}
          <SpotlightCard className="p-6" spotlightColor="rgba(170,59,255,0.07)">
            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
              <p>
                I'm <strong className="text-white">Aditya Rajkumar Bhiste</strong>, a Computer Engineering graduate (Class of 2026) from
                ICEM, Pune — Savitribai Phule Pune University — with an aggregate CGPA of 7.92 (4th Year SGPA: 8.82).
              </p>
              <p>
                I enjoy building <strong className="text-white">intelligent, scalable, and user-focused technology</strong> —
                from AI-powered applications and full-stack web platforms to data-driven solutions.
                I have practical hands-on experience with <strong className="text-white">Python, SQL, REST APIs, and Power BI</strong>,
                and have built and deployed two end-to-end production-grade applications.
              </p>
              <p>
                I interned as a Full Stack Developer, gaining real exposure to structured workflows, API design,
                and database management. I'm a strong communicator who thrives on continuous learning,
                collaboration, and contributing to impactful projects. Currently <strong className="text-white">actively looking
                for opportunities</strong> to contribute, learn, and grow as an engineer.
              </p>
            </div>
          </SpotlightCard>

          {/* Education Snapshot */}
          <div className="border-l-2 border-accent/30 pl-5 space-y-1">
            <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Education</h4>
            <p className="text-sm font-semibold text-white">B.E. Computer Engineering</p>
            <p className="text-xs text-zinc-400">ICEM, Pune · Savitribai Phule Pune University</p>
            <p className="text-xs text-zinc-400">2022 – 2026 · <span className="text-emerald-400 font-semibold">Graduated ✓</span></p>
            <p className="text-xs font-mono text-accent-purple">Aggregate CGPA: 7.92 / 10.0 (4th Year: 8.82)</p>
          </div>

          {/* Focus Areas Grid */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">What I'm building & learning</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interests.map((item) => (
                <SpotlightCard key={item.title} className="p-4" spotlightColor="rgba(0,240,255,0.05)">
                  <div className="flex gap-3 items-start">
                    <div className="p-2 rounded-lg bg-zinc-950/60 border border-white/5 shrink-0">
                      {item.icon}
                    </div>
                    <div className="text-left space-y-1">
                      <h4 className="text-xs font-semibold text-white uppercase tracking-wide font-mono">{item.title}</h4>
                      <p className="text-[11px] text-zinc-400 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Lanyard */}
        <div className="lg:col-span-5 flex justify-center items-center h-[500px] sm:h-[600px] lg:h-auto">
          <div className="relative w-full h-full flex justify-center items-center">
            <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-accent/20 filter blur-3xl pointer-events-none" />
            <Lanyard position={[0, 0, 20]} frontImage="/profile.jpg" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
