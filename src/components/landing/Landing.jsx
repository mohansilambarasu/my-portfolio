import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { AppIcon } from "../desktop/Icons";
import { Cube, Gear } from "./Bits";

// Every sticker has a mirror twin: same height, same distance from the centre line, opposite tilt.
// dx = distance from centre (% of width), y = height (% of stage), k = size multiplier.
const PAIRS = [
  { l: { icon: "experience" }, r: { icon: "projects" }, dx: 17, y: 14, k: 1.05, rot: -8, d: 0 },
  { l: { chip: "</>" }, r: { chip: "{ }" }, dx: 34, y: 33, rot: -6, d: 0.6 },
  { l: { icon: "education" }, r: { icon: "skills" }, dx: 38, y: 62, k: 1.05, rot: 7, d: 0.3 },
];

function Sticker({ pair, content, side, size, mobileHide }) {
  const x = 50 + side * pair.dx;
  const rot = side * pair.rot * -1;
  const inner = content.icon ? (
    <AppIcon id={content.icon} size={size * (pair.k ?? 1)} />
  ) : (
    <span className="l-tag">{content.chip}</span>
  );
  return (
    <span
      className={`l-sticker ${content.icon ? "is-icon" : "is-chip"} ${mobileHide ? "m-hide" : ""}`}
      style={{ left: `${x}%`, top: `${pair.y}%`, "--rot": `${rot}deg`, "--d": `${-pair.d}s` }}
      aria-hidden="true"
    >
      {inner}
    </span>
  );
}

export default function Landing({ dark, onToggleTheme, onEnter, zooming, reduced }) {
  const [size, setSize] = useState(84);
  useEffect(() => {
    const f = () => {
      const w = window.innerWidth;
      setSize(w <= 980 ? Math.round(Math.min(w * 0.17, 76)) : Math.round(Math.max(52, Math.min(w * 0.062, window.innerHeight * 0.115, 104))));
    };
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  return (
    <motion.main
      className="landing"
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
      animate={
        zooming
          ? reduced
            ? { opacity: 0 }
            : { scale: 7.5, opacity: 0 }
          : { scale: 1, opacity: 1 }
      }
      transition={
        zooming
          ? { duration: reduced ? 0.4 : 1.05, ease: [0.72, 0, 0.9, 0.4] }
          : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
      }
      style={{ transformOrigin: "50% 64%", pointerEvents: zooming ? "none" : "auto" }}
    >
      <div className="l-card">
        {/* quiet paper-and-glow backdrop; the desktop inside has its own landscape */}
        <div className="l-bg" aria-hidden="true" />

        <header className="l-top">
          <span className="l-logo">
            <span className="l-logo-tile"><Cube className="l-cube" /></span>
            <span className="l-logo-text">MY PORTFOLIO</span>
          </span>
          <button
            type="button"
            className="l-theme"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        <div className="l-stage">
          {PAIRS.map((p, i) => (
            <span key={i} className="l-pair">
              <Sticker pair={p} content={p.l} side={-1} size={size} mobileHide={false} />
              <Sticker pair={p} content={p.r} side={1} size={size} mobileHide={false} />
            </span>
          ))}

          <div className="l-center">
            <h1 className="l-title" aria-label="Mohan's Portfolio">
              <span aria-hidden="true">MOHAN'S</span>
              <span aria-hidden="true">
                P<Gear className="l-gear" />
                RTFOLIO
              </span>
            </h1>
            <p className="l-sub">Software engineer · LLM agents, RAG systems and production frontends</p>
            <button type="button" className="l-enter" onClick={onEnter}>
              <span className="portal" aria-hidden="true"><i /><i /><i /></span>
              <span className="l-enter-text">Enter my world</span>
              <ArrowRight size={20} className="l-arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
