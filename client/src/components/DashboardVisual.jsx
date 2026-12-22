import Icon from "./Icon.jsx";

// "Project cockpit" mock-up for the "Who we help" section.
// Bars, chart and rings animate in when the parent <Reveal> scrolls into view.

const PHASES = [
  { name: "Discovery", value: 100 },
  { name: "Strategy", value: 100 },
  { name: "MVP build", value: 68 },
  { name: "Launch", value: 24 },
];

const TEAM = [
  { initials: "AI", hue: 215 },
  { initials: "PM", hue: 195 },
  { initials: "UX", hue: 245 },
  { initials: "BD", hue: 175 },
];

const ACTIVITY = [
  { icon: "check", tone: "ok", text: "MVP scope approved by founders", time: "09:42" },
  { icon: "brain", tone: "", text: "AI model benchmark completed", time: "11:15" },
  { icon: "chart", tone: "", text: "Market validation report shared", time: "14:03" },
  { icon: "rocket", tone: "warm", text: "Launch plan drafted for review", time: "16:30" },
];

// Smooth growth curve for the chart
const POINTS = [[0, 92], [40, 84], [80, 88], [120, 70], [160, 62], [200, 66], [240, 44], [280, 36], [320, 22]];
const line = POINTS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

function Ring({ value, label, sub }) {
  const r = 22, c = 2 * Math.PI * r;
  return (
    <div className="dash-card dash-kpi">
      <svg viewBox="0 0 56 56" className="dash-ring" aria-hidden="true">
        <circle cx="28" cy="28" r={r} className="ring-track" />
        <circle cx="28" cy="28" r={r} className="ring-value" style={{ "--c": c, "--off": c * (1 - value / 100) }} />
      </svg>
      <div><p className="dash-big">{label}</p><p className="dash-sub">{sub}</p></div>
    </div>
  );
}

export default function DashboardVisual() {
  return (
    <div className="visual dash" aria-label="Example project dashboard showing roadmap progress, demand growth and team" role="img">
      <div className="dash-glow" />

      <div className="dash-top">
        <span className="dash-dots"><i /><i /><i /></span>
        <span className="dash-title">Project cockpit</span>
        <span className="dash-live"><span />Live</span>
      </div>

      <div className="dash-card">
        <div className="dash-head"><span className="label">Roadmap</span><span className="dash-sub">Week 7 of 12</span></div>
        <ul className="dash-bars">
          {PHASES.map(p => (
            <li key={p.name}>
              <span>{p.name}</span>
              <span className="bar"><span style={{ "--w": `${p.value}%` }} /></span>
              <span className="pct">{p.value}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="dash-card dash-grow">
        <div className="dash-head">
          <span className="label">Validated demand</span>
          <span className="dash-chip"><Icon name="chart" /> +38%</span>
        </div>
        <svg className="dash-chart" viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="oklch(70% .18 245)" stopOpacity=".45" />
              <stop offset="1" stopColor="oklch(70% .18 245)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="dash-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="oklch(65% .21 256)" />
              <stop offset="1" stopColor="oklch(85% .12 220)" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map(y => <line key={y} x1="0" x2="320" y1={y} y2={y} className="grid-line" />)}
          <path d={`${line} L320 100 L0 100 Z`} fill="url(#dash-area)" className="chart-area" />
          <path d={line} fill="none" stroke="url(#dash-line)" strokeWidth="2.5" className="chart-line" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="dash-axis"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span></div>
      </div>

      <div className="dash-row">
        <Ring value={68} label="12 wks" sub="Time to MVP" />
        <Ring value={85} label="7" sub="AI use cases" />
      </div>

      <div className="dash-card dash-grow">
        <div className="dash-head"><span className="label">Recent activity</span><span className="dash-sub">Today</span></div>
        <ul className="dash-feed">
          {ACTIVITY.map(a => (
            <li key={a.text}>
              <span className={`feed-icon ${a.tone}`}><Icon name={a.icon} /></span>
              <span className="feed-text">{a.text}</span>
              <span className="feed-time">{a.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="dash-card dash-team">
        <div className="avatars">
          {TEAM.map(t => (
            <span key={t.initials} style={{ background: `linear-gradient(135deg, hsl(${t.hue} 90% 60%), hsl(${t.hue + 30} 80% 40%))` }}>{t.initials}</span>
          ))}
        </div>
        <p className="dash-sub"><strong>4 experts</strong> on your project</p>
        <Icon name="check" />
      </div>
    </div>
  );
}
