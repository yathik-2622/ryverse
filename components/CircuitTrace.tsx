/**
 * CircuitTrace
 * ------------
 * Signature background animation — faint navy circuit traces with current
 * pulses, echoing the logo's circuit-board mark. Subtle parallax drift.
 *
 * DENSITY UPDATE: increased from 8 to 16 traces, covering more of the
 * canvas so the board feels like a real PCB rather than a sparse sketch.
 * Nodes increased proportionally. Pulse groups redistributed across all
 * 6 section triggers. Quiet-zone mask retained so the hero logo area
 * stays uncluttered despite the denser board behind it.
 *
 * Accessibility: respects prefers-reduced-motion — full animation disabled
 * for users with that OS setting on, static board shown instead.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";

// 16 traces instead of 8 — denser board, more coverage across the canvas
const TRACES = [
  // Original 8
  "M0,80 L120,80 L120,40 L260,40 L260,90 L400,90 L400,160 L500,160 L500,200",
  "M0,180 L80,180 L80,220 L200,220 L200,160 L340,160 L340,200 L500,200",
  "M0,320 L150,320 L150,280 L280,280 L280,350 L420,350 L420,300",
  "M800,60 L680,60 L680,110 L560,110 L560,70 L420,70",
  "M800,150 L700,150 L700,190 L600,190 L600,140 L500,140 L500,200",
  "M800,280 L660,280 L660,240 L540,240 L540,300 L420,300",
  "M800,400 L680,400 L680,360 L500,360",
  "M0,420 L130,420 L130,380 L280,380 L280,350",
  // New 8 — fills lower canvas, mid-canvas, and cross-routes
  "M0,500 L100,500 L100,460 L240,460 L240,520 L380,520",
  "M800,480 L660,480 L660,520 L520,520 L520,470 L380,470",
  "M0,240 L60,240 L60,290 L180,290 L180,240 L300,240 L300,310 L440,310",
  "M800,340 L720,340 L720,380 L580,380 L580,320 L460,320",
  "M160,0 L160,60 L220,60 L220,120 L340,120 L340,60 L460,60",
  "M600,0 L600,50 L520,50 L520,110 L640,110 L640,60 L760,60 L760,0",
  "M0,560 L200,560 L200,530 L320,530 L320,570 L460,570 L460,540",
  "M800,560 L640,560 L640,530 L500,530 L500,580 L360,580",
];

// 6 trigger groups — one per section
const TRACE_GROUPS = [0, 1, 0, 2, 1, 3, 4, 5, 0, 2, 1, 3, 4, 5, 0, 2];

// Alternating burgundy and cyan pulses
const PULSE_COLORS = [
  "#8E2A3D", "#22D3EE", "#8E2A3D", "#22D3EE",
  "#8E2A3D", "#22D3EE", "#8E2A3D", "#22D3EE",
  "#22D3EE", "#8E2A3D", "#22D3EE", "#8E2A3D",
  "#22D3EE", "#8E2A3D", "#22D3EE", "#8E2A3D",
];

// More nodes at trace intersections for a denser PCB feel
const NODES = [
  { cx: 120, cy: 80 }, { cx: 260, cy: 40 }, { cx: 400, cy: 90 },
  { cx: 500, cy: 200 }, { cx: 200, cy: 220 }, { cx: 340, cy: 160 },
  { cx: 150, cy: 320 }, { cx: 280, cy: 280 }, { cx: 680, cy: 60 },
  { cx: 560, cy: 110 }, { cx: 700, cy: 150 }, { cx: 600, cy: 190 },
  { cx: 660, cy: 280 }, { cx: 540, cy: 240 }, { cx: 130, cy: 420 },
  // New nodes for the new traces
  { cx: 100, cy: 500 }, { cx: 240, cy: 460 }, { cx: 380, cy: 520 },
  { cx: 660, cy: 480 }, { cx: 520, cy: 470 }, { cx: 180, cy: 290 },
  { cx: 300, cy: 240 }, { cx: 440, cy: 310 }, { cx: 580, cy: 380 },
  { cx: 720, cy: 340 }, { cx: 220, cy: 60 }, { cx: 340, cy: 120 },
  { cx: 520, cy: 50 }, { cx: 640, cy: 110 }, { cx: 320, cy: 530 },
  { cx: 460, cy: 570 }, { cx: 500, cy: 530 }, { cx: 640, cy: 560 },
];

// Glow nodes — pulsing permanently as active knowledge-graph nodes
const GLOW_NODES = [
  { cx: 260, cy: 40, color: "#8E2A3D", delay: 0 },
  { cx: 600, cy: 190, color: "#22D3EE", delay: 1.3 },
  { cx: 380, cy: 520, color: "#8E2A3D", delay: 0.7 },
  { cx: 640, cy: 110, color: "#22D3EE", delay: 2.1 },
];

export default function CircuitTrace() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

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
            setPulseKey((k) => k + 1);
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
          <defs>
            <radialGradient id="quietZoneStatic" cx="38%" cy="22%" r="18%">
              <stop offset="0%" stopColor="black" stopOpacity="0.85" />
              <stop offset="100%" stopColor="black" stopOpacity="0" />
            </radialGradient>
            <mask id="quietZoneMaskStatic">
              <rect width="800" height="600" fill="white" />
              <rect width="800" height="600" fill="url(#quietZoneStatic)" />
            </mask>
          </defs>
          <g mask="url(#quietZoneMaskStatic)">
            <g stroke="#1B2A4A" strokeWidth="1.2" fill="none" opacity="0.4">
              {TRACES.map((d, i) => <path key={i} d={d} />)}
            </g>
            <g fill="#1B2A4A">
              {NODES.map((n, i) => <circle key={i} cx={n.cx} cy={n.cy} r="2.8" />)}
            </g>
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

          {/* Permanently pulsing knowledge-graph nodes */}
          {GLOW_NODES.map((n, i) => (
            <motion.circle
              key={`glow-${i}`}
              cx={n.cx}
              cy={n.cy}
              r="3"
              fill={n.color}
              animate={{ r: [3, 6, 3], opacity: [1, 0.4, 1] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: n.delay,
              }}
            />
          ))}

          {/* Scroll-triggered current pulses */}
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
                    delay: (i % 4) * 0.12,
                  }}
                />
              ) : null
            )}
          </AnimatePresence>
        </g>
      </motion.svg>
    </div>
  );
}