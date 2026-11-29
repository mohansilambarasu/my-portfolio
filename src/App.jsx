import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./theme";
import Landing from "./components/landing/Landing";
import LaptopStage from "./components/desktop/LaptopStage";

// phase: "landing" -> "zoom" (camera dives into the screen) -> "desktop"
export default function App() {
  const [dark, toggleTheme] = useTheme();
  const [phase, setPhase] = useState("landing");
  const reduced = useReducedMotion();

  const showLanding = phase !== "desktop";
  const inside = phase !== "landing";

  return (
    <>
      {/* dark "void" the camera passes through between the page and the laptop */}
      <motion.div
        className="void"
        initial={false}
        animate={{ opacity: inside ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      />

      <AnimatePresence>
        {showLanding && (
          <Landing
            key="landing"
            dark={dark}
            onToggleTheme={toggleTheme}
            onEnter={() => setPhase("zoom")}
            zooming={phase === "zoom"}
            reduced={reduced}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {inside && (
          <LaptopStage
            key="stage"
            dark={dark}
            onToggleTheme={toggleTheme}
            ready={phase === "desktop"}
            reduced={reduced}
            onArrived={() => setPhase("desktop")}
            onExit={() => setPhase("landing")}
          />
        )}
      </AnimatePresence>
    </>
  );
}
