"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const parallaxSpring = { stiffness: 120, damping: 24 };

// Layered pointer depth adapted from Aceternity's Parallax Hero Images.
export default function StadiumHero({ children }) {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, parallaxSpring);
  const y = useSpring(pointerY, parallaxSpring);

  function move({ pointerType, currentTarget, clientX, clientY }) {
    if (reducedMotion || pointerType !== "mouse") return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    pointerX.set(((clientX - left) / width - 0.5) * 24);
    pointerY.set(((clientY - top) / height - 0.5) * 16);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" onPointerMove={move} onPointerLeave={reset}>
      <div className="hero-art" aria-hidden="true">
        <motion.div className="stadium-photo" style={reducedMotion ? undefined : { x, y }} />
        <div className="stadium-shade" />
        <div className="stadium-star" />
        <div className="stadium-flare" />
      </div>
      {children}
    </section>
  );
}
