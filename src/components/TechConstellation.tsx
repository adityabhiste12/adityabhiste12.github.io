import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { LogoLoop, resumeTechList, type TechItem } from './LogoLoop';
import { Sparkles, Cpu, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Languages', 'Data/BI', 'Web/APIs', 'Databases', 'Tools'] as const;

export const TechConstellation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const filteredTech = selectedCategory === 'All'
    ? resumeTechList
    : resumeTechList.filter((t) => t.category === selectedCategory);

  // Grouped for dual-track loop
  const mid = Math.ceil(filteredTech.length / 2);
  const track1 = filteredTech.slice(0, mid);
  const track2 = filteredTech.slice(mid);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5);

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 26);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    } catch {
      return;
    }

    // Interactive Group for Constellation
    const group = new THREE.Group();
    scene.add(group);

    // Subtle 3D tilt
    group.rotation.x = 0.45;

    // Node colors based on categories
    const categoryColors: Record<string, number> = {
      Languages: 0xfacc15,
      'Data/BI': 0xa855f7,
      'Web/APIs': 0x06b6d4,
      Databases: 0x3b82f6,
      Tools: 0xf97316,
    };

    // Create 3D Nodes
    const nodeCount = resumeTechList.length;
    const nodes: THREE.Mesh[] = [];
    const positions: THREE.Vector3[] = [];

    const rings = [6.5, 9.5, 12.5];
    resumeTechList.forEach((tech, i) => {
      const ringIdx = i % rings.length;
      const radius = rings[ringIdx];
      const angle = (i / (nodeCount / rings.length)) * Math.PI * 2 + (ringIdx * 0.5);

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = Math.sin(angle * 2) * 1.5;

      const pos = new THREE.Vector3(x, y, z);
      positions.push(pos);

      // Sphere Node Geometry
      const sphereGeo = new THREE.SphereGeometry(isMobile ? 0.35 : 0.45, 16, 16);
      const sphereMat = new THREE.MeshBasicMaterial({
        color: categoryColors[tech.category] || 0x00f0ff,
      });
      const nodeMesh = new THREE.Mesh(sphereGeo, sphereMat);
      nodeMesh.position.copy(pos);
      group.add(nodeMesh);
      nodes.push(nodeMesh);

      // Glowing outer ring for each node
      const haloGeo = new THREE.RingGeometry(0.55, 0.70, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: categoryColors[tech.category] || 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.copy(pos);
      haloMesh.lookAt(camera.position);
      group.add(haloMesh);
    });

    // Constellation Link Lines
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.22,
    });

    const lineGeo = new THREE.BufferGeometry();
    const linePoints: number[] = [];

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = positions[i].distanceTo(positions[j]);
        if (dist < 6.8) {
          linePoints.push(
            positions[i].x, positions[i].y, positions[i].z,
            positions[j].x, positions[j].y, positions[j].z
          );
        }
      }
    }
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lineMesh);

    // Orbital Rings in 3D
    rings.forEach((r, rIdx) => {
      const ringCurve = new THREE.EllipseCurve(0, 0, r, r, 0, 2 * Math.PI, false, 0);
      const points = ringCurve.getPoints(isMobile ? 40 : 80);
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(
        points.map((p) => new THREE.Vector3(p.x, 0, p.y))
      );
      const orbitMat = new THREE.LineDashedMaterial({
        color: rIdx === 0 ? 0xaa3bff : rIdx === 1 ? 0x00f0ff : 0x6366f1,
        dashSize: 0.4,
        gapSize: 0.25,
        transparent: true,
        opacity: 0.35,
      });
      const orbitMesh = new THREE.Line(orbitGeo, orbitMat);
      orbitMesh.computeLineDistances();
      group.add(orbitMesh);
    });

    // Particle field around constellation
    const particleCount = isMobile ? 80 : 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 32;
      particlePositions[i + 1] = (Math.random() - 0.5) * 16;
      particlePositions[i + 2] = (Math.random() - 0.5) * 32;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: isMobile ? 0.08 : 0.12,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Central Core Pulse Node
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xaa3bff,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const handleResize = () => {
      if (!canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          isVisible = e.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(canvas);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      group.rotation.y = elapsed * 0.08;
      core.rotation.y = elapsed * 0.3;
      core.rotation.x = elapsed * 0.2;
      particles.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden flex flex-col items-center">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 z-20">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            data-cursor="target"
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-300 min-h-[38px] touch-target ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-accent to-accent-cyan text-white shadow-[0_0_20px_rgba(0,240,255,0.4)] font-semibold'
                : 'bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3D Constellation Visualizer Canvas Container */}
      <div className="relative w-full max-w-5xl h-[340px] xs:h-[400px] sm:h-[480px] rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        {/* Subtle radial center highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(170,59,255,0.12)_0%,transparent_70%)] pointer-events-none" />

        {/* 3D WebGL Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Constellation HUD overlay badges */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/80 border border-white/10 text-[9px] sm:text-[10px] font-mono text-zinc-400 backdrop-blur-md pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span>3D ORBITAL NODES · {resumeTechList.length} TECHNOLOGIES</span>
        </div>

        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/80 border border-white/10 text-[9px] sm:text-[10px] font-mono text-accent-cyan backdrop-blur-md pointer-events-none">
          <Cpu size={12} />
          <span>SPATIAL GRAPH ROTATION</span>
        </div>

        {/* Core Node Label in Center */}
        <div className="absolute inset-0 m-auto w-24 h-24 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[8px] font-mono text-accent-cyan font-bold tracking-widest uppercase bg-black/70 px-2 py-0.5 rounded border border-accent-cyan/30 shadow-[0_0_10px_#00f0ff]">
            SYSTEM CORE
          </span>
        </div>
      </div>

      {/* Dual Continuous Logo Loop Tracks */}
      <div className="w-full max-w-6xl mt-8 sm:mt-10 space-y-3 z-20">
        <div className="flex items-center justify-between px-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
          <span className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-accent" />
            Continuous Orbit Stream
          </span>
          <span className="hidden sm:inline">Tap or hover any tech node to inspect</span>
        </div>

        {/* Track 1 */}
        <LogoLoop
          items={track1}
          speed={28}
          direction="left"
          onSelectTech={(tech) => setActiveTech(tech)}
        />

        {/* Track 2 */}
        <LogoLoop
          items={track2}
          speed={32}
          direction="right"
          onSelectTech={(tech) => setActiveTech(tech)}
        />
      </div>

      {/* Selected Tech Detail Modal / Drawer */}
      <AnimatePresence>
        {activeTech && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => setActiveTech(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md p-6 rounded-2xl bg-zinc-950 border border-white/15 shadow-[0_0_50px_rgba(170,59,255,0.3)] space-y-4 text-left"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-sm ${activeTech.color}`}
                  >
                    {activeTech.iconLetter}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{activeTech.name}</h3>
                    <p className="text-xs font-mono text-zinc-400">{activeTech.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTech(null)}
                  className="text-zinc-500 hover:text-white font-mono text-xs p-1"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-zinc-500 uppercase block">Proficiency</span>
                  <span className="text-white font-semibold flex items-center gap-1.5 mt-1">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    {activeTech.proficiency}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-zinc-500 uppercase block">Domain</span>
                  <span className="text-accent-cyan font-semibold mt-1 block truncate">
                    {activeTech.category}
                  </span>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed">
                Applied in real-world full-stack development, ML pipelines, and production data workflows in Aditya's projects and coursework.
              </p>

              <button
                onClick={() => setActiveTech(null)}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TechConstellation;
