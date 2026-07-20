import Particles from './components/Particles';
import GooeyNav from './components/GooeyNav';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { OrbitingIcons } from './components/OrbitingIcons';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#020205] text-zinc-400 font-sans selection:bg-accent/30 selection:text-white overflow-x-hidden">
      {/* 3D Interactive Canvas Network */}
      <div className="fixed inset-0 z-0 h-full w-full pointer-events-none opacity-40">
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* Floating Gooey Nav */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <GooeyNav
          items={[
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Skills', href: '#skills' },
            { label: 'Projects', href: '#projects' },
            { label: 'Contact', href: '#contact' },
          ]}
        />
      </div>

      {/* Main Content Layout */}
      <main className="relative z-10 w-full flex flex-col items-center">
        {/* Sections */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />

        {/* Orbiting Tech Stack Showcase */}
        <section id="tech-showcase" className="relative py-24 w-full flex flex-col items-center justify-center overflow-hidden">
          <div className="w-[90%] max-w-4xl mx-auto z-10 relative">
            <div className="text-center mb-6 space-y-2">
              <p className="text-xs font-mono text-accent uppercase tracking-widest">// COGNITIVE TECH CONSTELLATION...</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Tech Stack Constellation
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                An interactive 3D constellation rendering my core engineering technologies and language proficiencies. Hover nodes to inspect.
              </p>
            </div>
            <OrbitingIcons />
          </div>
        </section>

        <Contact />
      </main>

      {/* Global Footer */}
      <footer className="relative z-10 w-full py-8 border-t border-white/5 bg-black/40 backdrop-blur-md text-center text-xs font-mono text-zinc-600">
        <div className="w-[90%] max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} ADITYA.SYS. ALL DIRECT DIAGNOSTICS RESERVED.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            SECURE PORTAL 100% OPERATIONAL
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
