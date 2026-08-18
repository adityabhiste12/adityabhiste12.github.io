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
  angle: number;
  color: string;
}

export const OrbitingIcons: React.FC = () => {
  const r1 = 110;
  const r2 = 200;
  const r3 = 290;

  const innerRing: OrbitIcon[] = [
    { name: 'React', icon: <Atom size={16} />, angle: 0, color: 'text-cyan-400' },
    { name: 'Git', icon: <GitBranch size={16} />, angle: 120, color: 'text-orange-500' },
    { name: 'Tailwind', icon: <Wind size={16} />, angle: 240, color: 'text-sky-400' },
  ];

  const middleRing: OrbitIcon[] = [
    { name: 'Node.js', icon: <Terminal size={16} />, angle: 0, color: 'text-emerald-500' },
    { name: 'MySQL', icon: <Database size={16} />, angle: 90, color: 'text-blue-400' },
    { name: 'Django', icon: <Container size={16} />, angle: 180, color: 'text-cyan-500' },
    { name: 'FastAPI', icon: <Flame size={16} />, angle: 270, color: 'text-amber-500' },
  ];

  const outerRing: OrbitIcon[] = [
    { name: 'Python', icon: <Layers size={16} />, angle: 30, color: 'text-yellow-400' },
    { name: 'MongoDB', icon: <Database size={16} />, angle: 150, color: 'text-green-500' },
    { name: 'Power BI', icon: <BarChart2 size={16} />, angle: 270, color: 'text-yellow-600' },
  ];

  const renderNode = (
    item: OrbitIcon,
    r: number,
    ringClass: string
  ) => {
    const rad = (item.angle * Math.PI) / 180;
    const x = Math.cos(rad) * r;
    const y = Math.sin(rad) * r;

    return (
      <div
        key={item.name}
        className={`absolute flex items-center justify-center -ml-7 -mt-7 rounded-full bg-zinc-950/80 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer group transition-all duration-300 w-14 h-14 ${ringClass}`}
        style={{
          left: `calc(50% + ${x}px)`,
          top: `calc(50% + ${y}px)`,
        }}
      >
        <div className="[transform:rotateX(-60deg)_rotateY(15deg)] flex flex-col items-center justify-center gap-[2px]">
          <span className={`${item.color} transition-colors duration-300`}>
            {item.icon}
          </span>
          <span className="text-[6.5px] font-mono text-zinc-200 whitespace-nowrap font-bold tracking-wide leading-none text-center">
            {item.name}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex items-center justify-center h-[380px] xs:h-[440px] sm:h-[650px] w-full max-w-[650px] mx-auto overflow-hidden [perspective:1000px]">
      <div className="relative flex items-center justify-center w-full h-full [transform:rotateX(60deg)_rotateY(-15deg)] transform-gpu select-none scale-[0.48] xs:scale-[0.58] sm:scale-90 md:scale-100">

        {/* Core Node */}
        <div className="absolute z-30 flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-accent bg-[#07070d]/90 shadow-[0_0_50px_rgba(170,59,255,0.7)] [transform:rotateX(-60deg)_rotateY(15deg)] group transition-all duration-500 hover:scale-110">
          <div className="absolute inset-0.5 rounded-full border border-dashed border-accent-cyan/40 animate-spin-slow" />
          <Cpu className="text-accent animate-pulse w-8 h-8" />
          <span className="text-[9px] font-mono text-accent-cyan font-bold tracking-widest mt-1">CORE</span>
        </div>

        {/* Ring 1 (Inner) */}
        <div
          className="absolute w-[220px] h-[220px] rounded-full border border-dashed border-white/10 animate-spin-slow"
          style={{ animationDuration: '30s' }}
        >
          {innerRing.map((item) =>
            renderNode(item, r1, 'hover:border-accent hover:shadow-[0_0_20px_rgba(170,59,255,0.4)] active:scale-110')
          )}
        </div>

        {/* Ring 2 (Middle) */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-white/10 animate-spin-reverse"
          style={{ animationDuration: '45s' }}
        >
          {middleRing.map((item) =>
            renderNode(item, r2, 'hover:border-accent-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] active:scale-110')
          )}
        </div>

        {/* Ring 3 (Outer) */}
        <div
          className="absolute w-[580px] h-[580px] rounded-full border border-dashed border-white/10 animate-spin-slow"
          style={{ animationDuration: '60s' }}
        >
          {outerRing.map((item) =>
            renderNode(item, r3, 'hover:border-accent-purple hover:shadow-[0_0_20px_rgba(185,103,255,0.4)] active:scale-110')
          )}
        </div>

      </div>
    </div>
  );
};
