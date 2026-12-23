/**
 * Line-art figures for the core disciplines.
 * Strokes use currentColor at different strengths, so one drawing serves both
 * site styles. Accent parts use the theme accent.
 */

interface FigureProps {
  className?: string;
}

const VIEW = '0 0 320 240';
const CX = 160;

const thin = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke' as const,
};

/** Three sources feed one process, which writes to two systems. */
export function AutomationFigure({ className }: FigureProps) {
  const inputs = [
    'M52 62 C 96 62, 100 120, 132 120',
    'M52 120 L 132 120',
    'M52 178 C 96 178, 100 120, 132 120',
  ];
  const outputs = ['M188 120 C 222 120, 226 78, 268 78', 'M188 120 C 222 120, 226 162, 268 162'];

  return (
    <svg viewBox={VIEW} className={className} aria-hidden="true">
      {[...inputs, ...outputs].map((path, index) => (
        <path key={path} d={path} {...thin} strokeDasharray="3 5" className="animate-dash" opacity="0.55" style={{ animationDelay: `${index * -0.3}s` }} />
      ))}

      {[62, 120, 178].map((y) => (
        <g key={y}>
          <rect x="24" y={y - 14} width="28" height="28" rx="3" {...thin} className="fill-[rgb(var(--bg))]" opacity="0.8" />
          <path d={`M32 ${y - 4}h12M32 ${y + 4}h8`} {...thin} opacity="0.5" />
        </g>
      ))}

      {/* The process */}
      <rect x="132" y="92" width="56" height="56" rx="4" {...thin} className="fill-[rgb(var(--bg))]" />
      <rect x="132" y="92" width="56" height="56" rx="4" {...thin} className="text-accent" opacity="0.8" />
      <path d="M146 110h28M146 120h28M146 130h18" {...thin} className="text-accent" />

      {[78, 162].map((y) => (
        <g key={y}>
          <rect x="268" y={y - 16} width="32" height="32" rx="3" {...thin} className="fill-[rgb(var(--bg))]" opacity="0.8" />
          <path d={`M277 ${y}l5 5 9-10`} {...thin} className="text-accent" />
        </g>
      ))}

      {/* Data in motion */}
      {inputs.map((path, index) => (
        <circle key={path} r="2.6" className="motion-dot fill-accent">
          <animateMotion dur="2.8s" begin={`${index * 0.9}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
      {outputs.map((path, index) => (
        <circle key={path} r="2.6" className="motion-dot fill-accent">
          <animateMotion dur="2.4s" begin={`${1.2 + index * 1.1}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
    </svg>
  );
}

/** One managed platform at the top, with every account below it set up and checked. */
export function SupportFigure({ className }: FigureProps) {
  const accounts = [72, CX, 248];
  const links = accounts.map((x) => `M${CX} 92 C ${CX} 128, ${x} 122, ${x} 154`);

  return (
    <svg viewBox={VIEW} className={className} aria-hidden="true">
      {/* The organisation */}
      <rect x="28" y="20" width="264" height="200" rx="10" {...thin} strokeDasharray="2 6" opacity="0.35" />

      {links.map((path, index) => (
        <path key={path} d={path} {...thin} strokeDasharray="3 5" className="animate-dash" opacity="0.55" style={{ animationDelay: `${index * -0.4}s` }} />
      ))}

      {/* The platform: a tenant with its apps */}
      <rect x="126" y="40" width="68" height="52" rx="4" {...thin} className="fill-[rgb(var(--bg))]" />
      <rect x="126" y="40" width="68" height="52" rx="4" {...thin} className="text-accent" opacity="0.8" />
      {[140, 156, 172].map((x) => (
        <rect key={x} x={x} y="52" width="9" height="9" rx="1.5" {...thin} className="text-accent" />
      ))}
      <path d="M140 72h40M140 80h26" {...thin} className="text-accent" opacity="0.7" />

      {/* Accounts, each one checked */}
      {accounts.map((x) => (
        <g key={x}>
          <circle cx={x} cy="174" r="20" {...thin} className="fill-[rgb(var(--bg))]" opacity="0.85" />
          <circle cx={x} cy="168" r="5" {...thin} opacity="0.7" />
          <path d={`M${x - 10} 186 c2 -9 18 -9 20 0`} {...thin} opacity="0.7" />
          <circle cx={x + 16} cy="158" r="7" className="fill-[rgb(var(--bg))] text-accent" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={`M${x + 12.5} 158 l2.5 2.5 4.5 -5`} {...thin} className="text-accent" />
        </g>
      ))}

      {/* Changes going out */}
      {links.map((path, index) => (
        <circle key={path} r="2.6" className="motion-dot fill-accent">
          <animateMotion dur="2.6s" begin={`${index * 0.8}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
    </svg>
  );
}

/** A findings sheet being worked through: each line checked, rated, and signed off. */
export function ReviewFigure({ className }: FigureProps) {
  const rows = [
    { y: 84, tone: 'fill-alert', width: 92 },
    { y: 112, tone: 'fill-warn', width: 74 },
    { y: 140, tone: 'fill-ok', width: 100 },
    { y: 168, tone: 'fill-ok', width: 64 },
  ];

  return (
    <svg viewBox={VIEW} className={className} aria-hidden="true">
      {/* The sheet behind, to suggest a set */}
      <rect x="82" y="22" width="176" height="184" rx="6" {...thin} opacity="0.25" />

      {/* The findings sheet */}
      <rect x="66" y="34" width="176" height="184" rx="6" {...thin} className="fill-[rgb(var(--bg))]" />
      <rect x="66" y="34" width="176" height="184" rx="6" {...thin} opacity="0.7" />
      <path d="M84 56h64" {...thin} className="text-accent" />
      <path d="M84 66h36" {...thin} opacity="0.4" />

      {rows.map((row) => (
        <g key={row.y}>
          <circle cx="88" cy={row.y} r="3.2" className={row.tone} />
          <path d={`M102 ${row.y}h${row.width}`} {...thin} opacity="0.55" />
          <path d={`M216 ${row.y - 1}l3 3 6 -7`} {...thin} className="text-accent" />
        </g>
      ))}

      {/* The line being checked */}
      <rect x="74" y="72" width="160" height="24" rx="3" className="motion-dot fill-accent" opacity="0.1">
        <animate attributeName="y" values="72;100;128;156;72" dur="7s" repeatCount="indefinite" />
      </rect>

      {/* Signed off */}
      <circle cx="242" cy="206" r="20" className="fill-[rgb(var(--bg))] text-accent" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path
        d={`M${CX + 82} 194 l9 4 v7 c0 6 -4 10 -9 12 c-5 -2 -9 -6 -9 -12 v-7 z`}
        {...thin}
        className="text-accent"
      />
      <path d={`M${CX + 78} 206 l3 3 5 -6`} {...thin} className="text-accent" />
    </svg>
  );
}

/** A pipeline board: deals in stages, one of them moving on. */
export function PipelineFigure({ className }: FigureProps) {
  const columns = [
    { x: 40, cards: [64, 96, 128] },
    { x: 128, cards: [64, 96] },
    { x: 216, cards: [64] },
  ];
  const path = 'M72 140 C 100 140, 110 108, 160 108 S 220 76, 248 76';

  return (
    <svg viewBox={VIEW} className={className} aria-hidden="true">
      <rect x="28" y="20" width="264" height="200" rx="10" {...thin} strokeDasharray="2 6" opacity="0.35" />

      {columns.map((column, index) => (
        <g key={column.x}>
          <path d={`M${column.x} 46h${index === 1 ? 40 : 30}`} {...thin} className={index === 2 ? 'text-accent' : undefined} opacity={index === 2 ? 1 : 0.5} />
          {column.cards.map((y) => (
            <g key={y}>
              <rect x={column.x} y={y} width="64" height="24" rx="3" {...thin} className="fill-[rgb(var(--bg))]" opacity="0.85" />
              <path d={`M${column.x + 9} ${y + 12}h${y % 64 === 0 ? 30 : 22}`} {...thin} opacity="0.5" />
            </g>
          ))}
        </g>
      ))}

      {/* The stage that counts */}
      <rect x="216" y="64" width="64" height="24" rx="3" {...thin} className="text-accent" />
      <path d="M262 75l4 4 7 -8" {...thin} className="text-accent" />

      <path d={path} {...thin} strokeDasharray="3 5" className="animate-dash" opacity="0.5" />
      <circle r="2.6" className="motion-dot fill-accent">
        <animateMotion dur="3.4s" repeatCount="indefinite" path={path} />
      </circle>
    </svg>
  );
}
