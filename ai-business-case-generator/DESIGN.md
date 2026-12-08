# Design System — AI Business Case Generator

> Source of truth for all visual and UI decisions. Created by `/design-consultation`.
> The guiding goal behind every decision: **the output looks board-ready, not AI-generated.**

## Product Context
- **What this is:** A Next.js web app that streams an executive-ready business case (Executive Summary → Investment & ROI → Risk Factors → Recommended Next Steps) from a short form, exportable to PDF.
- **Who it's for:** Operators and analysts pitching an AI initiative to executives or a board.
- **Space/industry:** AI report generators, executive document / strategy tools, financial-and-strategy SaaS.
- **Project type:** Focused web app (form → streaming document → PDF). Not a marketing site.

## Aesthetic Direction
- **Direction:** Engineered Document (Industrial/Utilitarian × Brutally Minimal).
- **Decoration level:** minimal — hairline rules, generous margins, mono labels. No gradients, no shadowed-card clutter, no decorative blobs.
- **Mood:** Serious technical instrument. The document *is* the interface. Type and structure do all the work, so Claude's output reads as typeset, not chatbot-streamed.
- **Memorable thing:** Every decision serves "board-ready, not AI-generated." Design that's memorable for everything is memorable for nothing.

## Typography
- **Display/Hero:** **Hanken Grotesk** (600/700) — confident, engineered grotesk for the product title and section headings.
- **Body:** **Geist** (400/500) — long-document readability for the streamed business case.
- **UI/Labels:** **JetBrains Mono** — eyebrows, field labels, metadata, the streaming `[ERROR]` channel.
- **Data/Tables:** **Geist** with `font-variant-numeric: tabular-nums` — keeps ROI columns aligned.
- **Code:** **JetBrains Mono**.
- **Loading:** Hanken Grotesk + JetBrains Mono via Google/Bunny Fonts; Geist self-hosted via the `geist` npm package (already an option in Next.js). Avoid **Inter** — it is the single biggest "AI-generated" tell and must not be the display or body font.
- **Scale (rem, 16px base):**
  - Product title: clamp(2.125, 5vw, 3.25) / 700 / -0.02em
  - Section heading (h2): 1.0 / 600 / uppercase / +0.02em
  - Body: 0.97 (≈15.5px) / 400 / line-height 1.72
  - Small / table: 0.875 / 400
  - Eyebrow / label: 0.6875 (11px) / 500 / uppercase / +0.12–0.14em (mono)

## Color
- **Approach:** restrained — a two-blue system. Color is rare and meaningful.
- **Structural (navy):** `#15314b` — headings, rules, structural emphasis. Never a button.
- **Interactive (cobalt):** `#2348FF` — **reserved strictly for interactive**: links, focus rings, primary buttons, the streaming pulse dot. If it isn't clickable or active, it isn't cobalt.
- **Neutrals (cool):** paper `#f5f6f8`, surface `#ffffff`, muted slate `#64748b`, border `#e2e8f0`, alt-row `#f8fafc`, foreground `#0f172a`.
- **Semantic (muted):** success `#0f766e`, warning `#b45309`, error `#b91c1c`, info = cobalt `#2348FF`.
- **Dark mode:** redesign surfaces (paper `#0b1220`, surface `#111a2b`, border `#1f2c40`, foreground `#e6edf6`); lift navy to a light slate `#9db8d6` and cobalt to `#5b7bff`; reduce saturation ~10–20%.

## Spacing
- **Base unit:** 4px.
- **Density:** spacious for the document (long-form reading), compact for the input form.
- **Scale:** 2xs(2) xs(4) sm(8) md(16) lg(24) xl(32) 2xl(48) 3xl(64).

## Layout
- **Approach:** grid-disciplined.
- **Document:** single column at a fixed reading measure of **720px** (~70 characters), read top-to-bottom like a board memo.
- **Form:** tight two-column on desktop, single column on mobile.
- **Max content width:** 1040px for app chrome; 720px for the document body.
- **Border radius:** sm 4px (chips/inputs), md 7–8px (buttons/cards), lg 12px (document shell). No uniform bubble-radius.
- **Signature pattern:** mono numbered "eyebrow" section labels — `01 — EXECUTIVE SUMMARY` in JetBrains Mono uppercase, section number in cobalt — instead of friendly bold sans headings.

## Motion
- **Approach:** minimal-functional. The streaming text reveal and the generating pulse dot are the only motion that matters. No entrance choreography.
- **Easing:** enter `ease-out`, exit `ease-in`, move `ease-in-out`.
- **Duration:** micro 50–100ms, short 150–250ms, medium 250–400ms.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-26 | Initial design system created | Created by /design-consultation; engineered-document direction serving "board-ready, not AI-generated." Worked from design knowledge + user taste (no competitive research). |
| 2026-06-26 | Drop Inter for Hanken Grotesk (display) + Geist (body/data) | Inter reads as AI-generated; Hanken Grotesk + Geist stay neutral/serious while distinctive. Replaces the Inter currently in `app/globals.css`. |
| 2026-06-26 | Two-blue system: navy `#15314b` structural, cobalt `#2348FF` interactive-only | Adds an ownable, institutional accent reserved for interactivity; navy stays structural. Current code uses navy only. |
| 2026-06-26 | Signature risk: mono numbered eyebrow section labels | Spec-sheet seriousness no AI-report tool has; differentiates from friendly-sans category norm. |
