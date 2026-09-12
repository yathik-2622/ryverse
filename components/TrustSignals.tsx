/**
 * TrustSignals
 * -------------
 * Proof of Work — real, verifiable achievements. No company names per
 * POSITIONING.md. No fake testimonials.
 *
 * ORDER FIX: phishing card moved to last — it has no public repo link
 * (internal hackathon project, not in public GitHub), so it's less
 * immediately verifiable than the others. Stronger items first.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion } from "framer-motion";

const SIGNALS = [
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
  {
    id: "phishing",
    badge: "1st Place",
    title: "Phishing Detection Agent",
    detail:
      "MCP-orchestrated detection system with RAG knowledge base, autonomous risk scoring, and a Damage Control module for incident response — built in 6 hours. Won for going beyond detection into active mitigation.",
    link: null,
    linkLabel: null,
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
              <h3 className="text-base font-semibold text-[#F5F0E8] mb-2">
                {signal.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#9CA3B5] mb-4 flex-1">
                {signal.detail}
              </p>
              {signal.link ? (
                <a
                  href={signal.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#5D6478] hover:text-[#8E2A3D] transition-colors duration-200 mt-auto"
                >
                  {signal.linkLabel}
                </a>
              ) : (
                <p className="text-xs font-mono text-[#3D4860] mt-auto">
                  Internal project
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}