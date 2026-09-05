/**
 * ContactSection
 * ---------------
 * Minimal contact form — email only per RYVERSE_MASTER_CONTEXT_V2 spec.
 * CTA reads as "Start a Project" (enterprise framing) not "say hi."
 *
 * EMAIL: hello@ryverse.dev (professional, matches the domain already owned).
 * Set up free forwarding via Cloudflare Email Routing → forwards to any
 * Gmail behind the scenes. More credible than a bare Gmail on an enterprise
 * company site. Set it up at: Cloudflare dashboard → ryverse.dev →
 * Email → Email Routing → add rule: hello@ryverse.dev → your Gmail.
 *
 * Form uses mailto: as a lightweight placeholder so the page works
 * immediately without a form service configured. A comment marks exactly
 * where to swap for Resend/Formspree/Tally when ready.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CONTACT_EMAIL = "ryverse2622@gmail.com";

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    /*
     * TODO: replace this mailto: fallback with a proper form service
     * before launch — Resend (recommended), Formspree, or Tally.
     * The mailto: approach opens the visitor's email client with the
     * message pre-filled, which works as a placeholder but requires
     * the visitor to have a mail client configured and doesn't give
     * you a persistent inbox/CRM record of leads.
     */
    const subject = encodeURIComponent("Ryverse — Project Enquiry");
    const body = encodeURIComponent(
      `From: ${email}\n\n${message || "I'd like to discuss a project."}`
    );
    window.open(
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    );
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-2xl mx-auto">
        <motion.div
          data-circuit-trigger="5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 text-center flex flex-col items-center"
        >
          <p className="text-xs font-mono tracking-widest uppercase mb-4 text-[#8E2A3D]">
            ⟡ Get in Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F0E8] mb-3">
            Start a Project
          </h2>
          <p className="text-base text-[#5D6478] max-w-md">
            Tell us what you&apos;re building. We&apos;ll come back with a
            clear view of what it takes to ship it.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl p-10 border border-[#8E2A3D]/30 bg-[#8E2A3D]/[0.06] backdrop-blur-md text-center"
          >
            <p className="text-[#F5F0E8] font-semibold text-lg mb-2">
              Your email client should have opened.
            </p>
            <p className="text-[#9CA3B5] text-sm">
              If it didn&apos;t, reach out directly at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#C9667A] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono text-[#5D6478] mb-2 uppercase tracking-widest"
              >
                Your email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-lg text-sm text-[#F5F0E8] placeholder-[#5D6478] bg-white/[0.04] border border-white/[0.10] backdrop-blur-md focus:outline-none focus:border-[#8E2A3D]/60 transition-colors duration-200"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono text-[#5D6478] mb-2 uppercase tracking-widest"
              >
                What are you building?{" "}
                <span className="normal-case tracking-normal text-[#3D4860]">
                  (optional)
                </span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A short description — what you have, what you need, what timeline you're working to."
                rows={4}
                className="w-full px-4 py-3 rounded-lg text-sm text-[#F5F0E8] placeholder-[#5D6478] bg-white/[0.04] border border-white/[0.10] backdrop-blur-md focus:outline-none focus:border-[#8E2A3D]/60 transition-colors duration-200 resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-[#8E2A3D]/20 backdrop-blur-md border border-[#8E2A3D]/50 text-[#C9667A] hover:bg-[#8E2A3D]/30 transition-colors duration-200"
            >
              Send Message →
            </motion.button>

            <p className="text-xs text-center text-[#3D4860] font-mono">
              Or email directly:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#5D6478] hover:text-[#8E2A3D] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}