# Ryverse Design System (LOCKED v2)

Palette decision finalized: Midnight Navy & Burgundy.
Reasoning: Navy shares the same cool family as the existing cyan circuit logo,
so the whole site reads as one considered palette. Burgundy is the lone warm
accent — rare in AI/tech branding, reads as "established wealth" (finance,
private equity association) rather than "generic AI startup."

## Fonts

- **Headings (h1–h4):** Geist
- **Body text:** Inter
- **Labels / tags / mono accents:** JetBrains Mono

## Colors

| Token | Hex | Usage |
|---|---|---|
| `ry-bg` | `#07090F` | Page background (near-black with navy undertone) |
| `ry-surface` | `#0E121C` | Card backgrounds |
| `ry-navy` | `#0F172A` | Primary structural color — borders, secondary surfaces |
| `ry-navy-light` | `#1B2A4A` | Lighter navy — hover states, secondary borders |
| `ry-burgundy` | `#8E2A3D` | PRIMARY ACCENT — CTAs, headline highlight, key links |
| `ry-burgundy-light` | `#C9667A` | Burgundy hover/active states, lighter text-on-burgundy |
| `ry-cyan` | `#22D3EE` | RESERVED — logo only, and "live" status indicators only |
| `ry-text` | `#F5F0E8` | Primary text — warm ivory, not cold white |
| `ry-sub` | `#9CA3B5` | Body copy, descriptions (cool gray-blue) |
| `ry-muted` | `#5D6478` | De-emphasized text, captions |
| `ry-border` | `rgba(255,255,255,0.08)` | Default card borders |

## Rules

1. Burgundy is the ONLY warm accent. Never introduce a second warm color (no orange, no gold) — it dilutes the one deliberate contrast point.
2. Cyan is reserved for the logo mark and "live" indicators ONLY. Never use it as a general UI/button color — that was the old system's mistake.
3. Text color is warm ivory (`ry-text`), not pure white — ties back to burgundy, avoids the cold blue-white of the old indigo system.
4. One text alignment per content block (see prior note — still applies).
5. Every interactive element needs a hover state.
6. Motion: framer-motion, easeOut, 0.5–0.8s, stagger children 0.1–0.15s.

## Rollout order (this session)

1. globals.css — update color tokens (Tailwind v4 @theme block)
2. Hero section (app/page.tsx) — swap indigo → burgundy accent
3. ServicesSection.tsx — swap indigo → burgundy accent
4. ParticleBackground.tsx — swap particle color to navy/burgundy mix