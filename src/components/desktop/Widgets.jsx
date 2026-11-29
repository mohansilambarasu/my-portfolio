import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../../data/profile";

function ClockWidget() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: profile.timezone }).format(now);
  const day = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: profile.timezone }).format(now);
  return (
    <div className="widget w-clock">
      <p className="w-label">Fairfax, VA</p>
      <p className="w-time">{time}</p>
      <p className="w-sub">{day}</p>
    </div>
  );
}

function LocationWidget() {
  return (
    <div className="widget w-loc">
      <svg viewBox="0 0 220 110" className="map" aria-hidden="true">
        <rect width="220" height="110" fill="var(--map-bg)" />
        <path d="M0 78C50 60 80 90 130 70S200 50 220 62V110H0Z" fill="var(--map-water)" />
        <g stroke="var(--map-road)" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M-5 30H225" /><path d="M60-5V115" /><path d="M150-5V115" /><path d="M0 100L225 8" strokeWidth="3" />
        </g>
        <g stroke="var(--map-line)" strokeWidth="1.5" fill="none"><path d="M-5 30H225" /><path d="M60-5V115" /><path d="M150-5V115" /></g>
        <g transform="translate(112 44)">
          <circle className="ping" r="8" fill="#2F6BFF" opacity=".25" />
          <circle r="5" fill="#2F6BFF" stroke="#fff" strokeWidth="2" />
        </g>
      </svg>
      <div className="w-pad">
        <p className="w-label">Based in</p>
        <p className="w-strong">{profile.location}</p>
        <p className="w-sub">Open to relocation anywhere in the U.S.</p>
      </div>
    </div>
  );
}

function StatusWidget() {
  return (
    <div className="widget w-status">
      <p className="w-label"><i className="live" /> Open to work</p>
      <p className="w-strong">Full-time and contract</p>
      <p className="w-sub">{profile.auth}</p>
    </div>
  );
}

function BuildingWidget() {
  return (
    <div className="widget w-build">
      <p className="w-label">Now building</p>
      <ul>
        <li>LLM agents in LangGraph</li>
        <li>RAG with measured retrieval</li>
        <li>Evals that gate every change</li>
      </ul>
    </div>
  );
}

export default function Widgets({ ready }) {
  const list = [ClockWidget, LocationWidget, StatusWidget, BuildingWidget];
  return (
    <aside className="widgets" aria-label="Widgets">
      {list.map((W, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ delay: ready ? 0.3 + i * 0.1 : 0, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <W />
        </motion.div>
      ))}
    </aside>
  );
}
