/**
 * ServicesSection
 * ----------------
 * States plainly what Ryverse does, before any proof-of-work is shown.
 *
 * UPDATED per RYVERSE_MASTER_CONTEXT_V2's "What Ryverse Builds" — exactly
 * 4 categories: Knowledge Intelligence Systems, Agentic AI Pipelines,
 * AI Architecture Advisory, AI Modernization. Renamed to match the doc
 * exactly rather than bolting a 4th card onto mismatched names. Grid
 * changed from 3 to 4 columns on large screens.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion } from "framer-motion";

interface Service {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
}

const SERVICES: Service[] = [
  {
    id: "knowledge",
    title: "Knowledge Intelligence Systems",
    description:
      "Document intelligence platforms that let your team query internal knowledge — policies, reports, SOPs — with accurate, cited answers instead of generic chatbot guesses.",
    capabilities: [
      "RAG & Graph RAG platforms",
      "Retrieval pipeline design",
      "Chunking strategy selection",
    ],
  },
  {
    id: "agents",
    title: "Agentic AI Pipelines",
    description:
      "Multi-step AI agents that reason, call tools, and make decisions — not single-prompt chatbots. Built with human-in-the-loop checkpoints where it matters.",
    capabilities: [
      "LangGraph orchestration",
      "Tool-calling architecture",
      "HITL approval workflows",
    ],
  },
  {
    id: "advisory",
    title: "AI Architecture Advisory",
    description:
      "Before you build, know what to build. Honest guidance on which AI approach fits your problem — and an equally honest answer when AI isn't the right tool at all.",
    capabilities: [
      "RAG vs. fine-tuning decisions",
      "When NOT to use AI",
      "Stack & framework selection",
    ],
  },
  {
    id: "modernization",
    title: "AI Modernization",
    description:
      "Legacy systems and databases don't need a rewrite from scratch — they need a clear migration path. Modernizing data architecture so AI can actually be built on top of it.",
    capabilities: [
      "Database migration",
      "Medallion architecture",
      "Schema gap analysis",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          data-circuit-trigger="1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 text-center flex flex-col items-center"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-4 text-[#8E2A3D]">
            ⟡ What We Do
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F0E8] mb-3">
            Services
          </h2>
          <p className="text-base max-w-xl text-[#5D6478]">
            Enterprise AI engineering, scoped and delivered — not a vague
            promise of &ldquo;AI transformation.&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="flex flex-col rounded-2xl p-6 text-left border border-white/[0.10] bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.07] hover:border-[#1B2A4A] cursor-default"
              style={{ transition: "background-color 0.3s, border-color 0.3s" }}
            >
              <h3 className="text-base font-semibold text-[#F5F0E8] mb-3 leading-snug">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#9CA3B5] mb-5 flex-1">
                {service.description}
              </p>
              <ul className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                {service.capabilities.map((cap, ci) => (
                  <motion.li
                    key={cap}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.1 + 0.3 + ci * 0.08,
                      ease: "easeOut",
                    }}
                    className="flex items-center gap-2.5 text-xs font-mono text-[#D6D9E0]"
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 10 10"
                      fill="none"
                      className="flex-shrink-0"
                    >
                      <path
                        d="M1 5L4 8L9 2"
                        stroke="#C9667A"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {cap}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}