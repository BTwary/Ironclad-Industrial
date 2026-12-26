export default function FlowRibbon() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Industrial blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 65% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 65% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Sweeping tension / rope strands */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute right-[-12%] top-1/2 h-[120%] w-[105%] -translate-y-1/2"
      >
        <defs>
          <linearGradient id="strandBase" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0" />
            <stop offset="28%" stopColor="#334155" stopOpacity="0.55" />
            <stop offset="68%" stopColor="#64748B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0B1F33" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="safetyFlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
            <stop offset="35%" stopColor="#FB923C" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#F97316" stopOpacity="1" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="amberThin" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0" />
            <stop offset="50%" stopColor="#FDBA74" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>

          <filter id="glow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="18" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer dark silk bands — sweep in */}
        <path
          d="M120 590 C 420 560, 610 420, 840 330 C 1040 252, 1220 248, 1480 300"
          pathLength={1}
          className="flow-draw"
          stroke="url(#strandBase)"
          strokeWidth="96"
          strokeLinecap="round"
          style={{ animationDelay: '80ms' }}
        />
        <path
          d="M160 640 C 470 610, 680 470, 920 375 C 1110 300, 1280 295, 1500 345"
          pathLength={1}
          className="flow-draw"
          stroke="url(#strandBase)"
          strokeWidth="38"
          strokeLinecap="round"
          opacity="0.7"
          style={{ animationDelay: '200ms' }}
        />
        <path
          d="M90 500 C 390 455, 590 330, 820 248 C 1030 172, 1210 185, 1460 235"
          pathLength={1}
          className="flow-draw"
          stroke="url(#strandBase)"
          strokeWidth="24"
          strokeLinecap="round"
          opacity="0.55"
          style={{ animationDelay: '320ms' }}
        />

        {/* Primary safety-orange kinetic ribbon — draws in + pulses */}
        <path
          pathLength={1}
          className="flow-draw"
          d="M140 612 C 440 580, 630 438, 860 345 C 1055 267, 1235 262, 1480 315"
          stroke="url(#safetyFlow)"
          strokeWidth="9"
          strokeLinecap="round"
          filter="url(#glow)"
          style={{ animationDelay: '380ms' }}
        />

        {/* Travelling pulse along the primary ribbon */}
        <path
          d="M140 612 C 440 580, 630 438, 860 345 C 1055 267, 1235 262, 1480 315"
          pathLength={1}
          className="flow-dash"
          stroke="url(#safetyFlow)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#glow)"
          style={{
            animationDelay: '900ms, 900ms',
            animationDuration: '5.5s, 0.9s',
          }}
        />

        {/* Braided parallel strands — draw in, then drift + flow */}
        <path
          d="M130 596 C 432 566, 622 425, 852 333 C 1048 256, 1230 252, 1480 304"
          pathLength={1}
          className="flow-draw"
          stroke="url(#amberThin)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDelay: '480ms' }}
        />
        <path
          d="M130 596 C 432 566, 622 425, 852 333 C 1048 256, 1230 252, 1480 304"
          pathLength={1}
          className="flow-dash"
          stroke="url(#amberThin)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            animationDelay: '1100ms, 1100ms',
            animationDuration: '6.5s, 0.9s',
          }}
        />

        <path
          d="M150 626 C 448 594, 640 452, 870 358 C 1062 281, 1242 276, 1484 328"
          pathLength={1}
          className="flow-draw"
          stroke="url(#amberThin)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDelay: '560ms' }}
        />
        <path
          d="M150 626 C 448 594, 640 452, 870 358 C 1062 281, 1242 276, 1484 328"
          pathLength={1}
          className="flow-dash"
          stroke="url(#amberThin)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            animationDelay: '1400ms, 1400ms',
            animationDuration: '7.5s, 0.9s',
          }}
        />

        <path
          d="M120 560 C 410 520, 590 388, 815 292 C 1010 212, 1190 220, 1450 270"
          pathLength={1}
          className="flow-draw"
          stroke="url(#safetyFlow)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
          style={{ animationDelay: '640ms' }}
        />
        <path
          d="M120 560 C 410 520, 590 388, 815 292 C 1010 212, 1190 220, 1450 270"
          pathLength={1}
          className="flow-dash"
          stroke="url(#safetyFlow)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
          style={{
            animationDelay: '1700ms, 1700ms',
            animationDuration: '8.5s, 0.9s',
          }}
        />
      </svg>

      {/* Radial depth vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(249,115,22,0.14),transparent_45%)]" />
    </div>
  );
}