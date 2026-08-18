import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Code2,
  FolderGit2,
  Briefcase,
  Mail,
  FileText,
} from 'lucide-react';

export interface DockItemData {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  isExternal?: boolean;
}

const defaultDockItems: DockItemData[] = [
  { id: 'home', label: 'Home', href: '#home', icon: <Home size={18} /> },
  { id: 'about', label: 'About', href: '#about', icon: <User size={18} /> },
  { id: 'skills', label: 'Stack', href: '#skills', icon: <Code2 size={18} /> },
  { id: 'projects', label: 'Projects', href: '#projects', icon: <FolderGit2 size={18} /> },
  { id: 'experience', label: 'Experience', href: '#experience', icon: <Briefcase size={18} /> },
  { id: 'contact', label: 'Contact', href: '#contact', icon: <Mail size={18} /> },
  { id: 'resume', label: 'Resume', href: '/Aditya_Bhiste_Resume.pdf', icon: <FileText size={18} />, isExternal: true },
];

export const Dock: React.FC<{ items?: DockItemData[] }> = ({ items = defaultDockItems }) => {
  const mouseX = useMotionValue(Infinity);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isTouch, setIsTouch] = useState<boolean>(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || window.matchMedia('(pointer: coarse)').matches);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    const observedIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => {
    if (isExternal) return;
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
    }
  };

  return (
    <nav
      aria-label="Floating control surface dock"
      className="fixed bottom-4 sm:bottom-6 sm:top-auto left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
    >
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-2xl sm:rounded-full bg-zinc-950/85 backdrop-blur-2xl border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.7),0_0_20px_rgba(170,59,255,0.15)] ring-1 ring-white/5"
      >
        {items.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            isActive={activeSection === item.id}
            isTouch={isTouch}
            onClick={(e) => handleNavClick(e, item.href, item.isExternal)}
          />
        ))}
      </motion.div>
    </nav>
  );
};

interface DockIconProps {
  item: DockItemData;
  mouseX: MotionValue;
  isActive: boolean;
  isTouch: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const DockIcon: React.FC<DockIconProps> = ({ item, mouseX, isActive, isTouch, onClick }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [42, isTouch ? 42 : 56, 42]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 220, damping: 18 });

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.isExternal ? '_blank' : undefined}
      rel={item.isExternal ? 'noreferrer' : undefined}
      download={item.isExternal ? 'Aditya_Bhiste_Resume.pdf' : undefined}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ width, height: width }}
      data-cursor="target"
      className={`relative flex items-center justify-center rounded-xl sm:rounded-full transition-colors duration-200 group touch-target focus:outline-none focus:ring-2 focus:ring-accent ${
        isActive
          ? 'bg-gradient-to-b from-white/20 to-white/5 text-white border border-accent/40 shadow-[0_0_15px_rgba(170,59,255,0.4)]'
          : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5'
      }`}
    >
      {/* Tooltip on desktop hover */}
      <AnimatePresence>
        {hovered && !isTouch && (
          <motion.span
            initial={{ opacity: 0, y: -6, scale: 0.9 }}
            animate={{ opacity: 1, y: -24, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full mb-1 px-2.5 py-1 rounded-md bg-black/90 border border-white/15 text-[10px] font-mono text-zinc-200 whitespace-nowrap pointer-events-none shadow-xl"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <span className="relative z-10">{item.icon}</span>

      {/* Active bottom indicator dot */}
      {isActive && (
        <motion.span
          layoutId="dock-active-dot"
          className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_6px_#00f0ff]"
        />
      )}
    </motion.a>
  );
};

export default Dock;
