"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

// Adapted from https://ui.aceternity.com/components/card-spotlight
export default function CardSpotlight({ children }) {
  const x = useMotionValue("50%");
  const y = useMotionValue("50%");
  const background = useMotionTemplate`radial-gradient(280px circle at ${x} ${y}, #79aaff35, transparent 85%)`;

  function moveSpotlight({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    x.set(`${clientX - left}px`);
    y.set(`${clientY - top}px`);
  }

  return (
    <article className="project" onPointerEnter={moveSpotlight} onPointerMove={moveSpotlight}>
      <motion.div aria-hidden="true" className="project-spotlight" style={{ background }} />
      {children}
    </article>
  );
}
