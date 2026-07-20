import React from 'react';
import { 
  Atom, 
  Terminal, 
  Database, 
  Flame, 
  BarChart2, 
  Wind, 
  GitBranch, 
  Cpu,
  Layers,
  Container
} from 'lucide-react';

interface OrbitIcon {
  name: string;
  icon: React.ReactNode;
  angle: number; // initial position in degrees
  color: string;
}

export const OrbitingIcons: React.FC = () => {
  // Radius values for the rings
  const r1 = 110;
  const r2 = 200;
  const r3 = 290;

  const innerRing: OrbitIcon[] = [
    { name: 'React', icon: <Atom size={18} />, angle: 0, color: 'text-cyan-400 group-hover:text-cyan-300' },
    { name: 'Git', icon: <GitBranch size={18} />, angle: 120, color: 'text-orange-500 group-hover:text-orange-400' },
    { name: 'Tailwind', icon: <Wind size={18} />, angle: 240, color: 'text-sky-400 group-hover:text-sky-300' },
  ];

  const middleRing: OrbitIcon[] = [
    { name: 'Node.js', icon: <Terminal size={18} />, angle: 0, color: 'text-emerald-500 group-hover:text-emerald-400' },
    { name: 'SQL', icon: <Database size={18} />, angle: 90, color: 'text-blue-400 group-hover:text-blue-300' },
    { name: 'Docker', icon: <Container size={18} />, angle: 180, color: 'text-cyan-500 group-hover:text-cyan-400' },
    { name: 'Firebase', icon: <Flame size={18} />, angle: 270, color: 'text-amber-500 group-hover:text-amber-400' },
  ];

  const outerRing: OrbitIcon[] = [
    { name: 'Python', icon: <Layers size={18} />, angle: 30, color: 'text-yellow-400 group-hover:text-yellow-300' },
    { name: 'MongoDB', icon: <Database size={18} />, angle: 150, color: 'text-green-500 group-hover:text-green-400' },
    { name: 'Power BI', icon: <BarChart2 size={18} />, angle: 270, color: 'text-yellow-600 group-hover:text-yellow-500' },
  ];

  return (
    <div className="relative flex items-center justify-center h-[650px] w-full max-w-[650px] mx-auto overflow-hidden [perspective:1000px]">
      {/* 3D tilt perspective wrapper */}
      <div className="relative flex items-center justify-center w-full h-full [transform:rotateX(60deg)_rotateY(-15deg)] transform-gpu select-none">
        
        {/* Core Node */}
        <div className="absolute z-30 flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-accent bg-[#07070d]/90 shadow-[0_0_50px_rgba(170,59,255,0.7)] [transform:rotateX(-60deg)_rotateY(15deg)] group transition-all duration-500 hover:scale-110">
          <div className="absolute inset-0.5 rounded-full border border-dashed border-accent-cyan/40 animate-spin-slow" />
          <Cpu className="text-accent animate-pulse w-8 h-8" />
          <span className="text-[9px] font-mono text-accent-cyan font-bold tracking-widest mt-1">CORE</span>
        </div>

        {/* Ring 1 (Inner) */}
        <div 
          className="absolute w-[220px] h-[220px] rounded-full border border-dashed border-white/5 animate-spin-slow" 
          style={{ animationDuration: '30s' }}
        >
          {innerRing.map((item) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * r1;
            const y = Math.sin(rad) * r1;

            return (
              <div
                key={item.name}
                className="absolute flex items-center justify-center w-10 h-10 -ml-5 -mt-5 rounded-full bg-zinc-950/80 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer group hover:border-accent hover:shadow-[0_0_20px_rgba(170,59,255,0.4)] transition-all duration-300"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
              >
                <div className="[transform:rotateX(-60deg)_rotateY(15deg)] flex flex-col items-center">
                  <span className={`${item.color} transition-colors duration-300`}>
                    {item.icon}
                  </span>
                  <span className="absolute -bottom-6 text-[8px] font-mono text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap bg-black/90 px-1 py-0.5 rounded border border-white/5">
                    {item.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ring 2 (Middle) */}
        <div 
          className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-white/5 animate-spin-reverse"
          style={{ animationDuration: '45s' }}
        >
          {middleRing.map((item) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * r2;
            const y = Math.sin(rad) * r2;

            return (
              <div
                key={item.name}
                className="absolute flex items-center justify-center w-10 h-10 -ml-5 -mt-5 rounded-full bg-zinc-950/80 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer group hover:border-accent-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
              >
                <div className="[transform:rotateX(-60deg)_rotateY(15deg)] flex flex-col items-center">
                  <span className={`${item.color} transition-colors duration-300`}>
                    {item.icon}
                  </span>
                  <span className="absolute -bottom-6 text-[8px] font-mono text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap bg-black/90 px-1 py-0.5 rounded border border-white/5">
                    {item.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ring 3 (Outer) */}
        <div 
          className="absolute w-[580px] h-[580px] rounded-full border border-dashed border-white/5 animate-spin-slow"
          style={{ animationDuration: '60s' }}
        >
          {outerRing.map((item) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * r3;
            const y = Math.sin(rad) * r3;

            return (
              <div
                key={item.name}
                className="absolute flex items-center justify-center w-10 h-10 -ml-5 -mt-5 rounded-full bg-zinc-950/80 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer group hover:border-accent-purple hover:shadow-[0_0_20px_rgba(185,103,255,0.4)] transition-all duration-300"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
              >
                <div className="[transform:rotateX(-60deg)_rotateY(15deg)] flex flex-col items-center">
                  <span className={`${item.color} transition-colors duration-300`}>
                    {item.icon}
                  </span>
                  <span className="absolute -bottom-6 text-[8px] font-mono text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap bg-black/90 px-1 py-0.5 rounded border border-white/5">
                    {item.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
