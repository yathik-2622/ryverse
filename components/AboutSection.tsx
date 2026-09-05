/**
 * AboutSection
 * -------------
 * Single-column editorial narrative.
 *
 * FIX: removed redundant inline "See the code" link (duplicate of the
 * standalone GitHub link in the same row). Restructured the credentials
 * sentence — previously six technical terms stacked into one run-on
 * sentence, reading as keyword-stuffing — into a short lead-in label plus
 * a compact, scannable tag list.
 *
 * Company-first per POSITIONING.md. Stage honesty preserved per
 * RYVERSE_MASTER_CONTEXT.md. Never names TCS or Tiger Analytics — general
 * framing only.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion } from "framer-motion";

const PRINCIPLES = [
  {
    title: "Production over demos",
    detail:
      "Every system is built to the standard of something that has to keep working after launch — not a proof of concept that impresses once and breaks under real use.",
  },
  {
    title: "Honest scoping",
    detail:
      "Some problems don't need AI. Part of the engagement is telling you when a simpler solution will serve you better — even when that means a smaller project.",
  },
  {
    title: "One engineer, full accountability",
    detail:
      "No account managers, no handoffs between teams. The person who scopes the work is the person who builds it.",
  },
];

const CREDENTIAL_TAGS = [
  "RAG architecture",
  "Agentic orchestration",
  "LangGraph",
  "Graph RAG & ontology-grounded retrieval",
  "Azure AI infrastructure",
  "Document intelligence",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-3xl mx-auto">
        <motion.div
          data-circuit-trigger="3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-4 text-[#8E2A3D]">
            ⟡ Why Ryverse
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F0E8] mb-6">
            About
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed text-[#D6D9E0] font-medium">
            Most AI engagements sell a vision. Ryverse exists to ship the
            system that vision depends on.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col gap-6 mb-14"
        >
          <p className="text-base leading-relaxed text-[#9CA3B5]">
            Ryverse is built on a simple observation: most companies don&apos;t
            fail at AI because the technology doesn&apos;t work — they fail
            because the system was scoped by people who&apos;ve never had to
            operate one in production. Ryverse exists to close that gap —
            bringing the same engineering discipline used in real production
            environments to bear on enterprise AI architecture, RAG systems,
            and agentic pipelines.
          </p>
          <p className="text-base leading-relaxed text-[#9CA3B5]">
            Currently a solo, bootstrapped operation based in Hyderabad,
            India — founded and run by an AI engineer with hands-on
            production experience since 2024, currently working as a Senior
            AI Engineer alongside building Ryverse. Newly founded, and
            currently taking on its first client engagements.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-7 mb-14 border-l-2 border-[#1B2A4A] pl-7"
        >
          {PRINCIPLES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
            >
              <h3 className="text-base font-semibold text-[#F5F0E8] mb-1.5">
                <span className="font-mono text-[#8E2A3D] mr-2">
                  0{i + 1}
                </span>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#9CA3B5]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-7 border-t border-white/[0.08]"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-3 text-[#5D6478]">
            Engineering Background
          </p>
          <div className="flex flex-wrap gap-2 mb-5">
            {CREDENTIAL_TAGS.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#9CA3B5]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://linkedin.com/in/yat-hik-1b93a8268"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#5D6478] hover:text-[#8E2A3D] transition-colors duration-200"
            >
              LinkedIn →
            </a>
            <a
              href="https://github.com/yathik-2622"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5D6478] hover:text-[#8E2A3D] transition-colors duration-200"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              GitHub →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}