import { useEffect, useId, useRef } from 'react';
import type { BrandGlyphName } from '../data/siteContent';

interface BrandGlyphProps {
  name: BrandGlyphName;
  className?: string;
}

/**
 * Custom modular geometric icons inspired directly by Quote in Code's
 * quarter-circle, semicircle, and arc-based brand symbol system.
 */
export function BrandGlyph({ name, className = 'w-6 h-6' }: BrandGlyphProps) {
  switch (name) {
    case 'convergePeak':
      // Converging rising arc peak (matches reference 50+ icon)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 24C10.5 24 14 19.5 14 13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" />
          <path d="M27 24C21.5 24 18 19.5 18 13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" />
          <path d="M7 16.5C11 16.5 14 13 14 7.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" />
          <path d="M25 16.5C21 16.5 18 13 18 7.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" />
        </svg>
      );
    case 'twinArcs':
      // Twin offset sweeping quarter-arcs (matches reference 100+ icon)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 8C11.5 8 15 11.5 15 18" stroke="currentColor" strokeWidth="3.2" />
          <path d="M17 14C17 20.5 20.5 24 27 24" stroke="currentColor" strokeWidth="3.2" />
          <path d="M14 6C20 6 25 10.5 25 17" stroke="currentColor" strokeWidth="3.2" />
          <path d="M7 15C7 21.5 11.5 26 18 26" stroke="currentColor" strokeWidth="3.2" />
        </svg>
      );
    case 'concaveDiamond':
      // Four-point concave arc spark (matches reference 15+ icon)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4C16 11 11 16 4 16C11 16 16 21 16 28C16 21 21 16 28 16C21 16 16 11 16 4Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mirrorArcs':
      // Opposing symmetrical semicircles (X-arc motif)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 12C6 7.5 10.5 5 16 5C21.5 5 26 7.5 26 12" stroke="currentColor" strokeWidth="3.2" />
          <path d="M6 20C6 24.5 10.5 27 16 27C21.5 27 26 24.5 26 20" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'arcArrow':
      // Modular arrow constructed from quarter-circle arcs
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 16H24" stroke="currentColor" strokeWidth="3.2" />
          <path d="M16 6C16 11.5 20 16 26 16" stroke="currentColor" strokeWidth="3.2" />
          <path d="M16 26C16 20.5 20 16 26 16" stroke="currentColor" strokeWidth="3.2" />
        </svg>
      );
    case 'openRing':
      // Open geometric C-arc ring
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M23.5 9.5A10 10 0 1 0 23.5 22.5"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="butt"
          />
          <circle cx="24" cy="16" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'nodePerson':
      // Modular human/node symbol from icon sheet
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="9.5" r="3.2" fill="currentColor" />
          <path d="M6.5 25A9.5 9.5 0 0 1 25.5 25" stroke="currentColor" strokeWidth="3.4" />
        </svg>
      );
    case 'quarterGrid':
      // 4-quadrant geometric arc grid
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 14A9 9 0 0 1 14 5" stroke="currentColor" strokeWidth="3.2" />
          <path d="M18 5A9 9 0 0 1 27 14" stroke="currentColor" strokeWidth="3.2" />
          <path d="M27 18A9 9 0 0 1 18 27" stroke="currentColor" strokeWidth="3.2" />
          <path d="M14 27A9 9 0 0 1 5 18" stroke="currentColor" strokeWidth="3.2" />
        </svg>
      );
    case 'growthArcs':
      // Ascending triple arc flow
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 25A12 12 0 0 1 18 13" stroke="currentColor" strokeWidth="3.2" />
          <path d="M13 25A12 12 0 0 1 25 13" stroke="currentColor" strokeWidth="3.2" />
          <path d="M18 7H25V14" stroke="currentColor" strokeWidth="3" />
        </svg>
      );
    case 'orbitNodes':
      // Connected symmetrical arc nodes
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M8 16A8 8 0 0 1 24 16" stroke="currentColor" strokeWidth="2.8" />
          <path d="M24 16A8 8 0 0 1 8 16" stroke="currentColor" strokeWidth="2.8" strokeDasharray="5 5" />
          <circle cx="8" cy="16" r="2.8" fill="currentColor" />
          <circle cx="24" cy="16" r="2.8" fill="currentColor" />
        </svg>
      );
    case 'shieldArc':
      // Balanced geometric arch shield
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M7 14V7H25V14C25 20.5 20.5 25 16 27C11.5 25 7 20.5 7 14Z" stroke="currentColor" strokeWidth="2.8" />
          <path d="M12 16A4 4 0 0 0 20 16" stroke="currentColor" strokeWidth="2.8" />
        </svg>
      );
    case 'cornerBrackets':
      // Structured framing arcs inspired by modular pattern system
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 13V7H11" stroke="currentColor" strokeWidth="3" />
          <path d="M21 7H27V13" stroke="currentColor" strokeWidth="3" />
          <path d="M27 19V25H21" stroke="currentColor" strokeWidth="3" />
          <path d="M11 25H5V19" stroke="currentColor" strokeWidth="3" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      );
  }
}

/**
 * Signature layered blue wave graphic entering from the left edge and
 * converging sharply to a thin horizontal axis line extending rightward.
 * Faithfully reflects Reference Image 01 (Design_dad47ed8.png).
 */
export function HeroWaveGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 540"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <g className="animate-qic-wave-drift">
        {/* Outermost soft sky-blue wave band */}
        <path
          d="M0 16 C210 16, 330 262, 600 270 C330 278, 210 524, 0 524 Z"
          fill="#7DB4FA"
        />
        {/* Second layered tint */}
        <path
          d="M0 78 C200 78, 325 262, 600 270 C325 278, 200 462, 0 462 Z"
          fill="#4A93F6"
        />
        {/* Third saturated primary-blue band */}
        <path
          d="M0 140 C190 140, 320 263, 600 270 C320 277, 190 400, 0 400 Z"
          fill="#1B76F3"
        />
        {/* Core deep cobalt convergence band */}
        <path
          d="M0 202 C180 202, 315 264, 600 270 C315 276, 180 338, 0 338 Z"
          fill="#005DE2"
        />
      </g>
    </svg>
  );
}

/**
 * Custom geometric artwork for the 3 homepage service pillars.
 */
export function ServicePillarGraphic({
  variant,
}: {
  variant: 'design' | 'develop' | 'manage-grow';
}) {
  if (variant === 'design') {
    return (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-full" aria-hidden="true">
        <rect width="280" height="180" fill="#EEF4FE" />
        <g className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" style={{ transformOrigin: '140px 90px' }}>
          <path d="M56 144A84 84 0 0 1 140 60V144H56Z" fill="#0D6DF2" fillOpacity="0.16" />
          <path d="M84 144A56 56 0 0 1 140 88V144H84Z" fill="#0D6DF2" fillOpacity="0.32" />
          <path d="M140 36A54 54 0 0 1 194 90" stroke="#0D6DF2" strokeWidth="14" />
          <path d="M140 144A54 54 0 0 0 194 90" stroke="#021C41" strokeWidth="14" />
          <circle cx="140" cy="90" r="16" fill="#0D6DF2" />
          <path d="M214 36V76H254" stroke="#021C41" strokeWidth="6" />
          <path d="M26 144V104" stroke="#0D6DF2" strokeWidth="6" />
        </g>
      </svg>
    );
  }
  if (variant === 'develop') {
    return (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-full" aria-hidden="true">
        <rect width="280" height="180" fill="#F4F7FC" />
        <g className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" style={{ transformOrigin: '140px 90px' }}>
          {/* Inspired by Quote in Code's distinctive logo arc geometry */}
          <path d="M72 48C72 34.7 82.7 24 96 24H128V82H72V48Z" fill="#0D6DF2" />
          <path d="M128 82C152 82 168 62 168 38V24H192V38C192 75 166 106 128 106V82Z" fill="#0D6DF2" />
          <path d="M72 90C72 128 100 156 128 156V132C110 132 96 114 96 90H72Z" fill="#021C41" />
          <path d="M128 96C166 96 192 122 192 156H168C168 134 150 120 128 120V96Z" fill="#0D6DF2" fillOpacity="0.45" />
          <path d="M214 58L244 90L214 122" stroke="#021C41" strokeWidth="8" />
          <line x1="32" y1="90" x2="60" y2="90" stroke="#0D6DF2" strokeWidth="4" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 180" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="280" height="180" fill="#021C41" />
      <g className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" style={{ transformOrigin: '140px 90px' }}>
        <path d="M44 152A64 64 0 0 1 108 88" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="12" />
        <path d="M84 152A64 64 0 0 1 148 88" stroke="#4A93F6" strokeWidth="12" />
        <path d="M124 152A64 64 0 0 1 188 88" stroke="#0D6DF2" strokeWidth="12" />
        <path d="M174 44H224V94" stroke="#FFFFFF" strokeWidth="10" />
        <circle cx="174" cy="44" r="9" fill="#0D6DF2" />
        <circle cx="224" cy="94" r="7" fill="#4A93F6" />
        <line x1="28" y1="152" x2="252" y2="152" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Reusable geometric SVG cover art for secondary case studies, blog articles,
 * and service detail visual panels.
 */
export function GeometricPatternCover({
  variant = 'blue-lattice',
  className = 'w-full h-full',
}: {
  variant?: 'navy-arcs' | 'blue-lattice' | 'slate-modules' | 'arc-grid' | 'concentric' | 'signal' | 'modules' | 'flow';
  className?: string;
}) {
  if (variant === 'navy-arcs' || variant === 'flow') {
    return (
      <svg viewBox="0 0 480 320" fill="none" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="320" fill="#021C41" />
        <path d="M0 320A220 220 0 0 1 220 100V320H0Z" fill="#0D6DF2" fillOpacity="0.18" />
        <path d="M80 320A140 140 0 0 1 220 180" stroke="#0D6DF2" strokeWidth="18" />
        <path d="M220 180A140 140 0 0 0 360 40" stroke="#4A93F6" strokeWidth="18" />
        <circle cx="360" cy="40" r="14" fill="#FFFFFF" />
        <path d="M300 220A70 70 0 1 1 440 220" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="10" />
        <circle cx="370" cy="220" r="18" fill="#0D6DF2" />
      </svg>
    );
  }
  if (variant === 'blue-lattice' || variant === 'arc-grid') {
    return (
      <svg viewBox="0 0 480 320" fill="none" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="320" fill="#EEF4FE" />
        {[0, 1, 2, 3].map((col) =>
          [0, 1, 2].map((row) => {
            const x = 40 + col * 104;
            const y = 26 + row * 96;
            const isAlt = (col + row) % 2 === 0;
            return (
              <g key={`${col}-${row}`} transform={`translate(${x}, ${y})`}>
                <rect width="84" height="76" fill={isAlt ? '#FFFFFF' : '#DCEAFF'} />
                {isAlt ? (
                  <path d="M16 60A44 44 0 0 1 60 16" stroke="#0D6DF2" strokeWidth="11" />
                ) : (
                  <path d="M24 16A44 44 0 0 0 68 60" stroke="#021C41" strokeWidth="11" />
                )}
              </g>
            );
          })
        )}
      </svg>
    );
  }
  if (variant === 'concentric') {
    return (
      <svg viewBox="0 0 480 320" fill="none" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="320" fill="#F4F7FC" />
        <circle cx="240" cy="160" r="120" stroke="#DCEAFF" strokeWidth="22" />
        <path d="M240 40A120 120 0 0 1 360 160" stroke="#0D6DF2" strokeWidth="22" />
        <path d="M120 160A120 120 0 0 0 240 280" stroke="#021C41" strokeWidth="22" />
        <circle cx="240" cy="160" r="56" stroke="#0D6DF2" strokeWidth="14" strokeDasharray="88 88" />
        <circle cx="240" cy="160" r="18" fill="#021C41" />
      </svg>
    );
  }
  if (variant === 'signal') {
    return (
      <svg viewBox="0 0 480 320" fill="none" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="320" fill="#0D6DF2" />
        <path d="M70 250C150 250 190 190 190 110" stroke="#FFFFFF" strokeWidth="22" />
        <path d="M410 70C330 70 290 130 290 210" stroke="#021C41" strokeOpacity="0.65" strokeWidth="22" />
        <path d="M140 250C195 250 230 210 230 155" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="16" />
        <path d="M340 70C285 70 250 110 250 165" stroke="#FFFFFF" strokeWidth="16" />
        <circle cx="240" cy="160" r="14" fill="#FFFFFF" />
      </svg>
    );
  }
  // modules / slate-modules
  return (
    <svg viewBox="0 0 480 320" fill="none" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="480" height="320" fill="#F4F7FC" />
      <rect x="44" y="40" width="176" height="110" fill="#FFFFFF" stroke="#DCEAFF" strokeWidth="2" />
      <path d="M76 118A46 46 0 0 1 168 118" stroke="#0D6DF2" strokeWidth="12" />
      <rect x="240" y="40" width="196" height="240" fill="#021C41" />
      <path d="M276 124A62 62 0 0 1 400 124" stroke="#4A93F6" strokeWidth="14" />
      <path d="M400 196A62 62 0 0 1 276 196" stroke="#FFFFFF" strokeWidth="14" />
      <circle cx="338" cy="160" r="12" fill="#0D6DF2" />
      <rect x="44" y="170" width="176" height="110" fill="#0D6DF2" />
      <path d="M90 250A42 42 0 0 1 132 208H174" stroke="#FFFFFF" strokeWidth="12" />
    </svg>
  );
}

/**
 * Subtle geometric pattern overlay for the deep navy footer and contact page backdrop.
 */
export function FooterBrandPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      className={className}
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <path d="M360 400A240 240 0 0 1 600 160" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="36" />
      <path d="M440 400A160 160 0 0 1 600 240" stroke="#0D6DF2" strokeOpacity="0.16" strokeWidth="24" />
      <path d="M240 120A72 72 0 0 1 384 120" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="16" />
      <path d="M384 190A72 72 0 0 1 240 190" stroke="#0D6DF2" strokeOpacity="0.12" strokeWidth="16" />
      <circle cx="520" cy="86" r="24" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="6" />
    </svg>
  );
}

/**
 * Exact animated SVG hero background ported from quote-in-code-background.html.
 * Convergence tip sits at (600, 430) in viewBox "0 90 1440 680" — exact 50% vertical center.
 */
const HERO_CURVES: { y0: number; color: string; delay: number }[] = [
  { y0: 110, color: '#ffffff', delay: -2.5 },
  { y0: 750, color: '#9fd8ff', delay: -3.4 },
  { y0: 185, color: '#9fd8ff', delay: 0.0 },
  { y0: 675, color: '#ffffff', delay: -0.9 },
  { y0: 260, color: '#ffffff', delay: -1.0 },
  { y0: 600, color: '#9fd8ff', delay: -1.9 },
  { y0: 335, color: '#9fd8ff', delay: -2.0 },
  { y0: 525, color: '#ffffff', delay: -2.9 },
];

function cubicBezierPoint(y0: number, t: number): [number, number] {
  // Cubic bezier: P0(0, y0), P1(300, y0), P2(300, 430), P3(600, 430)
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  const x = 3 * uu * t * 300 + 3 * u * tt * 300 + ttt * 600;
  const y = uuu * y0 + 3 * uu * t * y0 + 3 * u * tt * 430 + ttt * 430;
  return [x, y];
}

export function HeroAnimatedBackground({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const idQe = `${uid}-qe`;
  const idQl = `${uid}-ql`;
  const idD = `${uid}-d`;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const VB_X = 0;
    const VB_Y = 90;
    const VB_W = 1440;
    const VB_H = 680;
    const PERIOD = 3.6;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;

    const drawFrame = (timeSec: number) => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      // Match SVG preserveAspectRatio="xMinYMid slice"
      const scale = Math.max(w / VB_W, h / VB_H);
      const offsetX = 0; // xMin
      const offsetY = (h - VB_H * scale) * 0.5; // YMid

      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);
      ctx.translate(-VB_X, -VB_Y);

      // 8 pulsing comet strokes along the exact cubic bezier paths
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (const curve of HERO_CURVES) {
        const phase = (((timeSec - curve.delay) % PERIOD) + PERIOD) % PERIOD;
        const progress = phase / PERIOD; // 0 -> 1 travelling from x=0 to x=600
        const tEnd = progress * 1.09;
        const tStart = tEnd - 0.09;

        const clampedStart = Math.max(0, tStart);
        const clampedEnd = Math.min(1, tEnd);
        if (clampedEnd <= clampedStart) continue;

        ctx.strokeStyle = curve.color;
        ctx.beginPath();
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
          const t = clampedStart + ((clampedEnd - clampedStart) * i) / steps;
          const [px, py] = cubicBezierPoint(curve.y0, t);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Travelling light highlight along the horizontal #ql axis beam (y=428, height=4, width=180)
      const beamPhase = (((timeSec % PERIOD) + PERIOD) % PERIOD) / PERIOD;
      const rx = 440 + beamPhase * 1020;
      const beamGrad = ctx.createLinearGradient(rx, 0, rx + 180, 0);
      beamGrad.addColorStop(0, 'rgba(159, 216, 255, 0)');
      beamGrad.addColorStop(0.6, 'rgba(159, 216, 255, 1)');
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(rx, 428, 180, 4);

      ctx.restore();
    };

    if (prefersReduced) {
      drawFrame(1.4);
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className={`relative qic-bg ${className}`} aria-hidden="true">
      <svg
        aria-hidden="true"
        viewBox="0 90 1440 680"
        preserveAspectRatio="xMinYMid slice"
        className="block w-full h-full"
      >
        <defs>
          <linearGradient id={idQe} gradientUnits="userSpaceOnUse" x1="0" x2="600" y1="0" y2="1">
            <stop offset="0.65" stopColor="#fff" />
            <stop offset="1" stopColor="#6cc4ff" />
          </linearGradient>
          <linearGradient id={idQl} gradientUnits="userSpaceOnUse" x1="470" x2="900" y1="0" y2="1">
            <stop offset="0" stopColor="#6cc4ff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#6cc4ff" stopOpacity="0.7" />
            <stop offset="0.4" stopColor="#4aa6fa" stopOpacity="0.6" />
            <stop offset="1" stopColor="#0d6ef2" />
          </linearGradient>
          <linearGradient id={idD} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="1">
            <stop offset="0" stopColor="#0a46c8" stopOpacity="0.36" />
            <stop offset="0.55" stopColor="#0d6ef2" stopOpacity="0.36" />
            <stop offset="1" stopColor="#6cc4ff" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        <path d="M0 110C300 110 300 430 600 430C300 430 300 750 0 750Z" fill={`url(#${idD})`} />
        <path d="M0 185C300 185 300 430 600 430C300 430 300 675 0 675Z" fill={`url(#${idD})`} />
        <path d="M0 260C300 260 300 430 600 430C300 430 300 600 0 600Z" fill={`url(#${idD})`} />
        <path d="M0 335C300 335 300 430 600 430C300 430 300 525 0 525Z" fill={`url(#${idD})`} />

        {HERO_CURVES.map((c) => (
          <path
            key={c.y0}
            d={`M0 ${c.y0}C300 ${c.y0} 300 430 600 430`}
            fill="none"
            stroke={`url(#${idQe})`}
            strokeWidth="1.5"
          />
        ))}

        <rect x="470" y="428.5" width="970" height="3" fill={`url(#${idQl})`} />
      </svg>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full block"
      />
    </div>
  );
}

/**
 * Symmetrical curved white/blue connector lines branching down into 3 hollow circular dots
 * positioned above the 3 white service cards in the deep navy section.
 */
export function ServiceBranchConnectors({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 130"
      fill="none"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="qic-branch-grad" x1="600" y1="0" x2="600" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {/* Left branch fanning to center of col 1 (x ≈ 190) */}
      <path
        d="M582 0 C582 68, 190 22, 190 108"
        stroke="url(#qic-branch-grad)"
        strokeWidth="1.4"
      />
      <path
        d="M590 0 C590 58, 224 28, 224 108"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      {/* Center vertical spine */}
      <path d="M596 0 C596 42, 598 70, 600 108" stroke="url(#qic-branch-grad)" strokeWidth="1.4" />
      <path d="M604 0 C604 42, 602 70, 600 108" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
      {/* Right branch fanning to center of col 3 (x ≈ 1010) */}
      <path
        d="M618 0 C618 68, 1010 22, 1010 108"
        stroke="url(#qic-branch-grad)"
        strokeWidth="1.4"
      />
      <path
        d="M610 0 C610 58, 976 28, 976 108"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* 3 Circular endpoints sitting at top edge of the 3 cards */}
      <circle cx="190" cy="116" r="7" fill="#FFFFFF" stroke="#021C41" strokeWidth="2.5" />
      <circle cx="600" cy="116" r="7" fill="#FFFFFF" stroke="#021C41" strokeWidth="2.5" />
      <circle cx="1010" cy="116" r="7" fill="#FFFFFF" stroke="#021C41" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Airy circular modular arc rosette matching the pale-blue geometric emblem
 * centered inside each white service card on the deep navy band.
 */
export function ServiceRosettePattern({
  variant = 'design',
  className = '',
}: {
  variant?: 'design' | 'develop' | 'manage-grow';
  className?: string;
}) {
  const rotationOffset = variant === 'develop' ? 22.5 : variant === 'manage-grow' ? 45 : 0;
  const segments = Array.from({ length: 8 }, (_, i) => i * 45 + rotationOffset);

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g className="transition-transform duration-700 ease-out group-hover:rotate-[15deg]" style={{ transformOrigin: '90px 90px' }}>
        {segments.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 90 90)`}>
            <path
              d="M90 18 A44 44 0 0 1 134 62"
              stroke="#C9DFFB"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M90 42 A26 26 0 0 1 116 68"
              stroke="#DCEBFF"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="90" cy="18" r="3" fill="#FFFFFF" fillOpacity="0.65" />
          </g>
        ))}
        <circle cx="90" cy="90" r="14" fill="#FFFFFF" />
        <circle cx="90" cy="90" r="8" stroke="#C9DFFB" strokeWidth="3" strokeDasharray="12 10" />
      </g>
    </svg>
  );
}

/**
 * Giant edge-to-edge primary blue (#0D6DF2) Quote in Code mark + wordmark
 * spanning the bottom of the deep navy footer.
 */
export function FooterHugeWordmark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1280 170"
      fill="none"
      className={`w-full h-auto block ${className}`}
      role="img"
      aria-label="Quote in Code"
    >
      {/* Crisp geometric Quote in Code arc mark matching quote_in_code_logo_8ac2fdcf.png */}
      <g transform="translate(4, 18)">
        <rect x="0" y="0" width="28" height="132" rx="14" fill="#0D6DF2" />
        <path
          d="M28 66 C66 66, 94 40, 94 6"
          stroke="#0D6DF2"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M28 66 C66 66, 94 92, 94 126"
          stroke="#0D6DF2"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M90 36 A30 30 0 0 1 90 96"
          stroke="#0D6DF2"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Bold Parkinsans Wordmark spanning full remaining container width */}
      <text
        x="150"
        y="138"
        fill="#0D6DF2"
        fontFamily="Parkinsans, system-ui, -apple-system, sans-serif"
        fontSize="158"
        fontWeight="600"
        letterSpacing="-6"
      >
        Quote in Code
      </text>
    </svg>
  );
}
