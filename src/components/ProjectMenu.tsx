import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 14, className = '' }) => (
    <svg height={size} width={size} className={className} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

export interface ProjectData {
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

interface ProjectsMenuProps {
    projects: ProjectData[];
}

export const ProjectsMenu: React.FC<ProjectsMenuProps> = ({ projects }) => {
    const isTouchDevice =
        typeof window !== 'undefined' &&
        ('ontouchstart' in window || window.matchMedia('(pointer: coarse)').matches);

    if (isTouchDevice) {
        return <MobileCarousel projects={projects} />;
    }
    return <DesktopAccordion projects={projects} />;
};

/* ── Desktop: expandable accordion list ── */
const DesktopAccordion: React.FC<ProjectsMenuProps> = ({ projects }) => {
    const [activeIdx, setActiveIdx] = useState<number | null>(null);
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

    return (
        <div className="relative w-full">
            <div className="space-y-0 divide-y divide-white/5 border-t border-white/5 border-b border-white/5">
                {projects.map((project, idx) => {
                    const isHovered = hoveredIdx === idx;
                    const isActive = activeIdx === idx;

                    return (
                        <motion.div
                            key={project.title}
                            className="relative cursor-pointer group overflow-hidden"
                            onMouseEnter={() => setHoveredIdx(idx)}
                            onMouseLeave={() => setHoveredIdx(null)}
                            onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                        >
                            {/* Background hover fill */}
                            <motion.div
                                className="absolute inset-0 pointer-events-none"
                                animate={{ opacity: isHovered || isActive ? 1 : 0 }}
                                transition={{ duration: 0.2 }}
                                style={{ background: project.glowColor.replace('0.12', '0.06') }}
                            />

                            <div className="relative flex items-center justify-between px-2 py-5 sm:py-6">
                                {/* Left: number + title */}
                                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                                    <span className="text-[10px] font-mono text-zinc-600 w-6 shrink-0 select-none">
                                        {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <div className="min-w-0">
                                        <motion.h3
                                            animate={{ x: isHovered || isActive ? 4 : 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="text-base sm:text-xl font-bold tracking-tight text-white"
                                        >
                                            {project.title}
                                        </motion.h3>
                                        <p className={`text-[11px] sm:text-xs font-mono mt-0.5 truncate ${project.accentColor}`}>
                                            {project.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Right: tech chips (visible on hover) + expand icon */}
                                <div className="flex items-center gap-3 shrink-0">
                                    <motion.div
                                        className="hidden sm:flex items-center gap-1.5 flex-wrap justify-end max-w-xs"
                                        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 8 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {project.tech.slice(0, 3).map(t => (
                                            <span key={t} className="text-[10px] font-mono text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                                                {t}
                                            </span>
                                        ))}
                                        {project.tech.length > 3 && (
                                            <span className="text-[10px] font-mono text-zinc-600">+{project.tech.length - 3}</span>
                                        )}
                                    </motion.div>

                                    <motion.div
                                        animate={{ rotate: isActive ? 45 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-white/30 group-hover:text-white transition-colors shrink-0"
                                    >
                                        <span className="text-base leading-none select-none">+</span>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Expanded detail panel */}
                            <AnimatePresence initial={false}>
                                {isActive && (
                                    <motion.div
                                        key="panel"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-2 pb-6 pt-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {/* Description + tech */}
                                            <div className="space-y-4">
                                                <p className="text-sm text-zinc-300 leading-relaxed">
                                                    {project.description}
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {project.tech.map(t => (
                                                        <span key={t} className="text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Code snippet + links */}
                                            <div className="space-y-4">
                                                <div className="bg-black/80 rounded-xl border border-white/5 p-3.5 font-mono text-[10px] text-zinc-400 overflow-hidden relative">
                                                    <div className="absolute top-2 right-2 flex items-center gap-1 opacity-50">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                                                        <span className="text-[7.5px] tracking-wider">PREVIEW</span>
                                                    </div>
                                                    <pre className="leading-relaxed whitespace-pre-wrap">{project.snippet}</pre>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        onClick={e => e.stopPropagation()}
                                                        className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-3.5 py-2.5 rounded-lg bg-zinc-900/70 border border-white/10 hover:border-white/20 transition-all min-h-[44px]"
                                                    >
                                                        <GithubIcon size={13} />
                                                        Source
                                                    </a>
                                                    <a
                                                        href={project.demo}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        onClick={e => e.stopPropagation()}
                                                        className={`flex items-center gap-1.5 text-xs font-mono px-3.5 py-2.5 rounded-lg border transition-all min-h-[44px] ${project.demo === '#' ? 'text-zinc-600 border-zinc-800 bg-zinc-900/30 cursor-not-allowed' : 'text-accent-cyan hover:text-cyan-300 bg-cyan-950/30 border-cyan-500/20 hover:border-cyan-500/40'}`}
                                                    >
                                                        <ExternalLink size={13} />
                                                        {project.demo === '#' ? 'Demo Soon' : 'Live Demo'}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

/* ── Mobile: swipeable card carousel ── */
const MobileCarousel: React.FC<ProjectsMenuProps> = ({ projects }) => {
    const [mobileIdx, setMobileIdx] = useState(0);
    const currentProject = projects[mobileIdx];

    const handleDragEnd = (_: unknown, info: PanInfo) => {
        const threshold = 60;
        if (info.offset.x < -threshold && mobileIdx < projects.length - 1) {
            setMobileIdx(prev => prev + 1);
        } else if (info.offset.x > threshold && mobileIdx > 0) {
            setMobileIdx(prev => prev - 1);
        }
    };

    const handlePrev = () => setMobileIdx(prev => Math.max(0, prev - 1));
    const handleNext = () => setMobileIdx(prev => Math.min(projects.length - 1, prev + 1));

    return (
        <div className="relative w-full">
            {/* Swipe area */}
            <div className="relative overflow-hidden" style={{ touchAction: 'pan-y' }}>
                <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.15}
                    onDragEnd={handleDragEnd}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={mobileIdx}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.28, ease: 'easeOut' }}
                        >
                            {/* Project card */}
                            <div
                                className="rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-sm p-5 space-y-4"
                                style={{ boxShadow: `0 0 40px ${currentProject.glowColor}` }}
                            >
                                {/* Header */}
                                <div className="flex items-start gap-3">
                                    <div className="p-2.5 rounded-xl bg-zinc-950/80 border border-white/10 shrink-0">
                                        {currentProject.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-base font-bold text-white">{currentProject.title}</h3>
                                        <p className={`text-[11px] font-mono mt-0.5 ${currentProject.accentColor}`}>
                                            {currentProject.subtitle}
                                        </p>
                                    </div>
                                    <span className="ml-auto text-[10px] font-mono text-zinc-600 self-start shrink-0">
                                        {String(mobileIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-xs text-zinc-300 leading-relaxed">
                                    {currentProject.description}
                                </p>

                                {/* Tech chips */}
                                <div className="flex flex-wrap gap-1.5">
                                    {currentProject.tech.map(t => (
                                        <span key={t} className="text-[10px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex items-center gap-2.5 pt-1 border-t border-white/5">
                                    <a
                                        href={currentProject.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-3.5 py-2.5 rounded-lg bg-zinc-950/70 border border-white/10 transition-all min-h-[44px] flex-1"
                                    >
                                        <GithubIcon size={13} />
                                        Source
                                    </a>
                                    <a
                                        href={currentProject.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`flex items-center justify-center gap-1.5 text-xs font-mono px-3.5 py-2.5 rounded-lg border transition-all min-h-[44px] flex-1 ${currentProject.demo === '#' ? 'text-zinc-600 border-zinc-800 bg-zinc-900/30' : 'text-accent-cyan bg-cyan-950/30 border-cyan-500/20'}`}
                                    >
                                        <ExternalLink size={13} />
                                        {currentProject.demo === '#' ? 'Demo Soon' : 'Live Demo'}
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-5">
                <button
                    onClick={handlePrev}
                    disabled={mobileIdx === 0}
                    aria-label="Previous project"
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed hover:border-white/20 hover:text-white transition-all active:scale-95"
                >
                    <ChevronLeft size={18} />
                </button>

                {/* Dot indicators */}
                <div className="flex items-center gap-2">
                    {projects.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setMobileIdx(idx)}
                            aria-label={`Go to project ${idx + 1}`}
                            style={{
                                width: idx === mobileIdx ? 20 : 6,
                                height: 6,
                                borderRadius: 99,
                                background: idx === mobileIdx ? 'rgba(170,59,255,0.8)' : 'rgba(255,255,255,0.15)',
                                transition: 'all 0.2s ease',
                                border: 'none',
                                cursor: 'pointer',
                                padding: 0,
                            }}
                        />
                    ))}
                </div>

                <button
                    onClick={handleNext}
                    disabled={mobileIdx === projects.length - 1}
                    aria-label="Next project"
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed hover:border-white/20 hover:text-white transition-all active:scale-95"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Swipe hint */}
            <p className="text-center text-[10px] font-mono text-zinc-600 mt-3">
                Swipe or tap arrows to browse projects
            </p>
        </div>
    );
};

export default ProjectsMenu;
