import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const interactive = !!t.closest('a, button, [data-cursor="hover"], input, textarea, select, label');
      setHovering(interactive);
    };
    const downH = () => setDown(true);
    const upH = () => setDown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", downH);
    window.addEventListener("mouseup", upH);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", downH);
      window.removeEventListener("mouseup", upH);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[80] mix-blend-multiply"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="rounded-full"
        style={{ background: "rgba(184, 103, 79, 0.55)" }}
        animate={{
          width: hovering ? 56 : down ? 14 : 12,
          height: hovering ? 56 : down ? 14 : 12,
          x: hovering ? -28 : -6,
          y: hovering ? -28 : -6,
          opacity: hovering ? 0.5 : 0.9,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
    </motion.div>
  );
}
