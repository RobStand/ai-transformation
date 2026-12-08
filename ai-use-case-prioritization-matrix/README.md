# AI Use Case Prioritization Matrix

Stop arguing about which AI project to do first. **Score every candidate use case
on the four things that actually matter, see them ranked, and get a phased roadmap
with an advisor-grade rationale** — the kind of analysis a Big 4 team would bill three
weeks for, in a few minutes.

<p align="center">
  <img src="docs/screenshots/landing.png" alt="AI Use Case Prioritization Matrix — landing page" width="100%">
</p>

Built with Next.js + TypeScript + Tailwind. No database, no login — your session lives
in the browser and travels as a shareable link.

---

## What it does

Every use case is scored 1–5 across four weighted dimensions, then placed on an
Impact × Feasibility quadrant and sequenced into a roadmap.

| Dimension | Weight | Question |
| --- | --- | --- |
| **Business Impact** | 35% | How much value does this deliver if it succeeds? |
| **Implementation Feasibility** | 25% | How achievable is it given current data, talent, and tech? |
| **Risk Level** | 20% | Regulatory, operational, reputational risk *(higher score = lower risk)* |
| **Strategic Alignment** | 20% | How well does it support stated strategic priorities? |

Quadrants split at a **3.5** threshold on impact and feasibility:

- 🔵 **Strategic Bets** — high impact, build the capability
- 🟢 **Quick Wins** — high impact, high feasibility
- 🟠 **Fill-ins** — low impact, easy to do
- ⚪ **Deprioritize** — low impact, low feasibility

## Screens

**Score** — Pull from a library of **42 real-world use cases** across six industries
(or add your own). Defaults pre-fill from the library; every slider is editable, with
plain-English guidance for each level.

<p align="center">
  <img src="docs/screenshots/matrix-scoring.png" alt="Scoring screen with the use case list and weighted sliders" width="100%">
</p>

**Prioritize** — A quadrant chart, ranked list, phased roadmap, and a streamed
Claude-generated narrative. Export the whole thing to PDF or CSV.

<p align="center">
  <img src="docs/screenshots/results-quadrant.png" alt="Results quadrant chart plotting use cases by impact and feasibility" width="100%">
</p>

## Quick start

```bash
npm install
cp .env.example .env        # add your ANTHROPIC_API_KEY (optional)
npm run dev                 # http://localhost:3000
```

Everything — the library, scoring, quadrant chart, ranked list, roadmap, and CSV/PDF
export — works **without an API key**. A valid `ANTHROPIC_API_KEY` only powers the
streamed Claude rationale on the results page.

```
ANTHROPIC_API_KEY=your_key_here
# ANTHROPIC_MODEL=claude-sonnet-4-6   # optional override
```

## How it works

1. **`/matrix`** — Browse or add use cases, then score each on four sliders. Work
   autosaves to `localStorage`; **Share / Resume** copies a URL that encodes the full
   session so you can bookmark it or hand it to a colleague.
2. **`/results`** — Quadrant chart, ranked list, phased roadmap, and the streamed
   Claude narrative. Export to PDF or CSV.

## Tech stack

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS** — design system defined in [`DESIGN.md`](DESIGN.md)
- **Recharts** — quadrant scatter chart
- **@anthropic-ai/sdk** — streaming rationale generation
- **html2pdf.js** — PDF export
- React `useReducer` + `localStorage` — no database, no auth

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run typecheck` | TypeScript check (no emit) |

## Project structure

```
app/        Landing, /matrix, /results, /api/prioritize
components/  Library, scoring panel, quadrant chart, ranked list, roadmap, export
data/        Use case library (42 cases), industries, scoring criteria
lib/         Scoring, quadrant, results/CSV, storage + URL share, PDF export, store
```

## Design

The visual system — typography, color, spacing, motion, and accessibility rules — is
documented in [`DESIGN.md`](DESIGN.md) and is the source of truth for any UI change.
