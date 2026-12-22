import Icon from "./Icon.jsx";

/*
  "Connecting" diagram: two hubs (left + right) with satellite chips,
  linked through a glowing core. Light pulses travel along the curves.
  Props let each page change the words and icons.
*/
const DEFAULT = {
  left: { icon: "cpu", label: "Technology", chips: ["AI", "Data", "Cloud"] },
  center: { label: "Value" },
  right: { icon: "briefcase", label: "Business", chips: ["Strategy", "Growth", "ROI"] },
};

const W = 600, H = 380;
const L = { x: 155, y: 190 }, C = { x: 300, y: 190 }, R = { x: 445, y: 190 };
const CHIP_Y = [70, 190, 310];

const curve = (a, b) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

function Chip({ x, y, text }) {
  const w = text.length * 8.2 + 26;
  return (
    <g className="cv-chip">
      <rect x={x - w / 2} y={y - 14} width={w} height={28} rx={14} />
      <circle cx={x - w / 2 + 12} cy={y} r={3} />
      <text x={x + 5} y={y + 4.5} textAnchor="middle">{text}</text>
    </g>
  );
}

function Hub({ x, y, icon, label }) {
  return (
    <g className="cv-hub">
      <circle cx={x} cy={y} r={52} className="cv-hub-halo" />
      <circle cx={x} cy={y} r={40} className="cv-hub-body" />
      <Icon name={icon} className="cv-icon" x={x - 16} y={y - 16} width={32} height={32} />
      <text x={x} y={y + 76} textAnchor="middle" className="cv-hub-label">{label}</text>
    </g>
  );
}

export default function ConnectVisual({ left = DEFAULT.left, center = DEFAULT.center, right = DEFAULT.right, style }) {
  const leftChips = left.chips.map((t, i) => ({ t, x: 60, y: CHIP_Y[i] }));
  const rightChips = right.chips.map((t, i) => ({ t, x: W - 60, y: CHIP_Y[i] }));
  const flows = [
    ...leftChips.map(c => curve({ x: c.x + 30, y: c.y }, L)),
    curve(L, C), curve(C, R),
    ...rightChips.map(c => curve(R, { x: c.x - 34, y: c.y })),
  ];

  return (
    <div className="visual cv" style={style} role="img"
      aria-label={`${left.label} and ${right.label} connected through ${center.label}`}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <pattern id="cv-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" className="cv-dot" />
          </pattern>
          <linearGradient id="cv-flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="oklch(65% .21 256)" />
            <stop offset="1" stopColor="oklch(85% .12 220)" />
          </linearGradient>
          <radialGradient id="cv-core">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="oklch(82% .13 225)" />
            <stop offset="1" stopColor="oklch(55% .2 258)" />
          </radialGradient>
          <filter id="cv-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        <rect width={W} height={H} fill="url(#cv-dots)" />

        {/* flowing connections */}
        {flows.map((d, i) => (
          <g key={i} className={i === leftChips.length || i === leftChips.length + 1 ? "cv-main" : undefined}>
            <path d={d} className="cv-line" />
            <path d={d} className="cv-flow" stroke="url(#cv-flow)" style={{ animationDelay: `${-i * 0.4}s` }} />
            <circle r="3.5" className="cv-pulse">
              <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${-i * 0.37}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        ))}

        {leftChips.map(c => <Chip key={c.t} x={c.x} y={c.y} text={c.t} />)}
        {rightChips.map(c => <Chip key={c.t} x={c.x} y={c.y} text={c.t} />)}

        <Hub {...L} icon={left.icon} label={left.label} />
        <Hub {...R} icon={right.icon} label={right.label} />

        {/* glowing core */}
        <g className="cv-core">
          <circle cx={C.x} cy={C.y} r="44" className="cv-ripple" />
          <circle cx={C.x} cy={C.y} r="44" className="cv-ripple" style={{ animationDelay: "1.5s" }} />
          <circle cx={C.x} cy={C.y} r="30" fill="oklch(70% .18 245)" filter="url(#cv-blur)" opacity=".8" />
          <circle cx={C.x} cy={C.y} r="22" fill="url(#cv-core)" />
          <text x={C.x} y={C.y + 76} textAnchor="middle" className="cv-core-label">{center.label}</text>
        </g>
      </svg>
    </div>
  );
}
