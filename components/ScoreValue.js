"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// The Aceternity Speed Counter interaction, adapted for one-time stat reveals.
export default function ScoreValue({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reducedMotion !== false) return;
    const playback = animate(0, value, {
      duration: 0.65,
      ease: "easeOut",
      onUpdate: (number) => setDisplay(Math.round(number)),
    });
    return () => playback.stop();
  }, [inView, reducedMotion, value]);

  return (
    <dd ref={ref}>
      <span className="visually-hidden">{value}{suffix}</span>
      <span className="score-display" aria-hidden="true">
        <span className="score-width">{value}{suffix}</span>
        <span className="score-number">{reducedMotion ? value : display}{suffix}</span>
      </span>
    </dd>
  );
}
