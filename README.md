# Ryverse

> Enterprise AI engineering site — RAG systems, agentic pipelines, and AI
> architecture, built and deployed in the open at [ryverse.dev](https://ryverse.dev).

Built and maintained by [Yat Hik](https://linkedin.com/in/yat-hik-1b93a8268),
AI Engineer. Ryverse is bootstrapped, solo, and pre-launch — this repo is the
site itself, built in public as it's built.

---

## Status

🟡 **Pre-launch.** Hero, Services, Projects, and About sections are live in
development. Contact section and first client work are in progress. Not yet
deployed to production.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`, no separate config file) |
| Motion | Framer Motion |
| Language | TypeScript |
| Deployment | Vercel |
| DNS | Cloudflare |

---

## Quick Start

```bash
git clone https://github.com/yathik-2622/ryverse.git
cd ryverse
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Cache error on first run?** If you see `Could not find the module... in
the React Client Manifest` or a missing `@swc/helpers` error, it's a
corrupted Turbopack cache, not a code problem:

```bash
rmdir /s /q .next
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

---

## Project Structure

```
app/
  page.tsx           Home page — hero, LogoAura, assembles all sections
  layout.tsx          Root layout, metadata
  globals.css          Tailwind v4 @theme tokens, fonts, global styles
  favicon.ico           Browser tab icon (pending — see Known Issues)
  apple-icon.png        iOS home screen icon (pending — see Known Issues)
components/
  CircuitTrace.tsx      Signature animated background — circuit traces + pulses
  ServicesSection.tsx    "What We Do" — 3 service cards
  ProjectsSection.tsx    "Built & Deployed" — live project showcase, filterable
  AboutSection.tsx       Background, timeline, core capabilities
public/
  logo.png               Transparent RY VERSE logo (navy/burgundy gradient)
DESIGN_SYSTEM.md          Locked color palette, fonts, design rules — read first
```

---

## Design System

Full reference: [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). Read it before
adding any new section — it documents what's locked and why, so new work
stays consistent with what's already built. Summary:

- **Palette — Midnight Navy & Burgundy.** Navy shares the cool family with
  the logo's cyan circuit lines; burgundy is the one deliberate warm accent.
  Cyan is reserved for the logo and "live" status indicators only.
- **Fonts** — Geist (headings), Inter (body), JetBrains Mono (labels/tags).
- **Motion** — scroll-triggered entrances, hover lift on cards (not just
  color change), and a scroll-reactive circuit-pulse background that
  respects `prefers-reduced-motion`.

---

## The CircuitTrace Background

`components/CircuitTrace.tsx` is the site's signature visual — a fixed-
position SVG circuit-board pattern behind all content, with:

- Subtle parallax drift on scroll (~25% of scroll speed)
- Grouped pulses that fire when a section enters view, tagged via
  `data-circuit-trigger="N"` on each section's wrapper
- Full `prefers-reduced-motion` support — animation disables completely for
  users with that OS setting on

**Adding a new section?** Give its entrance wrapper the next unused
`data-circuit-trigger="N"`, then add a couple of trace indices to that group
in `TRACE_GROUPS` inside `CircuitTrace.tsx`. Skipping this won't break
anything — the section just won't trigger a pulse.

---

## Content & Publishing Rules

Applies to this codebase and anything published about Ryverse:

1. Never name TCS or Tiger Analytics client work, architecture, or client
   names publicly. General experience framing is fine.
2. Max 5 hashtags on any LinkedIn post.
3. LinkedIn posts: plain text only, no markdown.
4. Post timing: Tuesday–Thursday, 8–9am IST only.
5. Ryverse is positioned as Enterprise AI Engineering, not a consumer AI
   tools directory.

---

## Known Issues

- **Favicon/apple-icon are placeholders** pending a higher-resolution source
  logo export. The current transparent logo is 500×500, which is fine at
  hero size but produces a soft result when upscaled to some icon sizes.

---

## Deployment

Auto-deploys via Vercel on every push to `main`. `ryverse.dev` is connected
through Cloudflare DNS — the `A` record and `www` `CNAME` must stay set to
**DNS only** (grey cloud, not proxied), or Vercel's SSL certificate fails to
issue.

---

## Roadmap

- [x] Hero with logo aura + entrance animation
- [x] CircuitTrace signature background
- [x] Services section
- [x] Projects section (Nexus Agent, Iris Visual AI, Iris Predictor)
- [x] About section
- [ ] Contact section
- [ ] Production favicon (needs higher-res source)
- [ ] Blog / knowledge content
- [ ] First Ryverse client