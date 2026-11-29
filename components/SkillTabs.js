"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Aceternity Animated Tabs and Direction Aware Selection, with semantic tabs.
export default function SkillTabs({ groups }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const buttonRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  function select(index) {
    setDirection(Math.sign(index - active) || 1);
    setActive(index);
  }

  function navigate(event) {
    const last = groups.length - 1;
    const destinations = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    select(next);
    buttonRefs.current[next]?.focus();
  }

  return (
    <div className="skills-console">
      <div className="skill-tabs" role="tablist" aria-label="Skill categories" onKeyDown={navigate}
        style={{ "--active-tab": active }}>
        <span className="skill-tab-indicator" aria-hidden="true" />
        {groups.map(({ id, label }, index) => (
          <button
            key={id}
            id={`tab-${id}`}
            ref={(element) => { buttonRefs.current[index] = element; }}
            type="button"
            role="tab"
            aria-controls={`panel-${id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>
      {groups.map(({ id, label, items }, index) => (
        <div className="skill-panel" key={id} id={`panel-${id}`} role="tabpanel"
          aria-labelledby={`tab-${id}`} hidden={active !== index} tabIndex={0}>
          {active === index && (
            <motion.ul className="tags skill-list" aria-label={label}
              initial={reducedMotion ? false : { x: direction * 12, opacity: 0.45 }}
              animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.22 }}>
              {items.map((item) => <li key={item}>{item}</li>)}
            </motion.ul>
          )}
        </div>
      ))}
    </div>
  );
}
