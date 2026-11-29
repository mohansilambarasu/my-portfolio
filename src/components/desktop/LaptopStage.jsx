import { motion } from "framer-motion";
import Desktop from "./Desktop";

// The camera "arrives" at a laptop: the whole rig scales up until the screen fills the viewport.
// The bezel and base are sized outside the viewport, so they simply slide off-screen at scale 1.
export default function LaptopStage({ dark, onToggleTheme, ready, reduced, onArrived, onExit }) {
  return (
    <motion.div
      className="stage"
      initial={reduced ? { opacity: 0 } : { scale: 0.3, opacity: 0, y: 40 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.3 } }
          : { scale: 0.32, opacity: 0, y: 40, transition: { duration: 0.7, ease: [0.5, 0, 0.75, 0] } }
      }
      transition={{ delay: reduced ? 0 : 0.6, duration: reduced ? 0.4 : 1.7, ease: [0.62, 0, 0.2, 1] }}
      onAnimationComplete={(def) => {
        if (def && def.opacity === 1 && !ready) onArrived();
      }}
    >
      <div className="laptop">
        <div className={`lid ${ready ? "gone" : ""}`} aria-hidden="true">
          <i className="cam" />
        </div>
        <div className={`base ${ready ? "gone" : ""}`} aria-hidden="true" />
        <div className={`screen ${ready ? "full" : ""}`}>
          <Desktop dark={dark} onToggleTheme={onToggleTheme} ready={ready} onExit={onExit} />
          <i className={`notch ${ready ? "gone" : ""}`} aria-hidden="true" />
        </div>
      </div>
    </motion.div>
  );
}
