/**
 * CircuitTrace
 * ------------
 * Signature background animation — faint navy circuit traces with current
 * pulses, echoing the logo's circuit-board mark. Subtle parallax (background
 * drifts at a fraction of scroll speed) for depth.
 *
 * FIX from previous version: pulses were wired to fire exactly once per
 * page-load (sectionsSeen only ever increased), so a visitor who scrolled
 * back up and looked again saw nothing — the page read as "barely animated."
 * Now each section's pulse REPLAYS every time that section re-enters the
 * viewport (scrolling down OR back up re-triggers it), while still being
 * genuinely scroll-driven rather than looping on a blind timer. This is the
 * actual middle ground between "too much ambient motion" and "too sparse
 * to notice" that the previous version missed.
 *
 * Accessibility: still fully respects `prefers-reduced-motion` — users with
 * that OS setting get the static board with zero animation, no exceptions.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 * Cyan appears only on alternating pulses — its one reserved non-logo use.
 */
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";

const TRACES = [
  "M0,80 L120,80 L120,40 L260,40 L260,90 L400,90 L400,160 L500,160 L500,200",
  "M0,180 L80,180 L80,220 L200,220 L200,160 L340,160 L340,200 L500,200",
  "M0,320 L150,320 L150,280 L280,280 L280,350 L420,350 L420,300",
  "M800,60 L680,60 L680,110 L560,110 L560,70 L420,70",
  "M800,150 L700,150 L700,190 L600,190 L600,140 L500,140 L500,200",
  "M800,280 L660,280 L660,240 L540,240 L540,300 L420,300",
  "M800,400 L680,400 L680,360 L500,360",
  "M0,420 L130,420 L130,380 L280,380 L280,350",
];

// Each trace is assigned to one of four trigger groups (hero / services /
// projects / about) so multiple traces light up together when a section
// appears — reads as a fuller, more noticeable pulse than one line at a time.
const TRACE_GROUPS = [0, 1, 0, 2, 1, 3, 0, 3]; // index -> trigger group (0,1,2,3)
const PULSE_COLORS = ["#8E2A3D", "#22D3EE", "#8E2A3D", "#22D3EE", "#8E2A3D", "#22D3EE", "#8E2A3D", "#22D3EE"];

const NODES = [
  { cx: 120, cy: 80 }, { cx: 260, cy: 40 }, { cx: 400, cy: 90 },
  { cx: 500, cy: 200 }, { cx: 200, cy: 220 }, { cx: 340, cy: 160 },
  { cx: 150, cy: 320 }, { cx: 280, cy: 280 }, { cx: 680, cy: 60 },
  { cx: 560, cy: 110 }, { cx: 700, cy: 150 }, { cx: 600, cy: 190 },
  { cx: 660, cy: 280 }, { cx: 540, cy: 240 }, { cx: 130, cy: 420 },
];

export default function CircuitTrace() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  // activeGroup tracks which trigger group most recently entered view.
  // A simple incrementing "pulseKey" forces React to replay the animation
  // even if the same group re-enters (e.g. scrolling back up to hero again).
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const triggers = document.querySelectorAll("[data-circuit-trigger]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const group = Number(
              (entry.target as HTMLElement).dataset.circuitTrigger
            );
            setActiveGroup(group);
            setPulseKey((k) => k + 1); // forces replay even on the same group
          }
        });
      },
      { threshold: 0.3 }
    );
    triggers.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <g stroke="#1B2A4A" strokeWidth="1.2" fill="none" opacity="0.4">
            {TRACES.map((d, i) => (
              <path key={`static-${i}`} d={d} />
            ))}
          </g>
          <g fill="#1B2A4A">
            {NODES.map((n, i) => (
              <circle key={`node-${i}`} cx={n.cx} cy={n.cy} r="2.8" />
            ))}
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ y }}
      >
        {/*
          Quiet-zone mask: the page-wide trace pattern clusters several
          nodes/lines near (260,40)-(400,90), which sits directly behind
          the hero's LogoAura. Two separate circular/line patterns competing
          in the same small area read as visual clutter rather than depth
          (flagged directly from a user screenshot showing the overlap).
          This radial gradient dims CircuitTrace's own pattern in that zone
          only — LogoAura's ring stays full-strength, page-wide pattern
          stays full-strength everywhere else.
        */}
        <defs>
          <radialGradient id="quietZone" cx="38%" cy="22%" r="18%">
            <stop offset="0%" stopColor="black" stopOpacity="0.85" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>
          <mask id="quietZoneMask">
            <rect width="800" height="600" fill="white" />
            <rect width="800" height="600" fill="url(#quietZone)" />
          </mask>
        </defs>

        <g mask="url(#quietZoneMask)">
          <g stroke="#1B2A4A" strokeWidth="1.2" fill="none" opacity="0.4">
            {TRACES.map((d, i) => (
              <path key={`static-${i}`} d={d} />
            ))}
          </g>

          <g fill="#1B2A4A">
            {NODES.map((n, i) => (
              <circle key={`node-${i}`} cx={n.cx} cy={n.cy} r="2.8" />
            ))}
          </g>
        </g>

        {/* Always-on ambient nodes — independent of scroll, gentle constant life */}
        <motion.circle
          cx={260}
          cy={40}
          r="3"
          fill="#8E2A3D"
          animate={{ r: [3, 6, 3], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx={600}
          cy={190}
          r="3"
          fill="#22D3EE"
          animate={{ r: [3, 6, 3], opacity: [0.9, 0.35, 0.9] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
        />

        {/* Scroll-triggered pulses — replay every time their group's section
            re-enters the viewport, using pulseKey to force a fresh animation
            even when the same group fires again (e.g. scrolling back up). */}
        <AnimatePresence>
          {TRACES.map((d, i) =>
            activeGroup === TRACE_GROUPS[i] ? (
              <motion.path
                key={`pulse-${i}-${pulseKey}`}
                d={d}
                fill="none"
                stroke={PULSE_COLORS[i]}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 2.4,
                  ease: "easeInOut",
                  times: [0, 0.6, 1],
                  delay: (i % 3) * 0.15, // slight stagger within a group
                }}
              />
            ) : null
          )}
        </AnimatePresence>
      </motion.svg>
    </div>
  );
}