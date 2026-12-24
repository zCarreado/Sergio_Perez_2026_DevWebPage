"use client"; // needed because this component uses state

import { useEffect, useRef, useState } from "react";
import SectionRow, { Section } from "./SectionRow";

// ADJUST THE LAYOUT HERE (all numbers are pixels)
const SETTINGS = {
  orbSize: 320,
  gap: 24,
  rowHeight: 58,
  buttonWidth: 220,
  promptX: 180,
  promptY: 70,
  step: 30,         // degrees between buttons
  smoothness: 0.35,  // higher = faster animation
  wheelStep: 80,    // lower = faster wheel scrolling
  maxLead: 3,       // most steps it can queue ahead
  dragDistance: 60, // lower = faster dragging
};

export default function OrbMenu({ sections }: { sections: Section[] }) {
  const [pos, setPos] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const current = useRef(0);
  const wheelSum = useRef(0);
  const lastY = useRef(0);

  const { orbSize, gap, rowHeight, buttonWidth, promptX, promptY,
          step, smoothness, wheelStep, maxLead, dragDistance } = SETTINGS;
  const radius = orbSize / 2 + gap;
  const centerX = orbSize / 2;
  const centerY = radius + rowHeight / 2;
  const n = sections.length;

  // the highlight follows what you see, unless you are hovering a button
  const front = ((Math.round(pos) % n) + n) % n;
  const selected = sections[hovered ?? front];

  function move(steps: number) {
    const near = Math.round(current.current);
    target.current = Math.max(near - maxLead, Math.min(near + maxLead, target.current + steps));
    setHovered(null);
  }

    useEffect(() => {
    const el = stage.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // some browsers report lines instead of pixels
      const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      // forget leftovers when you change direction
      if (delta * wheelSum.current < 0) wheelSum.current = 0;
      wheelSum.current += delta;
      const steps = Math.trunc(wheelSum.current / wheelStep);
      if (steps === 0) return;
      wheelSum.current -= steps * wheelStep;
      move(steps);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    let frame = requestAnimationFrame(function glide() {
      current.current += (target.current - current.current) * smoothness;
      setPos(current.current);
      frame = requestAnimationFrame(glide);
    });
    return () => {
      el.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={stage}
      className="stage relative shrink-0"
      style={{
        width: centerX + radius + buttonWidth,
        height: centerY + orbSize / 2,
        touchAction: "none",
      }}
      onPointerDown={(e) => (lastY.current = e.clientY)}
        onPointerMove={(e) => {
        if (e.buttons !== 1) return;
        const steps = Math.trunc((lastY.current - e.clientY) / dragDistance);
        if (steps === 0) return;
        lastY.current -= steps * dragDistance;
        move(steps);
      }}
    >
      <div
        className="orb absolute rounded-full"
        style={{ width: orbSize, height: orbSize, left: 0, top: centerY - orbSize / 2 }}
        aria-hidden="true"
      >
        {/* turns together with the carousel */}
        <div className="orb-turn" style={{ transform: `rotate(${pos * 90}deg)` }}>
          <div className="orb-plasma" />
        </div>
        {/* a new key restarts the animation */}
        <div key={front} className="orb-flash" />
        <div className="orb-glass" />
      </div>

      <nav aria-label="Sections">
        <ul>
          {sections.map((section, i) => {
            // slot 0 is the middle button; the list wraps around
            const slot = ((((i - pos + n / 2) % n) + n) % n) - n / 2;
            const degrees = 45 - slot * step; // 90 = top, 0 = right
            const opacity = Math.max(0, Math.min(1, Math.min(degrees, 90 - degrees) / 15));
            const angle = (degrees * Math.PI) / 180;

            return (
              <li
                key={section.path}
                className="absolute"
                style={{
                  width: buttonWidth,
                  left: centerX + radius * Math.cos(angle),
                  top: centerY - radius * Math.sin(angle) - rowHeight / 2,
                  opacity,
                  pointerEvents: opacity < 0.5 ? "none" : "auto",
                }}
                onPointerMove={() => setHovered(i)}
                onPointerLeave={() => setHovered(null)}
                onClick={() => setHovered(i)}
                onFocus={(e) => {
                  if (!e.target.matches(":focus-visible")) return;
                  target.current += Math.round(slot);
                  setHovered(null);
                }}
              >
                <SectionRow section={section} active={section === selected} />
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        className="absolute flex items-center gap-3"
        style={{ left: centerX + promptX, top: centerY + promptY, width: 240 }}
      >
        <svg width="34" height="48" viewBox="0 0 34 48" className="shrink-0" aria-hidden="true">
          <path d="M17 2C9 2 2 8 2 18h15z" fill="#8ee000" />
          <rect x="2" y="2" width="30" height="44" rx="15" fill="none" stroke="#d9ff7a" strokeWidth="2" />
          <path d="M2 18h30M17 2v16" stroke="#d9ff7a" strokeWidth="2" />
        </svg>
        <p aria-live="polite">
          {selected.text}
          {!selected.ready && " (coming soon)"}
        </p>
      </div>
    </div>
  );
}