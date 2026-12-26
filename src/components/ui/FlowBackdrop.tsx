import { useId } from 'react';
import { useInView } from '../../hooks/useInView';

type Pt = { x: number; y: number };

interface Strand {
  outer: Pt;
  delay: number;
  width: number;
  opacity: number;
  accent: boolean;
  glow: boolean;
  band: boolean;
  flowDelay: number;
  flowDuration: number;
}

function buildStrands(): Strand[] {
  const topCount = 13;
  const sideCount = 3;
  const outers: Pt[] = [];

  for (let i = 0; i < topCount; i++) {
    outers.push({ x: (1440 * (i + 0.5)) / topCount, y: -14 });
  }
  for (let i = 0; i < sideCount; i++) {
    const y = 120 + i * 120;
    outers.push({ x: -14, y });
    outers.push({ x: 1454, y });
  }

  return outers.map((outer, i) => {
    const accent = i % 4 === 0;
    const band = i % 3 === 0;
    return {
      outer,
      delay: 40 + i * 48,
      width: band ? 34 : accent ? 4.5 : 1.5,
      opacity: band ? 0.14 : accent ? 0.8 : 0.26,
      accent,
      glow: accent && i % 8 === 0,
      band,
      flowDelay: 350 + i * 60,
      flowDuration: 5.5 + (i % 5) * 0.8,
    };
  });
}

function pathD(outer: Pt, focal: Pt, variant: 'converge' | 'diverge') {
  const c1 = {
    x: outer.x + (focal.x - outer.x) * 0.15,
    y: outer.y + (focal.y - outer.y) * 0.38,
  };
  const c2 = {
    x: focal.x + (outer.x - focal.x) * 0.18,
    y: focal.y - (focal.y - outer.y) * 0.38,
  };
  return variant === 'converge'
    ? `M ${outer.x} ${outer.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${focal.x} ${focal.y}`
    : `M ${focal.x} ${focal.y} C ${c2.x} ${c2.y}, ${c1.x} ${c1.y}, ${outer.x} ${outer.y}`;
}

interface FlowBackdropProps {
  variant?: 'converge' | 'diverge';
  tone?: 'dark' | 'light';
  focalX?: number;
  focalY?: number;
  className?: string;
}

export default function FlowBackdrop({
  variant = 'converge',
  tone = 'dark',
  focalX = 720,
  focalY = 560,
  className = '',
}: FlowBackdropProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.05);

  const focal: Pt = { x: focalX, y: focalY };
  const strands = buildStrands();
  const stemOuter: Pt = { x: focal.x, y: -14 };

  const lineColor = tone === 'dark' ? '#94A3B8' : '#64748B';
  const bandColor = tone === 'dark' ? '#475569' : '#CBD5E1';
  const accentA = tone === 'dark' ? '#FDBA74' : '#F97316';
  const accentB = tone === 'dark' ? '#F97316' : '#EA580C';

  return (
    <div
      ref={ref}
      className={`flow-scene pointer-events-none absolute inset-0 overflow-hidden ${
        inView ? 'is-active' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`fb-band-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bandColor} stopOpacity="0" />
            <stop offset="60%" stopColor={bandColor} stopOpacity="0.5" />
            <stop offset="100%" stopColor={bandColor} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`fb-line-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0" />
            <stop offset="55%" stopColor={lineColor} stopOpacity="0.85" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`fb-accent-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentA} stopOpacity="0" />
            <stop offset="55%" stopColor={accentA} stopOpacity="0.85" />
            <stop offset="100%" stopColor={accentB} stopOpacity="1" />
          </linearGradient>
          <filter
            id={`fb-glow-${uid}`}
            x="-20%"
            y="-30%"
            width="140%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central stem — the main river trunk */}
        <path
          d={pathD(stemOuter, focal, variant)}
          pathLength={1}
          className="flow-draw"
          stroke={`url(#fb-band-${uid})`}
          strokeWidth={90}
          strokeOpacity={0.09}
          strokeLinecap="round"
        />

        {strands.map((s, i) => {
          const d = pathD(s.outer, focal, variant);
          const baseStroke = s.band
            ? `url(#fb-band-${uid})`
            : s.accent
              ? `url(#fb-accent-${uid})`
              : `url(#fb-line-${uid})`;

          return (
            <g key={i}>
              <path
                d={d}
                pathLength={1}
                className="flow-draw"
                stroke={baseStroke}
                strokeWidth={s.width}
                strokeOpacity={s.opacity}
                strokeLinecap="round"
                filter={s.glow ? `url(#fb-glow-${uid})` : undefined}
                style={{ animationDelay: `${s.delay}ms` }}
              />

              <path
                d={d}
                pathLength={1}
                className="flow-dash"
                stroke={`url(#fb-accent-${uid})`}
                strokeWidth={s.accent ? 2.5 : 1.2}
                strokeOpacity={s.accent ? 0.95 : 0.5}
                strokeLinecap="round"
                style={{
                  animationDelay: `${s.flowDelay}ms, ${s.flowDelay}ms`,
                  animationDuration: `${s.flowDuration}s, 0.9s`,
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Focal glow — the convergence/origin point */}
      <div
        className="focal-glow absolute"
        style={{
          left: `${(focalX / 1440) * 100}%`,
          top: `${(focalY / 600) * 100}%`,
          transform: 'translate(-50%, -50%)',
          width: '420px',
          height: '200px',
          background:
            tone === 'dark'
              ? 'radial-gradient(ellipse at center, rgba(249,115,22,0.30), transparent 70%)'
              : 'radial-gradient(ellipse at center, rgba(249,115,22,0.14), transparent 70%)',
        }}
      />

      {/* Focal ring pulse */}
      <span
        className="focal-ring absolute h-4 w-4 rounded-full border border-safety"
        style={{
          left: `${(focalX / 1440) * 100}%`,
          top: `${(focalY / 600) * 100}%`,
        }}
      />
    </div>
  );
}