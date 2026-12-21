"use client";

import { motion, useReducedMotion } from "framer-motion";

// React Bits Animated Content, adapted for readable server-rendered case studies.
export default function AnimatedContent({ children, ...props }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      {...props}
      initial={reducedMotion ? false : { y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.article>
  );
}
