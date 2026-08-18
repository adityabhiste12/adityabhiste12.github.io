import React, { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

interface LiquidChromeProps {
  baseColor?: [number, number, number];
  speed?: number;
  amplitude?: number;
  interactive?: boolean;
  className?: string;
}

export const LiquidChrome: React.FC<LiquidChromeProps> = ({
  baseColor = [0.12, 0.14, 0.20], // Polished graphite / gunmetal steel tone
  speed = 0.45,
  amplitude = 0.35,
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5);

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: false,
        dpr,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL not supported for LiquidChrome', e);
      return;
    }

    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.position = 'absolute';
    gl.canvas.style.top = '0';
    gl.canvas.style.left = '0';
    gl.canvas.style.pointerEvents = 'none';

    const vertexShader = `
      attribute vec2 position;
      attribute vec2 uv;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform vec3 uBaseColor;
      uniform float uAmplitude;
      varying vec2 vUv;

      // Simplex 2D noise helpers
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                           -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
              + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
          dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 st = gl_FragCoord.xy / uResolution.xy;
        st.x *= uResolution.x / uResolution.y;

        vec2 mouse = uMouse;
        mouse.x *= uResolution.x / uResolution.y;

        float dist = distance(st, mouse);
        float mouseWave = sin(dist * 14.0 - uTime * 3.5) * exp(-dist * 3.5) * 0.18;

        // Layered liquid waves
        float t = uTime * 0.4;
        vec2 q = vec2(0.0);
        q.x = snoise(st * 1.8 + vec2(t * 0.6, t * 0.4));
        q.y = snoise(st * 1.8 + vec2(t * 0.3, t * 0.7));

        vec2 r = vec2(0.0);
        r.x = snoise(st * 2.5 + 1.2 * q + vec2(1.7, 9.2) + 0.15 * t + mouseWave);
        r.y = snoise(st * 2.5 + 1.2 * q + vec2(8.3, 2.8) + 0.126 * t + mouseWave);

        float f = snoise(st * 1.6 + r * uAmplitude);

        // Surface normal estimation for specular metal highlights
        float eps = 0.02;
        float fx = snoise((st + vec2(eps, 0.0)) * 1.6 + r * uAmplitude);
        float fy = snoise((st + vec2(0.0, eps)) * 1.6 + r * uAmplitude);
        vec3 normal = normalize(vec3((fx - f) / eps, (fy - f) / eps, 0.4));

        // Chrome lighting model
        vec3 lightDir1 = normalize(vec3(0.5, 0.8, 1.2));
        vec3 lightDir2 = normalize(vec3(-0.7, -0.4, 0.9));
        vec3 viewDir = vec3(0.0, 0.0, 1.0);

        float diff1 = max(dot(normal, lightDir1), 0.0);
        float diff2 = max(dot(normal, lightDir2), 0.0);
        
        vec3 half1 = normalize(lightDir1 + viewDir);
        float spec1 = pow(max(dot(normal, half1), 0.0), 36.0);

        vec3 half2 = normalize(lightDir2 + viewDir);
        float spec2 = pow(max(dot(normal, half2), 0.0), 24.0);

        // Fresnel reflection
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.5);

        // Metal color gradation (graphite -> steel -> silver highlight)
        vec3 colDark = uBaseColor * 0.55;
        vec3 colMid = uBaseColor * 1.45 + vec3(0.08, 0.09, 0.14);
        vec3 colHigh = vec3(0.85, 0.90, 0.98);
        vec3 colAccent = vec3(0.42, 0.25, 0.65) * 0.45; // subtle dark violet reflection

        float factor = clamp((f + 1.0) * 0.5, 0.0, 1.0);
        vec3 metalColor = mix(colDark, colMid, factor);
        metalColor += colHigh * (spec1 * 0.85 + spec2 * 0.45);
        metalColor += colAccent * (diff2 * 0.35 + fresnel * 0.25);
        metalColor += fresnel * 0.15;

        // Controlled contrast and subtle vignette
        metalColor = pow(metalColor, vec3(1.15));
        
        gl_FragColor = vec4(metalColor, 0.82);
      }
    `;

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [gl.canvas.width, gl.canvas.height] },
        uMouse: { value: [0.5, 0.5] },
        uBaseColor: { value: baseColor },
        uAmplitude: { value: amplitude },
      },
      transparent: true,
    });

    const mesh = new Mesh(gl, { geometry, program });

    const handleResize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      mouseRef.current.targetX = (e.clientX - rect.left) / rect.width;
      mouseRef.current.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Intersection observer to pause rendering when out of viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let animationId: number;
    let lastTime = performance.now();

    const render = (now: number) => {
      animationId = requestAnimationFrame(render);

      if (!isVisibleRef.current) return;

      const dt = (now - lastTime) * 0.001;
      lastTime = now;

      // Mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      program.uniforms.uTime.value += dt * speed;
      program.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];

      renderer.render({ scene: mesh });
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      observer.disconnect();
      if (gl.canvas && gl.canvas.parentElement) {
        gl.canvas.parentElement.removeChild(gl.canvas);
      }
    };
  }, [baseColor, speed, amplitude, interactive]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  );
};

export default LiquidChrome;
