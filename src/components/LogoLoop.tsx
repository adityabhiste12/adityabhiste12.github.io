import React from 'react';
import { motion } from 'framer-motion';

export interface TechItem {
  name: string;
  category: 'Languages' | 'Data/BI' | 'Web/APIs' | 'Databases' | 'Tools';
  color: string;
  borderGlow: string;
  iconLetter: string;
  proficiency: string;
}

export const resumeTechList: TechItem[] = [
  // Languages
  { name: 'Python', category: 'Languages', color: 'text-yellow-400', borderGlow: 'rgba(250, 204, 21, 0.25)', iconLetter: 'Py', proficiency: 'Advanced' },
  { name: 'SQL (MySQL)', category: 'Languages', color: 'text-cyan-400', borderGlow: 'rgba(6, 182, 212, 0.25)', iconLetter: 'SQL', proficiency: 'Advanced' },
  { name: 'HTML5', category: 'Languages', color: 'text-orange-500', borderGlow: 'rgba(249, 115, 22, 0.25)', iconLetter: 'H5', proficiency: 'Expert' },
  { name: 'C++', category: 'Languages', color: 'text-blue-400', borderGlow: 'rgba(96, 165, 250, 0.25)', iconLetter: 'C++', proficiency: 'Intermediate' },
  
  // Data & BI
  { name: 'Power BI', category: 'Data/BI', color: 'text-amber-400', borderGlow: 'rgba(245, 158, 11, 0.25)', iconLetter: 'PBI', proficiency: 'Advanced' },
  { name: 'Pandas', category: 'Data/BI', color: 'text-indigo-400', borderGlow: 'rgba(129, 140, 248, 0.25)', iconLetter: 'Pd', proficiency: 'Advanced' },
  { name: 'NumPy', category: 'Data/BI', color: 'text-sky-400', borderGlow: 'rgba(56, 189, 248, 0.25)', iconLetter: 'Np', proficiency: 'Advanced' },
  { name: 'Matplotlib', category: 'Data/BI', color: 'text-teal-400', borderGlow: 'rgba(45, 212, 191, 0.25)', iconLetter: 'Mpl', proficiency: 'Intermediate' },
  { name: 'Seaborn', category: 'Data/BI', color: 'text-emerald-400', borderGlow: 'rgba(52, 211, 153, 0.25)', iconLetter: 'Sbn', proficiency: 'Intermediate' },

  // Web & APIs
  { name: 'React.js', category: 'Web/APIs', color: 'text-cyan-300', borderGlow: 'rgba(34, 211, 238, 0.3)', iconLetter: '⚛', proficiency: 'Advanced' },
  { name: 'FastAPI', category: 'Web/APIs', color: 'text-emerald-400', borderGlow: 'rgba(16, 185, 129, 0.3)', iconLetter: '⚡', proficiency: 'Advanced' },
  { name: 'Django', category: 'Web/APIs', color: 'text-green-500', borderGlow: 'rgba(34, 197, 94, 0.25)', iconLetter: 'Dj', proficiency: 'Advanced' },
  { name: 'REST APIs', category: 'Web/APIs', color: 'text-purple-400', borderGlow: 'rgba(192, 132, 252, 0.25)', iconLetter: 'API', proficiency: 'Advanced' },
  { name: 'JWT Auth', category: 'Web/APIs', color: 'text-pink-400', borderGlow: 'rgba(244, 114, 182, 0.25)', iconLetter: 'JWT', proficiency: 'Intermediate' },
  { name: 'AngularJS', category: 'Web/APIs', color: 'text-red-500', borderGlow: 'rgba(239, 68, 68, 0.25)', iconLetter: 'Ng', proficiency: 'Intermediate' },

  // Databases
  { name: 'MySQL', category: 'Databases', color: 'text-blue-400', borderGlow: 'rgba(96, 165, 250, 0.25)', iconLetter: 'My', proficiency: 'Advanced' },
  { name: 'MongoDB', category: 'Databases', color: 'text-green-400', borderGlow: 'rgba(74, 222, 128, 0.25)', iconLetter: 'Mg', proficiency: 'Intermediate' },

  // Tools
  { name: 'Git & GitHub', category: 'Tools', color: 'text-orange-400', borderGlow: 'rgba(251, 146, 60, 0.25)', iconLetter: 'Git', proficiency: 'Advanced' },
  { name: 'VS Code', category: 'Tools', color: 'text-blue-500', borderGlow: 'rgba(59, 130, 246, 0.25)', iconLetter: 'VSC', proficiency: 'Expert' },
  { name: 'Slack', category: 'Tools', color: 'text-fuchsia-400', borderGlow: 'rgba(232, 121, 249, 0.25)', iconLetter: '#', proficiency: 'Advanced' },
];

interface LogoLoopProps {
  items?: TechItem[];
  speed?: number; // seconds for full loop
  direction?: 'left' | 'right';
  className?: string;
  onSelectTech?: (tech: TechItem) => void;
}

export const LogoLoop: React.FC<LogoLoopProps> = ({
  items = resumeTechList,
  speed = 32,
  direction = 'left',
  className = '',
  onSelectTech,
}) => {
  // Duplicate array for seamless infinite looping
  const displayItems = [...items, ...items, ...items];

  return (
    <div className={`relative w-full overflow-hidden py-3 select-none ${className}`}>
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#080b10] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#080b10] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex items-center gap-3 sm:gap-4 w-max cursor-pointer"
        animate={{
          x: direction === 'left' ? ['0%', '-33.33%'] : ['-33.33%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {displayItems.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            onClick={() => onSelectTech?.(tech)}
            data-cursor="target"
            className="group flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-xl bg-zinc-950/70 border border-white/10 hover:border-white/25 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 shrink-0"
            style={{
              boxShadow: `0 0 15px ${tech.borderGlow}`,
            }}
          >
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-md bg-white/5 font-mono text-[10px] font-bold ${tech.color} border border-white/10`}
            >
              {tech.iconLetter}
            </span>
            <div className="text-left">
              <span className="text-xs font-semibold text-white tracking-wide block">
                {tech.name}
              </span>
              <span className="text-[9px] font-mono text-zinc-400 block -mt-0.5">
                {tech.category}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoLoop;
