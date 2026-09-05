/**
 * Home (Hero)
 * -----------
 * Landing hero: logo, headline, tagline, CTA.
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 *
 * LogoAura: a continuous, never-stopping animated SVG ring behind the logo —
 * two traveling pulses (burgundy + cyan) orbit forever, with small circuit-
 * bracket details in the corners and a soft breathing glow. This is an
 * ORIGINAL pattern inspired by the logo's circuit-board visual language —
 * it does not attempt to reproduce the actual logo artwork (the real PNG
 * has hand-placed nodes/bends that can't be accurately traced from a
 * flattened image, and a guessed recreation would visibly mismatch the
 * real mark). The real logo.png sits centered on top, completely untouched.
 *
 * This is the "ultra premium continuous loop" element — contained to one
 * small area so it reads as deliberate craftsmanship around the brand mark,
 * not ambient noise across the whole page.
 *
 * data-circuit-trigger: marks this section as a pulse-trigger point for
 * the page-wide CircuitTrace background (group "0").
 */
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CircuitTrace from "@/components/CircuitTrace";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import HowWeWork from "@/components/HowWeWork";
import TrustSignals from "@/components/TrustSignals";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

function LogoAura() {
  return (
    <div className="relative w-[160px] h-[160px] sm:w-[220px] sm:h-[220px] flex items-center justify-center mb-6">
      <svg
        viewBox="0 0 280 280"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle
          cx="140"
          cy="140"
          r="110"
          fill="none"
          stroke="#1B2A4A"
          strokeWidth="1"
          strokeDasharray="2 6"
          opacity="0.45"
        />

        <g stroke="#1B2A4A" strokeWidth="1.5" fill="none" opacity="0.55">
          <path d="M30,70 L30,40 L60,40" />
          <path d="M250,70 L250,40 L220,40" />
          <path d="M30,210 L30,240 L60,240" />
          <path d="M250,210 L250,240 L220,240" />
        </g>
        <g fill="#1B2A4A">
          <circle cx="60" cy="40" r="2.5" />
          <circle cx="220" cy="40" r="2.5" />
          <circle cx="60" cy="240" r="2.5" />
          <circle cx="220" cy="240" r="2.5" />
        </g>

        <motion.circle
          cx="140"
          cy="140"
          r="110"
          fill="none"
          stroke="#8E2A3D"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="40 650"
          opacity="0.9"
          animate={{ strokeDashoffset: [0, -690] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          cx="140"
          cy="140"
          r="110"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="25 665"
          opacity="0.7"
          animate={{ strokeDashoffset: [-345, -1035] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />

        <motion.circle
          cx="60"
          cy="40"
          r="2.5"
          fill="#8E2A3D"
          animate={{ r: [2.5, 5, 2.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="220"
          cy="240"
          r="2.5"
          fill="#22D3EE"
          animate={{ r: [2.5, 5, 2.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <motion.circle
          cx="140"
          cy="140"
          r="75"
          fill="#22D3EE"
          animate={{ opacity: [0.04, 0.1, 0.04] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <Image
        src="/logo.png"
        alt="Ryverse"
        width={140}
        height={140}
        priority
        className="relative z-10 w-[100px] h-[100px] sm:w-[140px] sm:h-[140px]"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#07090F] text-[#F5F0E8] overflow-x-hidden flex flex-col items-center justify-center px-4 sm:px-6">
      <CircuitTrace />

      <motion.div
        data-circuit-trigger="0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <LogoAura />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl sm:text-6xl font-bold tracking-tight mb-4"
        >
          Enterprise AI,{" "}
          <span className="text-[#8E2A3D]">Engineered.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-base sm:text-lg text-[#9CA3B5] max-w-xl mb-8"
        >
          Production-grade RAG systems, agentic pipelines, and AI architecture
          — built for companies that need AI to actually work.
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="px-6 py-3 rounded-lg bg-[#8E2A3D]/15 backdrop-blur-md border border-[#8E2A3D]/50 text-[#C9667A] font-medium hover:bg-[#8E2A3D]/25 transition-colors duration-200"
        >
          Let&apos;s Talk →
        </motion.a>
      </motion.div>

      <ServicesSection />
      <HowWeWork />
      <ProjectsSection />
      <TrustSignals />
      <AboutSection />
      <ContactSection />
    </main>
  );
}