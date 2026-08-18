import LiquidChrome from './components/LiquidChrome';
import Dock from './components/Dock';
import TargetCursor from './components/TargetCursor';

import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#05070c] text-zinc-400 font-sans selection:bg-accent/30 selection:text-white overflow-x-hidden">
      
      {/* ── 1. Desktop Target Cursor Reticle ── */}
      <TargetCursor />

      {/* ── 2. Molten Metal / Liquid Chrome Background Foundation ── */}
      <div className="fixed inset-0 z-0 h-full w-full pointer-events-none opacity-45">
        <LiquidChrome
          baseColor={[0.10, 0.12, 0.18]} // Polished graphite / brushed gunmetal
          speed={0.35}
          amplitude={0.30}
          interactive={true}
        />
      </div>

      {/* Ambient Depth Gradients & Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(170,59,255,0.08)_0%,transparent_60%)]" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid-bg opacity-[0.25]" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,#05070c_95%)]" />

      {/* ── 3. Verified Floating Dock Navigation ── */}
      <Dock />

      {/* ── 4. Main Structured Sections ── */}
      <main className="relative z-10 w-full flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* ── 5. Global Footer ── */}
      <footer className="relative z-10 w-full py-12 border-t border-white/5 bg-black/40 backdrop-blur-xl text-center text-xs font-mono text-zinc-500 pb-28 sm:pb-24">
        <div className="w-[92%] sm:w-[90%] max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-left space-y-1">
            <p className="text-white font-semibold font-sans">Aditya Rajkumar Bhiste</p>
            <p className="text-[11px] text-zinc-500">Computer Engineering Graduate · SPPU, Pune</p>
          </div>
          <p className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Open to Engineering Roles · Class of 2026</span>
          </p>
          <p className="text-[11px] text-zinc-600">
            © {new Date().getFullYear()} Aditya Bhiste. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
