import { motion, useDragControls } from "framer-motion";

// A macOS-style window: draggable by its title bar, with close / minimize / zoom buttons.
export default function Window({ win, def, active, mobile, constraintsRef, actions, children }) {
  const controls = useDragControls();
  const width = win.max || mobile ? undefined : `min(${def.w}px, calc(100vw - 24px))`;
  const height = win.max || mobile ? undefined : def.h ? `min(${def.h}px, calc(100% - 96px))` : undefined;

  return (
    <motion.div
      className={`win-pos ${win.max ? "max" : ""}`}
      style={{ left: win.x, top: win.y, zIndex: win.z, width, height, display: win.min ? "none" : "block", ...(win.max || mobile ? {} : { maxHeight: `calc(100% - ${win.y}px - 92px)` }) }}
      drag={!mobile && !win.max}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraintsRef}
      onPointerDownCapture={() => actions.focus(win.id)}
    >
      <motion.section
        className={`win ${active ? "active" : ""}`}
        role="dialog"
        aria-label={def.title}
        initial={{ opacity: 0, scale: 0.92, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 8 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <header
          className="win-bar"
          onPointerDown={(e) => !mobile && !win.max && controls.start(e)}
          onDoubleClick={() => actions.toggleMax(win.id)}
        >
          <div className="lights">
            <button className="l close" aria-label={`Close ${def.title}`} onClick={() => actions.close(win.id)} />
            <button className="l min" aria-label={`Minimize ${def.title}`} onClick={() => actions.minimize(win.id)} />
            <button
              className="l zoom"
              aria-label={win.max ? `Restore ${def.title}` : `Zoom ${def.title}`}
              onClick={() => actions.toggleMax(win.id)}
            />
          </div>
          <h2 className="win-title">{def.title}</h2>
        </header>
        <div className="win-body">{children}</div>
      </motion.section>
    </motion.div>
  );
}
