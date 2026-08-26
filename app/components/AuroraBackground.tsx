'use client';
import { useEffect, useRef } from 'react';

/**
 * AuroraBackground — Option A
 * 4 large glowing gradient blobs that slowly drift and blend together.
 * Pure CSS animation via inline keyframes injected once. Zero canvas.
 */
export default function AuroraBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inject keyframe animations only once
    const id = 'aurora-keyframes';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      @keyframes aurora-1 {
        0%   { transform: translate(0%,   0%)   scale(1);    }
        33%  { transform: translate(8%,  -12%)  scale(1.1);  }
        66%  { transform: translate(-6%, 10%)   scale(0.95); }
        100% { transform: translate(0%,   0%)   scale(1);    }
      }
      @keyframes aurora-2 {
        0%   { transform: translate(0%,  0%)  scale(1);    }
        40%  { transform: translate(-10%, 8%) scale(1.08); }
        70%  { transform: translate(7%, -6%) scale(0.92); }
        100% { transform: translate(0%,  0%)  scale(1);    }
      }
      @keyframes aurora-3 {
        0%   { transform: translate(0%,  0%)   scale(1);   }
        50%  { transform: translate(5%,  12%)  scale(1.12);}
        80%  { transform: translate(-8%, -4%)  scale(0.9); }
        100% { transform: translate(0%,  0%)   scale(1);   }
      }
      @keyframes aurora-4 {
        0%   { transform: translate(0%,  0%)  scale(1);   }
        30%  { transform: translate(-6%, -8%) scale(1.05);}
        65%  { transform: translate(9%,  6%)  scale(0.95);}
        100% { transform: translate(0%,  0%)  scale(1);   }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1 — indigo, top-left */}
      <div
        className="absolute rounded-full opacity-30 dark:opacity-20 blur-[100px]"
        style={{
          width: '60vw', height: '60vw',
          top: '-20%', left: '-15%',
          background: 'radial-gradient(circle, #6366f1 0%, #4f46e5 50%, transparent 70%)',
          animation: 'aurora-1 18s ease-in-out infinite',
        }}
      />
      {/* Blob 2 — violet, top-right */}
      <div
        className="absolute rounded-full opacity-25 dark:opacity-18 blur-[120px]"
        style={{
          width: '55vw', height: '55vw',
          top: '-10%', right: '-20%',
          background: 'radial-gradient(circle, #8b5cf6 0%, #7c3aed 50%, transparent 70%)',
          animation: 'aurora-2 22s ease-in-out infinite',
        }}
      />
      {/* Blob 3 — blue, center-bottom */}
      <div
        className="absolute rounded-full opacity-20 dark:opacity-15 blur-[140px]"
        style={{
          width: '50vw', height: '50vw',
          bottom: '-15%', left: '20%',
          background: 'radial-gradient(circle, #3b82f6 0%, #2563eb 50%, transparent 70%)',
          animation: 'aurora-3 26s ease-in-out infinite',
        }}
      />
      {/* Blob 4 — cyan accent, right-center */}
      <div
        className="absolute rounded-full opacity-15 dark:opacity-12 blur-[100px]"
        style={{
          width: '40vw', height: '40vw',
          top: '30%', right: '-5%',
          background: 'radial-gradient(circle, #06b6d4 0%, #0891b2 50%, transparent 70%)',
          animation: 'aurora-4 20s ease-in-out infinite',
        }}
      />
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
}
