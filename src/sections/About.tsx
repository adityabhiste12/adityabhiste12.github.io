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
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Aspiring Engineer</h2>
        <p className="text-sm text-zinc-400 max-w-xl">
          A final-year Computer Engineering student who loves building things that actually work.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6 text-left">

          {/* Bio Card */}
          <SpotlightCard className="p-6" spotlightColor="rgba(170,59,255,0.07)">
            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
              <p>
                I'm <strong className="text-white">Aditya Rajkumar Bhiste</strong>, a final-year Computer Engineering student at 
                ICEM, Pune (Savitribai Phule Pune University), graduating in 2026 with an aggregate CGPA of 7.92 (4th Year SGPA: 8.82).
              </p>
              <p>
                I'm an <strong className="text-white">aspiring Engineer</strong> who loves building real-world projects and also with practical experience in 
                <strong className="text-white"> SQL, Python, REST APIs, and Power BI</strong>. Built and deployed two end-to-end production-grade applications.
                Interned as a fullstack developer with hands-on exposure to structured workflows, API design, and database management.
              </p>
              <p>
                Strong communicator; comfortable explaining technical issues to both technical and non-technical audiences.
              </p>
            </div>
          </SpotlightCard>

          {/* Education Snapshot */}
          <div className="border-l-2 border-accent/30 pl-5 space-y-1">
            <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Education</h4>
            <p className="text-sm font-semibold text-white">B.E. Computer Engineering</p>
            <p className="text-xs text-zinc-400">ICEM, Pune · Savitribai Phule Pune University</p>
            <p className="text-xs text-zinc-400">2022 – 2026 (Expected)</p>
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
