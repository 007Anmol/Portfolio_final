"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 280, damping: 23 };

// Adapted from Aceternity's Magnetic Button, with a stationary link target.
export default function MagneticLink({ href, children }) {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);

  function move({ currentTarget, clientX, clientY, pointerType }) {
    if (reducedMotion || pointerType !== "mouse") return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    pointerX.set((clientX - left - width / 2) * 0.12);
    pointerY.set((clientY - top - height / 2) * 0.24);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <a className="magnetic-link" href={href} onPointerMove={move} onPointerLeave={reset}>
      <motion.span className="button button-primary" style={reducedMotion ? undefined : { x, y }}>
        {children}<span aria-hidden="true">↗</span>
      </motion.span>
    </a>
  );
}
