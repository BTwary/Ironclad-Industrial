import { useId } from 'react';
import { useInView } from '../../hooks/useInView';

interface FlowDividerProps {
  direction?: 'converge' | 'diverge';
  tone?: 'light' | 'dark';
  className?: string;
}

interface DividerStrand {
  d: string;
  width: number;
  opacity: number;
  accent: boolean;
  band: boolean;
  delay: number;
  flowDelay: number;
  flowDuration: number;
}

function buildStrands(
  direction: 'converge' | 'diverge'
): { strands: DividerStrand[]; focalTop: string } {
  const count = 17;
  const focal = direction === 'converge' ? { x: 720, y: 118 } : { x: 720, y: 2 };
  const outerY = direction === 'converge' ? -2 : 122;

  const strands: DividerStrand[] = [];

  for (let i = 0; i < count; i++) {
    const outer = { x: (1440 * (i + 0.5)) / count, y: outerY };
    const c1 = {
      x: outer.x + (focal.x - outer.x) * 0.14,
      y: outer.y + (focal.y - outer.y) * 0.55,
    };
    const c2 = {
      x: focal.x + (outer.x - focal.x) * 0.14,
      y: focal.y - (focal.y - outer.y) * 0.45,
    };

    const d =
      direction === 'converge'
        ? `M ${outer.x} ${outer.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${focal.x} ${focal.y}`
        : `M ${focal.x} ${focal.y} C ${c2.x} ${c2.y}, ${c1.x} ${c1.y}, ${outer.x} ${outer.y}`;

    const accent = i % 3 === 0;
    const band = i % 5 === 2;

    strands.push({
      d,
      width: band ? 9 : accent ? 2.5 : 1,
      opacity: band ? 0.12 : accent ? 0.75 : 0.28,
      accent,
      band,
      delay: 30 + i * 38,
      flowDelay: 450 + i * 55,
      flowDuration: 4.5 + (i % 4) * 0.9,
    });
  }

  return { strands, focalTop: direction === 'converge' ? '100%' : '0%' };
}

export default function FlowDivider({
  direction = 'diverge',
  tone = 'light',
  className = '',
}: FlowDividerProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const { strands, focalTop } = buildStrands(direction);

  const base = tone === 'dark' ? '#CBD5E1' : '#64748B';

  // Brightness ramps toward the focal end in both directions.
  const y1 = direction === 'diverge' ? '0%' : '100%';
  const y2 = direction === 'diverge' ? '100%' : '0%';

  return (
    <div
      ref={ref}
      className={`flow-scene relative h-16 w-full overflow-hidden sm:h-24 ${
        inView ? 'is-active' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`fd-base-${uid}`} x1="0" y1={y1} x2="0" y2={y2}>
            <stop offset="0%" stopColor={base} stopOpacity="0" />
            <stop offset="50%" stopColor={base} stopOpacity="0.55" />
            <stop offset="100%" stopColor={base} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`fd-accent-${uid}`} x1="0" y1={y1} x2="0" y2={y2}>
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0" />
            <stop offset="50%" stopColor="#F97316" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="1" />
          </linearGradient>
        </defs>

        {strands.map((s, i) => (
          <g key={i}>
            <path
              d={s.d}
              pathLength={1}
              className="flow-draw"
              stroke={
                s.accent || s.band
                  ? `url(#fd-accent-${uid})`
                  : `url(#fd-base-${uid})`
              }
              strokeWidth={s.width}
              strokeOpacity={s.opacity}
              strokeLinecap="round"
              style={{ animationDelay: `${s.delay}ms` }}
            />

            <path
              d={s.d}
              pathLength={1}
              className="flow-dash"
              stroke={`url(#fd-accent-${uid})`}
              strokeWidth={s.accent ? 2 : 1}
              strokeOpacity={s.accent ? 0.95 : 0.55}
              strokeLinecap="round"
              style={{
                animationDelay: `${s.flowDelay}ms, ${s.flowDelay}ms`,
                animationDuration: `${s.flowDuration}s, 0.9s`,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Focal node: merges to / originates from this one point */}
      <span
        className="focal-ring absolute h-3 w-3 rounded-full border border-safety"
        style={{ left: '50%', top: focalTop }}
      />
      <span
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-safety shadow-[0_0_12px_rgba(249,115,22,0.9)]"
        style={{ left: '50%', top: focalTop }}
      />
    </div>
  );
}