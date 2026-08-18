import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import { Briefcase, GraduationCap, CheckCircle } from 'lucide-react';

interface TimelineItem {
  type: 'work' | 'education' | 'achievement' | 'certification';
  title: string;
  subtitle: string;
  date: string;
  bullets: string[];
  icon: React.ReactNode;
  color: string;
}

const timelineData: TimelineItem[] = [
  {
    type: 'work',
    title: 'Full Stack Development Intern',
    subtitle: 'Skills IT Academy, Pune',
    date: 'Dec 2024 - Feb 2025',
    bullets: [
      'Developed web applications using Django, AngularJS, MySQL, and MongoDB across the full SDLC — from requirements gathering through testing and deployment.',
      'Designed REST APIs with structured error handling; collaborated via Git with code review and modular development practices in a team environment.'
    ],
    icon: <Briefcase size={16} />,
    color: 'rgba(0, 240, 255, 0.12)'
  },
  {
    type: 'certification',
    title: 'Certifications',
    subtitle: 'Cisco Networking Academy & Infosys',
    date: '2024 - 2026',
    bullets: [
      'Data Analytics Essentials — Cisco Networking Academy (May 2026)',
      'Frontend Development — Infosys Springboard (Apr 2024)',
      'Full Stack Development Internship — Skills IT Academy (Feb 2025)'
    ],
    icon: <CheckCircle size={16} />,
    color: 'rgba(236, 72, 153, 0.12)'
  },
  {
    type: 'education',
    title: 'B.E. Computer Engineering',
    subtitle: 'ICEM, Pune (SPPU)',
    date: '2022 - 2026',
    bullets: [
      'Currently pursuing final year of Bachelor of Engineering in Computer Engineering.',
      'Maintained strong academic performance with an aggregate CGPA of 7.92 / 10.0 (4th Year SGPA: 8.82).',
      'Active participant in technical projects and continuous learning.'
    ],
    icon: <GraduationCap size={16} />,
    color: 'rgba(245, 158, 11, 0.12)'
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-16 sm:py-24 w-full overflow-hidden">
      <div className="w-[92%] sm:w-[90%] max-w-4xl mx-auto z-10 relative">
        {/* Heading */}
        <div className="text-left mb-12 sm:mb-20 space-y-2">
          <p className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-widest">// DECRYPTING MILESTONES...</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Timeline & Experience
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
            My educational progression, hackathon landmarks, industry internships, and certified skill evaluations.
          </p>
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative border-l border-zinc-800 ml-3 sm:ml-6 space-y-8 sm:space-y-12">
          {timelineData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Bullet Node Icon */}
              <div 
                className="absolute left-0 top-1.5 -translate-x-1/2 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 shadow-[0_0_15px_rgba(0,0,0,0.8)] z-10 hover:border-accent hover:text-white transition-colors duration-300"
                style={{
                  boxShadow: `0 0 20px ${item.color.replace('0.12', '0.2')}`
                }}
              >
                {item.icon}
              </div>

              {/* Timeline Card */}
              <SpotlightCard className="p-4 sm:p-6 border-white/5 text-left" spotlightColor={item.color}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4">
                  <div>
                    <span className="text-[9px] sm:text-[10px] font-mono text-accent-cyan uppercase tracking-widest bg-cyan-950/20 border border-cyan-500/10 px-2 py-0.5 rounded">
                      {item.type}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white tracking-wide mt-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-zinc-500 font-semibold bg-white/2 border border-white/5 px-2.5 py-1 rounded-full whitespace-nowrap self-start sm:self-center">
                    {item.date}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2 items-start text-xs leading-relaxed text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
