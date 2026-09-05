/**
 * TrustSignals
 * -------------
 * Honest, verifiable trust signals — rebuilt from real GitHub profile data
 * rather than guessed content. Every item here is real and inspectable.
 *
 * FRAMING RULE (per POSITIONING.md + master context): signals are framed
 * around what was BUILT and what it DID — not which company ran the contest
 * or employed the builder. No company names appear here.
 *
 * Items included:
 * 1. Phishing Detection Agent — hackathon 1st place, framed by the system
 * 2. AIger's Universe — multi-agent platform, hackathon prize, public MIT repo
 * 3. Cortex MCP Agent — real public product on GitHub (found in pinned repos)
 * 4. AI Code Debugger — real public product on GitHub (found in pinned repos)
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion } from "framer-motion";

const SIGNALS = [
  {
    id: "phishing",
    badge: "1st Place",
    title: "Phishing Detection Agent",
    detail:
      "MCP-orchestrated detection system with RAG knowledge base, autonomous risk scoring, and a Damage Control module for incident response — built in 6 hours. Won for going beyond detection into active mitigation.",
    link: "https://github.com/yathik-2622",
    linkLabel: "Public repo →",
  },
  {
    id: "aigers",
    badge: "Prize Won",
    title: "AIger's Universe",
    detail:
      "Enterprise multi-agent orchestration platform — agent registry, visual workflow builder, A2A communication, MCP infrastructure, HITL governance, and real-time observability as distinct architectural layers. MIT licensed.",
    link: "https://github.com/yathik-2622/aigers-universe",
    linkLabel: "Public repo →",
  },
  {
    id: "cortex",
    badge: "Open Source",
    title: "Cortex MCP Agent",
    detail:
      "Advanced AI orchestrator built on the Model Context Protocol — real-time chain-of-thought reasoning logs, streaming responses, decoupled architecture. React UI with full tool integration support.",
    link: "https://github.com/yathik-2622/cortex-mcp-agent-2",
    linkLabel: "Public repo →",
  },
  {
    id: "debugger",
    badge: "Open Source",
    title: "AI Code Debugger",
    detail:
      "Intelligent real-time code debugger powered by Groq (Llama-3) and RAG with HuggingFace embeddings — production-grade Streamlit UI, syntax analysis, and WhatsApp-style chat interface.",
    link: "https://github.com/yathik-2622/AI-Code-Debugger",
    linkLabel: "Public repo →",
  },
];

export default function TrustSignals() {
  return (
    <section id="trust" className="relative py-16 sm:py-20 px-4 sm:px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-2 text-[#8E2A3D]">
            ⟡ Built & Verified
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F0E8] mb-3">
            Proof of Work
          </h2>
          <p className="text-sm text-[#5D6478] max-w-md mx-auto">
            Real systems with public, inspectable source code — not claims.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNALS.map((signal, i) => (
            <motion.div
              key={signal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-2xl p-6 border border-white/[0.08] bg-white/[0.03] backdrop-blur-md hover:border-[#1B2A4A] cursor-default"
              style={{ transition: "border-color 0.3s" }}
            >
              <span className="inline-block self-start text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#8E2A3D]/15 border border-[#8E2A3D]/30 text-[#C9667A] uppercase tracking-widest mb-4">
                {signal.badge}
              </span>
              <h3 className="text-base font-semibold text-[#F5F0E8] mb-2 flex-1">
                {signal.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#9CA3B5] mb-4">
                {signal.detail}
              </p>
              <a
                href={signal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#5D6478] hover:text-[#8E2A3D] transition-colors duration-200 mt-auto"
              >
                {signal.linkLabel}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}