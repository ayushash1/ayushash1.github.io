'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

// Network topology 
const LAYERS       = [2, 6, 4, 6, 4, 1];   // nodes per layer
const DROPOUT      = 0.20;              // fraction of connections to randomly prune
const BASE_SPEED   = 0.007;            // pulse travel speed per frame (0→1 scale)
const SPEED_VAR    = 0.004;            // random variance on speed
const BURST_EVERY  = 300;              // frames between automatic forward-pass bursts
const FIRE_RATE    = 0.7;              // fraction of input-layer connections fired per burst
const CHAIN_RATE   = 0.55;             // fraction of a node's outgoing connections fired on activation
const BG_PULSE_INT = 80;              // frames between random background pulses
const GLOW_DECAY   = 0.018;           // glow decay per frame
const MOUSE_R      = 130;             // pixel radius of mouse influence
const MAX_PULSES   = 80;              // hard cap on concurrent pulses

// Linear interpolation for pulse position along a straight connection
function lerpAt(
  ax: number, ay: number, bx: number, by: number, t: number,
): { x: number; y: number } {
  return { x: ax + (bx - ax) * t, y: ay + (by - ay) * t };
}

type TNode  = { x: number; y: number; r: number; glow: number; layer: number };
type TConn  = { a: number; b: number; alpha: number };
type TPulse = { a: number; b: number; t: number; speed: number };

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef  = useRef({ x: -9999, y: -9999 });
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dark = resolvedTheme === 'dark';
    let rafId = 0, frame = 0;
    let nodes: TNode[]  = [];
    let conns: TConn[]  = [];
    let pulses: TPulse[] = [];

    // ─ Build network ──────────────────────────────────────────────────────
    function build() {
      nodes = []; conns = []; pulses = [];
      const W = canvas!.width, H = canvas!.height;
      const xL = W * 0.09, xR = W * 0.91;
      const xStep = (xR - xL) / (LAYERS.length - 1);
      const offsets: number[] = [];
      let off = 0;

      LAYERS.forEach((count, li) => {
        offsets.push(off);
        const x  = xL + li * xStep;
        const yStep = H / (count + 1);
        for (let ni = 0; ni < count; ni++) {
          const jitter = (Math.random() - 0.5) * yStep * 0.22;
          nodes.push({ x, y: yStep * (ni + 1) + jitter, r: 3 + Math.random() * 3, glow: 0, layer: li });
        }
        off += count;
      });

      for (let li = 0; li < LAYERS.length - 1; li++) {
        const fa = offsets[li], fc = LAYERS[li];
        const ta = offsets[li + 1], tc = LAYERS[li + 1];
        for (let fi = 0; fi < fc; fi++) {
          for (let ti = 0; ti < tc; ti++) {
            if (Math.random() < DROPOUT) continue;
            conns.push({ a: fa + fi, b: ta + ti, alpha: 0.07 + Math.random() * 0.13 });
          }
        }
      }
    }

    // ─ Spawn pulses from a node's outgoing connections ────────────────────
    function spawnFrom(nodeIdx: number, rate: number) {
      conns.forEach(c => {
        if (c.a !== nodeIdx) return;
        if (pulses.length >= MAX_PULSES) return;
        if (Math.random() < rate) {
          pulses.push({ a: c.a, b: c.b, t: 0, speed: BASE_SPEED + Math.random() * SPEED_VAR });
        }
      });
    }

    // ─ Trigger a full forward-pass burst ─────────────────────────────────
    function burst() {
      nodes.forEach((n, i) => {
        if (n.layer !== 0) return;
        n.glow = 1;
        spawnFrom(i, FIRE_RATE);
      });
    }

    // ─ Draw loop ──────────────────────────────────────────────────────────
    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      frame++;

      // Periodic forward pass
      if (frame % BURST_EVERY === 1) burst();

      // Background noise pulse
      if (frame % BG_PULSE_INT === 0 && conns.length && pulses.length < MAX_PULSES) {
        const c = conns[Math.floor(Math.random() * conns.length)];
        pulses.push({ a: c.a, b: c.b, t: 0, speed: BASE_SPEED + Math.random() * SPEED_VAR });
      }

      // ── Connection lines ─────────────────────────────────────────────
      conns.forEach(({ a, b, alpha }) => {
        const na = nodes[a], nb = nodes[b];
        ctx!.beginPath();
        ctx!.moveTo(na.x, na.y);
        ctx!.lineTo(nb.x, nb.y);
        ctx!.strokeStyle = dark
          ? `rgba(99,102,241,${alpha})`
          : `rgba(79,70,229,${alpha * 1.4})`;
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      });

      // ── Pulses ───────────────────────────────────────────────────────
      pulses = pulses.filter(p => {
        p.t += p.speed;

        if (p.t >= 1) {
          const nb = nodes[p.b];
          if (nb.glow < 0.25) {
            // First activation: chain to next layer
            nb.glow = 1;
            spawnFrom(p.b, CHAIN_RATE);
          } else {
            // Already active: just top up glow
            nb.glow = Math.min(1, nb.glow + 0.35);
          }
          return false;
        }

        const na = nodes[p.a], nb = nodes[p.b];
        const { x, y } = lerpAt(na.x, na.y, nb.x, nb.y, p.t);

        // Outer glow halo
        const halo = ctx!.createRadialGradient(x, y, 0, x, y, 10);
        halo.addColorStop(0, dark ? 'rgba(196,181,253,0.9)'  : 'rgba(109,40,217,0.85)');
        halo.addColorStop(0.45, dark ? 'rgba(139,92,246,0.3)' : 'rgba(124,58,237,0.25)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx!.beginPath();
        ctx!.arc(x, y, 10, 0, Math.PI * 2);
        ctx!.fillStyle = halo;
        ctx!.fill();

        // Bright core dot
        ctx!.beginPath();
        ctx!.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx!.fillStyle = dark ? '#f5f3ff' : '#5b21b6';
        ctx!.fill();

        return true;
      });

      // ── Nodes ────────────────────────────────────────────────────────
      const { x: mx, y: my } = mouseRef.current;

      nodes.forEach(n => {
        // Mouse proximity boost
        const dist      = Math.hypot(n.x - mx, n.y - my);
        const mBoost    = dist < MOUSE_R ? (1 - dist / MOUSE_R) * 0.55 : 0;
        const g         = Math.min(1, n.glow + mBoost);

        // Decay stored glow (mouse boost is ephemeral, not stored)
        n.glow = Math.max(0, n.glow - GLOW_DECAY);

        // Outer halo
        if (g > 0.05) {
          const haloR = n.r * (g > 0.4 ? 9 : 6);
          const halo  = ctx!.createRadialGradient(n.x, n.y, n.r, n.x, n.y, haloR);
          halo.addColorStop(0, dark
            ? `rgba(167,139,250,${g * 0.5})`
            : `rgba(109,40,217,${g * 0.42})`);
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, haloR, 0, Math.PI * 2);
          ctx!.fillStyle = halo;
          ctx!.fill();
        }

        // Node body
        const body = ctx!.createRadialGradient(
          n.x - n.r * 0.35, n.y - n.r * 0.35, 0,
          n.x, n.y, n.r,
        );
        if (g > 0.2) {
          // Activated state — bright violet
          body.addColorStop(0, dark ? '#f5f3ff' : '#ddd6fe');
          body.addColorStop(1, dark ? '#a78bfa' : '#7c3aed');
        } else {
          // Resting state — dim indigo
          body.addColorStop(0, dark ? '#818cf8' : '#818cf8');
          body.addColorStop(1, dark ? '#3730a3' : '#312e81');
        }
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fillStyle = body;
        ctx!.fill();

        // Ring border
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.strokeStyle = g > 0.2
          ? (dark
              ? `rgba(221,214,254,${Math.min(0.9, g + 0.1)})`
              : `rgba(109,40,217,${Math.min(0.9, g + 0.1)})`)
          : (dark ? 'rgba(99,102,241,0.28)' : 'rgba(79,70,229,0.32)');
        ctx!.lineWidth = 1.5;
        ctx!.stroke();
      });

      rafId = requestAnimationFrame(draw);
    }

    // ─ Event listeners ────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas!.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };

    const resize = () => {
      canvas!.width  = window.innerWidth;
      canvas!.height = window.innerHeight;
      build();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-65 hidden md:block"
    />
  );
}