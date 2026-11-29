import { education } from "../../data/skills";

/* Animated illustrations: a campus with a floating graduation cap, and a suspension bridge with traffic. */

function MastersArt() {
  return (
    <svg className="art" viewBox="0 0 320 190" role="img" aria-label="Animated illustration of a university hall with a graduation cap floating above it">
      <defs>
        <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC4FF" /><stop offset="1" stopColor="#DFF2FF" /></linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#mSky)" />
      <circle cx="268" cy="40" r="16" fill="#FFE27A" className="sun" />
      <g className="cloud-a" fill="#fff"><ellipse cx="60" cy="42" rx="26" ry="8" /><ellipse cx="78" cy="36" rx="16" ry="8" /></g>
      <rect y="160" width="320" height="30" fill="#6BBE6A" />
      {/* hall */}
      <rect x="70" y="150" width="180" height="12" fill="#CFCABF" />
      <rect x="80" y="140" width="160" height="12" fill="#DDD8CD" />
      {[96, 126, 156, 186, 216].map((x) => (<rect key={x} x={x} y="92" width="12" height="50" fill="#F4F0E6" />))}
      <rect x="86" y="84" width="148" height="10" fill="#E8E3D7" />
      <path d="M80 84 160 52 240 84Z" fill="#F4F0E6" stroke="#CFCABF" strokeWidth="2" />
      <circle cx="160" cy="72" r="6" fill="#2F6BFF" />
      <g className="flag"><rect x="159" y="30" width="2" height="22" fill="#6B6B72" /><path d="M161 30h22l-6 6 6 6h-22z" fill="#E0561E" /></g>
      {/* floating graduation cap */}
      <g className="cap">
        <path d="M120 22 160 6 200 22 160 38Z" fill="#17171B" />
        <path d="M134 29v14c8 6 44 6 52 0V29L160 40Z" fill="#2B2B33" />
        <g className="tassel"><path d="M200 22v22" stroke="#F5B800" strokeWidth="2.5" /><circle cx="200" cy="48" r="4" fill="#F5B800" /></g>
      </g>
      <g className="sparkle" fill="#fff"><path d="M40 90l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" /><path d="M280 100l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /></g>
    </svg>
  );
}

function BachelorsArt() {
  return (
    <svg className="art" viewBox="0 0 320 190" role="img" aria-label="Animated illustration of a suspension bridge with cars crossing a river">
      <defs>
        <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC98A" /><stop offset="1" stopColor="#FFF0D6" /></linearGradient>
        <linearGradient id="bWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA3E8" /><stop offset="1" stopColor="#2A6FB8" /></linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#bSky)" />
      <circle cx="56" cy="46" r="18" fill="#FFF3B0" className="sun" />
      <path d="M0 128C40 96 80 112 120 104C170 92 230 112 320 96V190H0Z" fill="#7CB36C" opacity=".75" />
      <rect y="134" width="320" height="56" fill="url(#bWater)" />
      <g className="waves" stroke="#fff" strokeWidth="2" opacity=".55" fill="none" strokeLinecap="round">
        <path d="M-20 150q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" />
        <path d="M-10 168q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" />
      </g>
      {/* bridge */}
      <g>
        <rect x="88" y="42" width="10" height="96" fill="#D84B2A" />
        <rect x="222" y="42" width="10" height="96" fill="#D84B2A" />
        <rect x="84" y="40" width="18" height="6" fill="#B63A1E" />
        <rect x="218" y="40" width="18" height="6" fill="#B63A1E" />
        <rect x="0" y="108" width="320" height="8" fill="#3B3B44" />
        <rect x="0" y="116" width="320" height="3" fill="#25252B" />
        <path d="M0 100Q44 100 93 44Q160 112 227 44Q276 100 320 100" fill="none" stroke="#D84B2A" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
          const x = 112 + i * 8.6;
          return <line key={i} x1={x} y1={72 + Math.abs(x - 160) * 0.3} x2={x} y2="108" stroke="#D84B2A" strokeWidth="1.2" opacity=".8" />;
        })}
      </g>
      <g className="car c1"><rect x="0" y="99" width="22" height="9" rx="3" fill="#2F6BFF" /><rect x="5" y="94" width="11" height="6" rx="2" fill="#2F6BFF" /><circle cx="5" cy="108" r="3" fill="#111" /><circle cx="17" cy="108" r="3" fill="#111" /></g>
      <g className="car c2"><rect x="0" y="99" width="24" height="9" rx="3" fill="#F5B800" /><rect x="6" y="94" width="12" height="6" rx="2" fill="#F5B800" /><circle cx="6" cy="108" r="3" fill="#111" /><circle cx="18" cy="108" r="3" fill="#111" /></g>
      <g className="hat"><path d="M262 26a20 14 0 0 1 40 0z" fill="#F5B800" /><rect x="256" y="26" width="52" height="6" rx="3" fill="#E0A200" /><rect x="276" y="14" width="8" height="12" fill="#E0A200" /></g>
    </svg>
  );
}

export default function Education() {
  return (
    <div className="pad edu">
      <p className="lead">Civil engineering first, then a master's in applied information technology.</p>
      <div className="edu-grid">
        {education.map((e) => (
          <article key={e.id} className="edu-card">
            {e.id === "masters" ? <MastersArt /> : <BachelorsArt />}
            <div className="edu-body">
              <div className="gpa" aria-label={`GPA ${e.gpa}`}>
                <b>{e.gpa}</b>
                <span>{e.id === "masters" ? "GPA / 4.0" : "GPA"}</span>
              </div>
              <h3>{e.school}</h3>
              <p className="deg">{e.degree}</p>
              <p className="meta">{e.focus}</p>
              <p className="meta">{e.place} · {e.period}</p>
              {e.id === "masters" && <p className="award">{e.note}</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="cred"><b>Credential:</b> AWS Academy Graduate, Data Engineering (40 hours, Nov 2024)</p>
    </div>
  );
}
