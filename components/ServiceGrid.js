"use client";

// Aceternity Bento Grid and Glowing Effect, adapted to the service list.
export default function ServiceGrid({ services }) {
  function aimGlow(event) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    card.style.setProperty("--service-angle", `${Math.atan2(y, x) + Math.PI / 2}rad`);
  }

  return (
    <dl className="service-list">
      {services.map(({ t, d }) => (
        <div className="service-card" key={t} onPointerEnter={aimGlow} onPointerMove={aimGlow}>
          <dt>{t}</dt>
          <dd>{d}</dd>
        </div>
      ))}
    </dl>
  );
}
