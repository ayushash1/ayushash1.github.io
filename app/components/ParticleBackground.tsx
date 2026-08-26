'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

/**
 * ParticleBackground — Option C
 * Small glowing orbs drifting slowly upward with randomised sizes,
 * speeds, and opacity. Ambient and subtle — doesn't compete with text.
 */

const PARTICLE_COUNT = 55;

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  alpha: number;
  color: [number, number, number]; // rgb
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dark = resolvedTheme === 'dark';
    // Colour palette: indigo / violet / blue
    const palette: [number, number, number][] = dark
      ? [[99,102,241], [139,92,246], [59,130,246], [167,139,250]]
      : [[79,70,229],  [109,40,217], [37,99,235],  [124,58,237]];

    let rafId = 0;
    let particles: Particle[] = [];

    const make = (W: number, H: number, atBottom = false): Particle => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      return {
        x:     Math.random() * W,
        y:     atBottom ? H + Math.random() * 50 : Math.random() * H,
        vx:    (Math.random() - 0.5) * 0.3,
        vy:    -(0.3 + Math.random() * 0.5),  // always drifting upward
        r:     2 + Math.random() * 5,
        alpha: 0.15 + Math.random() * 0.4,
        color,
      };
    };

    const resize = () => {
      canvas!.width  = window.innerWidth;
      canvas!.height = window.innerHeight;
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        make(canvas!.width, canvas!.height)
      );
    };

    const draw = () => {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const W = canvas!.width, H = canvas!.height;

      particles.forEach(p => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Recycle when it floats off the top
        if (p.y + p.r < 0) {
          Object.assign(p, make(W, H, true));
        }
        // Bounce sides
        if (p.x < 0 || p.x > W) p.vx *= -1;

        // Glow halo
        const grd = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grd.addColorStop(0,   `rgba(${p.color},${p.alpha})`);
        grd.addColorStop(0.5, `rgba(${p.color},${p.alpha * 0.4})`);
        grd.addColorStop(1,   'rgba(0,0,0,0)');
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx!.fillStyle = grd;
        ctx!.fill();

        // Core dot
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color},${Math.min(1, p.alpha * 2)})`;
        ctx!.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-80"
    />
  );
}
