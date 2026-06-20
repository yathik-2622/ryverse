/**
 * ProjectsSection
 * ----------------
 * Live, deployed proof-of-work — Nexus Agent, Iris Visual AI, Iris Predictor.
 *
 * Motion upgrade: cards now lift on hover (whileHover) instead of only
 * shifting color. Stack pills stagger in individually rather than appearing
 * instantly with the parent card. Filter buttons animate their active state
 * with layout-aware motion (framer-motion's layoutId) instead of an instant
 * CSS color swap — the active pill's highlight now slides between buttons.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  category: "agent" | "ml" | "vision";
  highlight: string;
  links: { label: string; url: string }[];
  repo: string;
}

const PROJECTS: Project[] = [
  {
    id: "nexus",
    name: "Nexus Agent",
    tagline: "Agentic RAG · LangGraph · Qdrant",
    description:
      "Intelligent agentic pipeline orchestrated with LangGraph that dynamically routes user queries between real-time weather APIs and a local Qdrant vector database — deciding at runtime which tool to call.",
    stack: ["LangGraph", "Qdrant", "Python", "Streamlit", "RAG"],
    category: "agent",
    highlight: "Dynamic tool routing — no hardcoded flow",
    links: [{ label: "Launch App", url: "https://rystudios-nexus-agent.streamlit.app/" }],
    repo: "https://github.com/yathik-2622/Nexus-RAG-Agent",
  },
  {
    id: "iris-vercel",
    name: "Iris Visual AI",
    tagline: "FastAPI · 3D Plotly · Vercel",
    description:
      "Real-time Iris species classifier with interactive 3D Plotly visualization. FastAPI backend serves predictions; vanilla JS frontend renders the result — zero framework overhead.",
    stack: ["FastAPI", "Scikit-learn", "Plotly 3D", "Vanilla JS", "Vercel"],
    category: "vision",
    highlight: "3D decision boundary rendered in the browser",
    links: [{ label: "Launch App", url: "https://rystudios-iris.vercel.app/" }],
    repo: "https://github.com/yathik-2622/iris-visual-ai",
  },
  {
    id: "iris-streamlit",
    name: "Iris Predictor",
    tagline: "Streamlit · Scikit-learn · Python",
    description:
      "Interactive Iris species predictor with live confusion matrix and scatter plots. Real-time prediction as you move sliders — built with Streamlit for zero-deployment friction.",
    stack: ["Streamlit", "Scikit-learn", "Python", "Matplotlib"],
    category: "ml",
    highlight: "Confusion matrix updates live on every prediction",
    links: [{ label: "Launch App", url: "https://rystudios-iris.streamlit.app/" }],
    repo: "https://github.com/yathik-2622/iris-streamlit-app",
  },
];

const CATEGORY_LABELS: Record<Project["category"], string> = {
  agent: "Agentic AI",
  ml: "Machine Learning",
  vision: "ML + Visualization",
};

function LiveDot() {
  return (
    <span className="relative flex items-center gap-1.5">
      <span className="relative flex h-2 w-2">
        <span className="live-ring absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]" />
      </span>
      <span className="text-xs font-mono text-[#22D3EE]">live</span>
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.015 }}
      className="group flex flex-col rounded-2xl p-7 text-left border border-white/[0.10] bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.07] hover:border-[#1B2A4A] cursor-default"
      style={{ transition: "background-color 0.3s, border-color 0.3s" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-lg font-semibold text-[#F5F0E8]">{project.name}</h3>
            <LiveDot />
          </div>
          <p className="text-xs font-mono text-[#5D6478]">{project.tagline}</p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#1B2A4A]/40 border border-[#1B2A4A] text-[#9CA3B5] whitespace-nowrap">
          {CATEGORY_LABELS[project.category]}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#9CA3B5] mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex items-start gap-2 mb-5 px-3 py-2.5 rounded-lg bg-[#8E2A3D]/10 border-l-2 border-[#8E2A3D]/50">
        <span className="text-xs font-mono text-[#C9667A]">⟡ {project.highlight}</span>
      </div>

      {/* Stack pills now stagger in individually instead of appearing
          instantly with the parent card */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.stack.map((s, si) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: index * 0.12 + 0.25 + si * 0.06,
              ease: "easeOut",
            }}
            className="text-[10px] font-mono px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#9CA3B5]"
          >
            {s}
          </motion.span>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-auto pt-5 border-t border-white/[0.08]">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg bg-[#8E2A3D]/15 backdrop-blur-md border border-[#8E2A3D]/50 text-[#C9667A] hover:bg-[#8E2A3D]/25 transition-colors duration-200"
          >
            {link.label}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        ))}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto flex items-center gap-1.5 text-xs font-mono text-[#5D6478] hover:text-[#9CA3B5] transition-colors duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          GitHub
        </a>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Project["category"] | "all">("all");
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          data-circuit-trigger="2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 text-center flex flex-col items-center"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-4 text-[#8E2A3D]">
            ⟡ Built &amp; Deployed
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F0E8] mb-3">
            Projects
          </h2>
          <p className="text-base max-w-xl text-[#5D6478] mb-6">
            Live applications exploring agentic AI, RAG pipelines, and ML
            visualization — built as RyStudios experiments.
          </p>

          {/* Filter pills: active state now uses layoutId so the highlight
              animates/slides between buttons instead of an instant color swap */}
          <div className="flex flex-wrap gap-2 justify-center relative">
            {(["all", "agent", "ml", "vision"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="relative px-3 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 border border-white/[0.08] hover:border-white/[0.16]"
              >
                {filter === cat && (
                  <motion.span
                    layoutId="active-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#8E2A3D]/20 border border-[#8E2A3D]/50"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    filter === cat ? "text-[#C9667A]" : "text-[#5D6478]"
                  }`}
                >
                  {cat === "all" ? "All" : CATEGORY_LABELS[cat as Project["category"]]}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}