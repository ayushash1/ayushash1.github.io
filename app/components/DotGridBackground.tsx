'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';


const DOT_SPACING = 30;  // px between dots
const RIPPLE_R    = 180; // mouse influence radius in px
const MAX_SCALE   = 3.0; // max dot scale at cursor centre
const DOT_RADIUS  = 1.5; // base dot radius in px

export default function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef  = useRef({ x: -9999, y: -9999 });
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dark = resolvedTheme === 'dark';
    // Base dot colour
    const dotColor    = dark ? 'rgba(99,102,241,0.35)'  : 'rgba(79,70,229,0.3)';
    const glowColor   = dark ? 'rgba(167,139,250,0.9)'  : 'rgba(109,40,217,0.85)';

    let rafId = 0;
    let cols = 0, rows = 0;

    const resize = () => {
      canvas!.width  = window.innerWidth;
      canvas!.height = window.innerHeight;
      cols = Math.ceil(canvas!.width  / DOT_SPACING) + 1;
      rows = Math.ceil(canvas!.height / DOT_SPACING) + 1;
    };

    const draw = () => {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const { x: mx, y: my } = mouseRef.current;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * DOT_SPACING;
          const y = r * DOT_SPACING;

          const dist = Math.hypot(x - mx, y - my);
          const proximity = Math.max(0, 1 - dist / RIPPLE_R);
          const scale = 1 + (MAX_SCALE - 1) * proximity * proximity;
          const alpha = 0.25 + proximity * 0.65;

          ctx!.beginPath();
          ctx!.arc(x, y, DOT_RADIUS * scale, 0, Math.PI * 2);

          if (proximity > 0.05) {
            // Glow colour near cursor
            ctx!.fillStyle = dark
              ? `rgba(167,139,250,${alpha})`
              : `rgba(109,40,217,${alpha})`;
          } else {
            ctx!.fillStyle = dotColor;
          }
          ctx!.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}
