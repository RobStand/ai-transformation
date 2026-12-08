# Design System — AI Use Case Prioritization Matrix

> Source of truth for all visual and UI decisions. This document codifies the
> system already implemented in `tailwind.config.ts` and `app/globals.css`.
> Read it before changing any styling, and update the Decisions Log when the
> system changes.

## Product Context
- **What this is:** An interactive tool that scores and sequences enterprise AI use cases across Business Impact, Feasibility, Risk, and Strategic Alignment, then produces a ranked matrix, a quadrant chart, a phased roadmap, and a Claude-generated rationale.
- **Who it's for:** Enterprise transformation leads, strategy teams, and technical decision-makers choosing where to start with AI.
- **Space/industry:** B2B decision-support / analyst tooling. Peers: internal strategy decks, Big 4 prioritization frameworks, planning dashboards.
- **Project type:** Web app (Next.js App Router) with a marketing landing page.
- **The memorable thing:** "Serious software for serious work." The interface should read as an engineered analyst instrument, not a generated SaaS template.

## Aesthetic Direction
- **Direction:** Engineered / technical instrument. Grotesk + monospace, cool neutrals, one saturated accent.
- **Decoration level:** Minimal. Structure and hierarchy do the work; no decorative gradients, blobs, or illustrative flourishes.
- **Mood:** Precise, calm, trustworthy. Dense where it counts (scoring, tables, charts), generous in the marketing surfaces.
- **Anti-slop guardrails:** No warm-paper backgrounds, no serif display faces, no green/gold "AI" palettes, no 3-column icon-card hero, no centered-everything marketing layout. These read as AI-generated and are explicitly out.
- **Reference points:** Analyst tools and developer dashboards (cool grotesk UI + mono accents), not consumer marketing sites.

## Typography
- **Display/Hero:** Hanken Grotesk, semibold (600), tight tracking (`tracking-tight`) — clean, slightly engineered grotesk that avoids the overused Inter/Roboto look.
- **Body:** Hanken Grotesk, regular (400) — single sans family keeps the system coherent.
- **UI/Labels:** Hanken Grotesk for prose UI; JetBrains Mono for structural labels, eyebrows, nav, tags, and the footer.
- **Data/Numbers:** JetBrains Mono — used for weights, scores, stat figures, and axis labels. Use `tabular-nums` (or `font-variant-numeric: tabular-nums`) anywhere numbers align in columns.
- **Code:** JetBrains Mono.
- **Loading:** `next/font/google` (self-hosted at build via `next/font`), exposed as `--font-sans` and `--font-mono`, with `display: swap`. Fallbacks: `system-ui, sans-serif` and `ui-monospace, monospace`.
- **Scale (as used):**
  | Token | Size | Use |
  |-------|------|-----|
  | `text-5xl` | 48px | Hero headline (md+) |
  | `text-4xl` | 36px | Hero headline (base) |
  | `text-2xl` | 24px | Stat / weight figures |
  | `text-lg` | 18px | Section headings (h2) |
  | `text-base` | 16px | Lead paragraph / body |
  | `text-sm` | 14px | Secondary body, buttons, nav |
  | `text-xs` | 12px | Captions, card body, step copy |
  | `text-[11px]` | 11px | Mono labels, tags (`.label-mono`, `.tag`) |
  | `text-[10px]` | 10px | Micro labels, axis annotations |
- **Mono usage rule:** Monospace signals "structured data or system label" — eyebrows, nav, tags, numeric figures, axis labels, footer. Do not set running prose in mono.

## Color
- **Approach:** Restrained. Cool-neutral surface scale + a single saturated accent (cobalt). Quadrant palette is the only place multiple hues appear, and each hue carries meaning.
- **Accent (Primary):** `#2348ff` cobalt — primary actions, active nav, key figures, focus. Hover `#1a3ae0`. Soft tint `#e7ebff` (active-nav background).
- **Ink (text):** default `#0c0e12`, muted `#5b6573`, faint `#8a94a3`.
- **Surfaces:** base `#eef1f5` (page), panel `#ffffff`, inset `#f5f7fa`, line/border `#dde2e9`.
- **Quadrant semantic palette (engineered, slightly desaturated):**
  - Quick Wins — green `#1f9d6b`
  - Strategic Bets — cobalt `#2348ff`
  - Fill-ins — amber `#c98a1a`
  - Deprioritize — gray `#7b8595`
- **Semantic:** success `#1f9d6b` · warning `#b8730a` (`warn`) · error `#d4351c` (`danger`, hover `#b32a14`, soft `#fcebe9`) · info/accent `#2348ff`.
- **Dark mode:** Not implemented. If added, redesign surfaces (don't invert), reduce accent saturation 10–20%, and keep the quadrant hues distinguishable. Out of scope for now.

## Spacing
- **Base unit:** 4px (Tailwind default scale).
- **Density:** Comfortable. Marketing sections breathe (`py-14`/`py-16`/`py-24`); data surfaces (scoring, lists) stay tighter.
- **Scale:** 2xs(2) xs(4) sm(8) md(16) lg(24) xl(32) 2xl(48) 3xl(64).
- **Section rhythm:** Sections separated by `border-t border-surface-line` + vertical padding rather than large empty gaps.

## Layout
- **Approach:** Grid-disciplined. Two-column hero, responsive card grids, consistent gutters.
- **Grid:** Hero `md:grid-cols-2`; dimension cards `sm:grid-cols-2 lg:grid-cols-4`; steps `md:grid-cols-3`. Stacks to single column on mobile.
- **Max content width:** `max-w-7xl` (1280px), centered, gutter `px-4` (16px) / `md:px-6` (24px).
- **Header:** Sticky, `border-b`, translucent panel background with `backdrop-blur`.
- **Border radius (hierarchical):** `rounded` 4px (logo chip) · `rounded-md` 6px (tags, nav items) · `rounded-lg` 8px (buttons, quadrant cells) · `rounded-xl` 12px (panels) · `rounded-full` (pills, step badges, slider thumb).
- **Elevation:** Single `shadow-panel` token (`0 1px 2px rgba(12,14,18,0.04), 0 8px 24px -12px rgba(12,14,18,0.12)`). Avoid stacking heavier shadows.
- **Component primitives (in `globals.css`):** `.panel`, `.btn` + `.btn-primary`/`.btn-secondary`/`.btn-ghost`, `.tag`, `.label-mono`. Reuse these instead of re-styling ad hoc.

## Motion
- **Approach:** Minimal-functional. Motion clarifies state changes; it is never decorative. Current code uses Tailwind `transition-colors` on interactive elements only.
- **Easing:** enter `ease-out` · exit `ease-in` · move `ease-in-out`.
- **Duration:** micro 50–100ms (hover/color) · short 150–250ms (most transitions) · medium 250–400ms (panel/content reveals) · long 400–700ms (reserved, rarely used).
- **GAP — reduced motion:** ✅ Resolved. A global `prefers-reduced-motion` rule in `globals.css` disables non-essential animation/transitions. Keep this guard in mind when adding any larger motion (e.g. chart/result reveals).

## Accessibility
- **Baseline (present):** Semantic roles and `aria-*` labels on cards, sliders, badges, and library controls.
- **Touch targets:** Buttons and nav meet comfortable hit areas; keep interactive targets ≥44px on touch.
- **Contrast:** Ink-on-surface combinations clear AA. Verify `ink-faint` (`#8a94a3`) only on large/secondary text, not body copy on white.
- **GAP — focus visibility:** ✅ Resolved. A global `:focus-visible` cobalt outline (`outline-offset: 2px`) now covers all interactive elements; the outline follows each element's own radius. Mouse clicks stay ring-free.

## Gaps & Tightening Targets
Resolved 2026-06-26 (see Decisions Log). Kept here as a record of what was hardened:
1. **Error color** — ✅ added dedicated cool-red `danger` token; error UI no longer overloads amber warning.
2. **Global focus-visible ring** — ✅ standardized cobalt `:focus-visible` outline across all interactive elements.
3. **`prefers-reduced-motion`** — ✅ global guard in `globals.css`.
4. **Empty states** — ✅ matrix list and library-filter empty states now carry context + a primary action.
5. **Tabular numerals** — ✅ verified `tabular-nums` on aligned numeric columns (ranked list rank + score).

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-26 | Hardened the five tightening targets | Added `danger` error token, global `:focus-visible` ring, `prefers-reduced-motion` guard, action-bearing empty states (matrix + library filter); verified `tabular-nums`. Typecheck + production build pass. |
| 2026-06-26 | Codified existing implemented system into DESIGN.md | Created by /design-consultation; a coherent system already shipped in `tailwind.config.ts` + `globals.css`. Documented as source of truth and flagged tightening targets. |
| 2026-06-26 | Hanken Grotesk + JetBrains Mono, cobalt `#2348ff`, cool neutrals | Engineered/technical aesthetic. Warm-paper + serif + green/gold palettes were rejected as reading "AI-generated." Mono reserved for labels, nav, and numeric data. |
| 2026-06-26 | Single saturated accent + meaning-bearing quadrant palette | Restraint keeps the tool reading as an analyst instrument; the only multi-hue surface (quadrants) maps each hue to a category. |
