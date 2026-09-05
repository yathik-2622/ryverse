/**
 * HowWeWork
 * ----------
 * The engagement process section — explicitly flagged as MISSING in
 * RYVERSE_MASTER_CONTEXT_V2's website structure checklist. Per the doc:
 * Discovery call → Architecture proposal → Build → Handoff/support.
 *
 * This is the section that separates an enterprise company site from a
 * portfolio — it answers "what actually happens after I click contact?"
 * which is the question a real enterprise buyer needs answered before
 * they'll engage. Per POSITIONING.md rule 4: enterprise sites have a
 * visible methodology/process section; portfolios don't.
 *
 * Design: numbered horizontal stepper on desktop, vertical on mobile.
 * Connection lines between steps reinforce the "process flow" visual
 * language without introducing new design patterns — connects back to
 * the circuit-trace motif already established.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "A focused 30-minute call to understand the problem, the existing stack, and what a successful outcome actually looks like. No sales deck. No pitch.",
  },
  {
    number: "02",
    title: "Architecture Proposal",
    description:
      "A written technical proposal: what gets built, what stack is used, why, and what won't be built. Scope and timeline defined before a line of code is written.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Engineering, delivered in tight cycles with working checkpoints — not a single big reveal at the end. You see it working before it's finished.",
  },
  {
    number: "04",
    title: "Handoff & Support",
    description:
      "Full documentation, knowledge transfer, and a defined support window. You own what was built — it doesn't break the moment the engagement ends.",
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          data-circuit-trigger="4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-4 text-[#8E2A3D]">
            ⟡ The Engagement
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F0E8] mb-3">
            How We Work
          </h2>
          <p className="text-base max-w-xl text-[#5D6478]">
            Four steps, no surprises. Every engagement follows the same
            structure so you know exactly what to expect at each stage.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Connecting line between steps — desktop only */}
          <div
            className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, #1B2A4A 20%, #1B2A4A 80%, transparent)",
            }}
            aria-hidden="true"
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
              className="relative flex flex-row md:flex-col items-start gap-4 md:gap-0"
            >
              {/* Step number indicator */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 + 0.1 }}
                className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0 rounded-full border border-[#8E2A3D]/40 bg-[#8E2A3D]/10 backdrop-blur-md flex items-center justify-center md:mb-5 z-10 relative"
              >
                <span className="font-mono text-sm font-semibold text-[#C9667A]">
                  {step.number}
                </span>
              </motion.div>

              <div>
                <h3 className="text-base font-semibold text-[#F5F0E8] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9CA3B5]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}