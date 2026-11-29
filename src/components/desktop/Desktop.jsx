import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Battery, Moon, Sun, Wifi } from "lucide-react";
import { AppIcon, apps } from "./Icons";
import Window from "./Window";
import Widgets from "./Widgets";
import { profile } from "../../data/profile";
import { About, Contact, ExperienceDetail, ExperienceFolder, Intro, Resume } from "../windows/Basics";
import { Projects, Skills } from "../windows/Finder";
import Education from "../windows/Education";

// Folders live on the desktop; quick-access items live in the dock. Nothing appears in both places.
const DESK_ICONS = ["experience", "projects", "education", "skills"];
const DOCK = ["about", "resume", "contact"];
const GO_ITEMS = ["experience", "projects", "education", "skills", "about", "resume", "contact"];

const REG = {
  intro: { title: "Welcome", icon: "about", w: 560 },
  experience: { title: "Experience", icon: "experience", w: 620 },
  "exp-kantar": { title: "01 Kantar", icon: "experience", w: 720, h: 600 },
  "exp-solvative": { title: "02 Solvative", icon: "experience", w: 760, h: 620 },
  "exp-ra": { title: "03 Research Assistant", icon: "experience", w: 700, h: 520 },
  projects: { title: "Projects", icon: "projects", w: 900, h: 600 },
  education: { title: "Education", icon: "education", w: 800 },
  about: { title: "About Me.md", icon: "about", w: 760, h: 620 },
  skills: { title: "Skills", icon: "skills", w: 880, h: 580 },
  resume: { title: "Resume", icon: "resume", w: 520 },
  contact: { title: "Contact", icon: "contact", w: 520 },
};

function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}

function body(id, open) {
  if (id === "intro") return <Intro open={open} />;
  if (id === "experience") return <ExperienceFolder open={open} />;
  if (id.startsWith("exp-")) return <ExperienceDetail id={id.slice(4)} />;
  if (id === "projects") return <Projects />;
  if (id === "education") return <Education />;
  if (id === "about") return <About open={open} />;
  if (id === "skills") return <Skills />;
  if (id === "resume") return <Resume />;
  if (id === "contact") return <Contact />;
  return null;
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const tz = profile.timezone;
  const date = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: tz }).format(now).replace(",", "");
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(now);
  return (
    <span className="mb-clock">
      <span className="mb-date">{date} </span>
      {time}
    </span>
  );
}

export default function Desktop({ dark, onToggleTheme, ready, onExit }) {
  const deskRef = useRef(null);
  const zTop = useRef(10);
  const opened = useRef(0);
  const mobile = useMedia("(max-width: 820px)");
  const [wins, setWins] = useState([]);
  const [active, setActive] = useState(null);
  const [sel, setSel] = useState(null);
  const [menu, setMenu] = useState(null);
  const startedIntro = useRef(false);

  const open = useCallback((id) => {
    const def = REG[id];
    if (!def) return;
    setMenu(null);
    zTop.current += 1;
    const z = zTop.current;
    setActive(id);
    setWins((ws) => {
      if (ws.some((w) => w.id === id)) return ws.map((w) => (w.id === id ? { ...w, min: false, z } : w));
      const n = opened.current++;
      const cw = deskRef.current?.clientWidth ?? 1200;
      const ch = deskRef.current?.clientHeight ?? 700;
      const x = Math.max(8, Math.min(150 + (n % 6) * 34, cw - Math.min(def.w, cw - 24) - 12));
      const hEst = Math.min(def.h ?? 460, ch - 96);
      const y = Math.max(8, Math.min(14 + (n % 6) * 28, ch - hEst - 90));
      return [...ws, { id, x, y, z, min: false, max: false }];
    });
  }, []);

  const actions = {
    focus: (id) => { zTop.current += 1; const z = zTop.current; setActive(id); setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z } : w))); },
    close: (id) => { setWins((ws) => ws.filter((w) => w.id !== id)); },
    minimize: (id) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: true } : w))),
    toggleMax: (id) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, max: !w.max } : w))),
  };

  // Greet with the Welcome window once the camera has arrived.
  useEffect(() => {
    if (ready && !startedIntro.current) {
      startedIntro.current = true;
      const t = setTimeout(() => open("intro"), 650);
      return () => clearTimeout(t);
    }
  }, [ready, open]);

  // Esc closes the front-most window or an open menu.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (menu) return setMenu(null);
      setWins((ws) => {
        const vis = ws.filter((w) => !w.min);
        if (!vis.length) return ws;
        const top = vis.reduce((a, b) => (a.z > b.z ? a : b));
        return ws.filter((w) => w.id !== top.id);
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [menu]);

  const coarse = () => window.matchMedia("(pointer: coarse)").matches;

  const menus = {
    apple: [
      { t: "About this portfolio", f: () => open("about") },
      { t: "Resume", f: () => open("resume") },
      { t: "Contact", f: () => open("contact") },
      "-",
      { t: dark ? "Switch to light theme" : "Switch to dark theme", f: onToggleTheme },
      { t: "Back to welcome screen", f: onExit },
    ],
    go: GO_ITEMS.map((id) => ({ t: apps[id].label, f: () => open(id) })),
    window: [
      { t: "Show welcome window", f: () => open("intro") },
      { t: "Close all windows", f: () => setWins([]) },
    ],
  };

  return (
    <div className={`desktop ${dark ? "night" : "day"} ${ready ? "ready" : ""}`}>
      <div className="wallpaper" aria-hidden="true">
        <i className="sun" /><i className="moon" />
        <i className="cloud k1" /><i className="cloud k2" /><i className="cloud k3" />
        <i className="stars" />
        <i className="hill h1" /><i className="hill h2" /><i className="hill h3" />
      </div>

      {/* ---- menu bar ---- */}
      <div className="menubar" onPointerDown={(e) => e.stopPropagation()}>
        <div className="mb-left">
          {[["apple", "M"], ["go", "Go"], ["window", "Window"]].map(([id, label]) => (
            <div key={id} className="mb-menu">
              <button className={`mb-btn ${id === "apple" ? "logo" : ""} ${menu === id ? "on" : ""}`} onClick={() => setMenu(menu === id ? null : id)} aria-haspopup="true" aria-expanded={menu === id}>
                {label}
              </button>
              {id === "apple" && <b className="mb-app">Mohan</b>}
              {menu === id && (
                <ul className="dropdown" role="menu">
                  {menus[id].map((it, i) =>
                    it === "-" ? <li key={i} className="sep" role="separator" /> : (
                      <li key={it.t} role="none"><button role="menuitem" onClick={() => { setMenu(null); it.f(); }}>{it.t}</button></li>
                    )
                  )}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="mb-right">
          <Wifi size={15} aria-hidden="true" className="mb-deco" />
          <Battery size={17} aria-hidden="true" className="mb-deco" />
          <button className="mb-btn icon" onClick={onToggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Clock />
        </div>
      </div>

      {/* ---- desktop surface ---- */}
      <div className="surface" ref={deskRef} onPointerDown={() => setSel(null)}>
        <ul className="icons">
          {DESK_ICONS.map((id, i) => (
            <motion.li
              key={id}
              initial={false}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.8 }}
              transition={{ delay: ready ? 0.15 + i * 0.09 : 0, type: "spring", stiffness: 380, damping: 22 }}
            >
              <button
                className={`dicon ${sel === id ? "sel" : ""}`}
                onPointerDown={(e) => { e.stopPropagation(); setSel(id); }}
                onClick={() => coarse() && open(id)}
                onDoubleClick={() => open(id)}
                onKeyDown={(e) => e.key === "Enter" && open(id)}
                aria-label={`Open ${apps[id].label}`}
              >
                <AppIcon id={id} size={64} />
                <span>{apps[id].label}</span>
              </button>
            </motion.li>
          ))}
        </ul>

        <Widgets ready={ready} />

        <AnimatePresence>
          {wins.map((w) => (
            <Window key={w.id} win={w} def={REG[w.id]} active={active === w.id && !w.min} mobile={mobile} constraintsRef={deskRef} actions={actions}>
              {body(w.id, open)}
            </Window>
          ))}
        </AnimatePresence>
      </div>

      {/* ---- dock ---- */}
      <div className="dock-wrap">
      <motion.nav
        className="dock"
        aria-label="Dock"
        initial={false}
        animate={ready ? { y: 0, opacity: 1 } : { y: 90, opacity: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 24 }}
      >
        {DOCK.map((id) => {
          const w = wins.find((x) => x.id === id);
          return (
            <button key={id} className="dock-i" onClick={() => open(id)} aria-label={apps[id].label}>
              <AppIcon id={id} size={46} />
              <em className="tip">{apps[id].label}</em>
              {w && <i className="dot" />}
            </button>
          );
        })}
      </motion.nav>
      </div>
    </div>
  );
}
