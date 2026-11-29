"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

// Adapted from https://ui.aceternity.com/components/timeline
export default function Timeline({ children }) {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 65%", "end 50%"],
  });

  return (
    <div className="career-timeline">
      <div ref={track} className="career-track" aria-hidden="true">
        <motion.div className="career-beam" style={{ scaleY: scrollYProgress }} />
      </div>
      <ol className="career-list">{children}</ol>
    </div>
  );
}
