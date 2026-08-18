import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import { ProjectsMenu } from '../components/ProjectMenu';
import { ExternalLink, LayoutGrid, ListFilter } from 'lucide-react';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 14, className = '' }) => (
  <svg height={size} width={size} className={className} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  accentColor: string;
  glowColor: string;
  snippet: string;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    title: 'RetailIQ',
    subtitle: 'Predictive Demand Forecasting & Stock Allocation',
    description:
      'Built an end-to-end ML pipeline integrated into a React + FastAPI platform with JWT authentication. Trained ensemble forecasting models (XGBoost, LSTM, ARIMA) achieving lower RMSE than single models. Designed a Power BI dashboard to visualise demand trends.',
    tech: ['Python', 'XGBoost', 'LSTM', 'FastAPI', 'React.js', 'Power BI'],
    github: 'https://github.com/adityabhiste',
    demo: '#',
    accentColor: 'text-amber-400',
    glowColor: 'rgba(245,158,11,0.15)',
    snippet: `model = XGBRegressor(n_estimators=300)\nmodel.fit(X_train, y_train)\nforecast = model.predict(X_future)\npd.DataFrame(forecast).to_sql('predictions', engine)`,
    icon: <ChartIcon />,
  },
  {
    title: 'Signify.AI',
    subtitle: 'Real-Time Sign Language Translator',
    description:
      'Engineered a real-time gesture recognition pipeline using OpenCV and MediaPipe for live hand-landmark extraction. Trained a TensorFlow/Keras multi-class classifier achieving 90%+ test accuracy; deployed via a scalable FastAPI async REST backend.',
    tech: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV', 'FastAPI'],
    github: 'https://github.com/adityabhiste12/Sign-translator.git',
    demo: '#',
    accentColor: 'text-accent-purple',
    glowColor: 'rgba(170,59,255,0.15)',
    snippet: `results = hands.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))\nif results.multi_hand_landmarks:\n  features = extract_normalized_landmarks(results)\n  prediction = model.predict([features])`,
    icon: <BrainIcon />,
  },
  {
    title: 'Personal Portfolio',
    subtitle: '2D + 3D Interactive Portfolio Engine',
    description:
      'A modern developer portfolio built with React 19, Vite, Tailwind CSS, Three.js, and React Bits. Features WebGL liquid molten metal shader, 3D technology constellation, physical Rapier Lanyard, and floating dock navigation.',
    tech: ['React.js', 'Three.js', 'Rapier Physics', 'OGL Shader', 'Tailwind CSS'],
    github: 'https://github.com/adityabhiste12/adityabhiste12.github.io.git',
    demo: '#',
    accentColor: 'text-accent-cyan',
    glowColor: 'rgba(0,240,255,0.15)',
    snippet: `const Dock = () => {\n  const mouseX = useMotionValue(Infinity);\n  // macOS spring physics magnification\n  return <motion.div onMouseMove={track}>{items}</motion.div>;\n};`,
    icon: <PortfolioIcon />,
  },
];

export const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'accordion'>('grid');

  return (
    <section id="projects" className="relative py-16 sm:py-24 w-full overflow-hidden">
      <div className="w-[92%] sm:w-[90%] max-w-6xl mx-auto z-10 relative space-y-10 sm:space-y-14">
        
        {/* Header & View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left border-b border-white/5 pb-6">
          <div className="space-y-2">
            <p className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-widest">// FEATURED SYSTEMS</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">Engineering Projects</h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Production-grade applications across machine learning, real-time computer vision, full-stack web platforms, and data analytics.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-950/80 border border-white/10 self-start sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              data-cursor="target"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all min-h-[36px] ${
                viewMode === 'grid'
                  ? 'bg-white/15 text-white shadow font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <LayoutGrid size={13} />
              <span>3D Grid</span>
            </button>
            <button
              onClick={() => setViewMode('accordion')}
              data-cursor="target"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all min-h-[36px] ${
                viewMode === 'accordion'
                  ? 'bg-white/15 text-white shadow font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <ListFilter size={13} />
              <span>Inspector</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, idx) => (
              <TiltCard key={project.title} project={project} index={idx} />
            ))}
          </div>
        ) : (
          <div className="p-4 sm:p-6 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-md">
            <ProjectsMenu projects={projects} />
          </div>
        )}
      </div>
    </section>
  );
};

/* ── 3D Tilt Card Component ── */
const TiltCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice] = React.useState<boolean>(
    () => typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window)
  );

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 16 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 16 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="w-full h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={isTouchDevice ? {} : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full h-full [perspective:1000px]"
      >
        <SpotlightCard className="p-5 sm:p-6 flex flex-col h-full w-full pointer-events-auto" spotlightColor={project.glowColor}>
          {/* Header */}
          <div className="flex items-start gap-3 mb-4" style={{ transform: isTouchDevice ? 'none' : 'translateZ(15px)' }}>
            <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-white/10 shrink-0">
              {project.icon}
            </div>
            <div className="text-left">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">{project.title}</h3>
              <p className={`text-[11px] sm:text-xs font-mono ${project.accentColor} mt-0.5`}>{project.subtitle}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-zinc-300 text-left leading-relaxed mb-4" style={{ transform: isTouchDevice ? 'none' : 'translateZ(10px)' }}>
            {project.description}
          </p>

          {/* Code snippet preview */}
          <div className="bg-black/95 rounded-xl border border-white/10 p-3.5 text-left font-mono text-[9.5px] sm:text-[10px] text-zinc-400 h-24 overflow-hidden relative mb-4"
            style={{ transform: isTouchDevice ? 'none' : 'translateZ(22px)' }}>
            <div className="absolute top-2 right-3 flex items-center gap-1 opacity-60">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              <span className="text-[7.5px] tracking-wider">CODE PREVIEW</span>
            </div>
            <pre className="leading-relaxed whitespace-pre-wrap">{project.snippet}</pre>
          </div>

          {/* Tech chips */}
          <div className="flex flex-wrap gap-1.5 mb-5" style={{ transform: isTouchDevice ? 'none' : 'translateZ(12px)' }}>
            {project.tech.map((t) => (
              <span key={t} className="text-[10px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                {t}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto" style={{ transform: isTouchDevice ? 'none' : 'translateZ(15px)' }}>
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
              SYSTEM · {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={project.github}
                data-cursor="target"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-200 hover:text-white px-3 py-2 rounded-lg bg-zinc-900/80 border border-white/10 hover:border-white/25 transition-all min-h-[40px] touch-target"
              >
                <GithubIcon size={13} />
                SOURCE
              </a>
              <a
                href={project.demo}
                data-cursor="target"
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded-lg border transition-all min-h-[40px] touch-target ${
                  project.demo === '#'
                    ? 'text-zinc-500 border-white/5 bg-zinc-900/30 cursor-not-allowed'
                    : 'text-accent-cyan hover:text-cyan-300 bg-cyan-950/40 border-cyan-500/30 hover:border-cyan-500/50'
                }`}
              >
                <ExternalLink size={13} />
                {project.demo === '#' ? 'DEMO' : 'LIVE'}
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </motion.div>
  );
};

/* ── SVG Icons ── */
function BrainIcon() {
  return (
    <svg className="w-5 h-5 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function PortfolioIcon() {
  return (
    <svg className="w-5 h-5 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );
}

export default Projects;
