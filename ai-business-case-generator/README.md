# AI Business Case Generator

Turn an AI idea into a board-ready business case in minutes. Describe a use case,
industry, and a bit of organizational context — Claude streams back a structured,
executive-ready document you can edit and export to PDF.

![AI Business Case Generator — landing page](docs/screenshot.png)

Most AI initiatives die before they start because the people building them can't
speak the language of the people funding them. This tool produces a credible,
structured business case — problem, solution, ROI, risk, and next steps — written
for a CFO or board.

## What it generates

Every business case streams in as exactly seven sections, in a fixed order:

1. **Executive Summary**
2. **Problem Statement**
3. **Proposed Solution**
4. **Expected Benefits** (quantified, with a benefits table)
5. **Investment & ROI**
6. **Risk Factors & Mitigations** (with a risk table)
7. **Recommended Next Steps**

Missing inputs are filled with assumptions the model flags inline, so a thin form
still produces a complete document. Regulated industries (e.g. financial services,
healthcare) trigger explicit compliance-risk flagging.

## Features

- **Real-time streaming** — sections render progressively as Claude writes them.
- **PDF export** — client-side, print-optimized, one click.
- **Use-case templates** — common AI starters pre-fill the form.
- **Industry-aware prompting** — regulatory context is injected per industry.
- **No account, no database** — inputs live in React state and a URL-encoded query
  param; nothing is persisted server-side.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (theme defined in `app/globals.css` via `@theme inline` — no
  `tailwind.config`)
- **Anthropic SDK** (`@anthropic-ai/sdk`) with streaming responses
- **html2pdf.js** for client-side PDF export
- **Hanken Grotesk** (display) + **Geist** (body/data) + **JetBrains Mono** (labels)

## Design system

The visual language is the "Engineered Document" system: cool neutrals, a structural
deep-navy (`#15314b`) for rules, headings, and the brand mark, and a single saturated
cobalt (`#2348FF`) reserved for interactive elements only (buttons, focus, links,
selected states). See [`DESIGN.md`](DESIGN.md) for the full token set and rationale.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your Anthropic API key:

   ```bash
   cp .env.local.example .env.local
   # then edit .env.local and set ANTHROPIC_API_KEY
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

## Environment

```
ANTHROPIC_API_KEY=your_key_here
```

`.env.local` is gitignored.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build (also runs the TypeScript type-check)
- `npm run lint` — lint

## How it works

1. `app/generate/page.tsx` renders the input form. On submit, inputs are serialized
   to a URL-safe base64url `?data=` param (`lib/encode.ts`) and the user is routed to
   `/results`.
2. `components/ResultsView.tsx` decodes the param and POSTs to
   `app/api/generate/route.ts`, reading the streamed plain-text response chunk by chunk.
3. The route builds the prompt in `lib/prompts.ts` and streams Claude's output via a
   `ReadableStream`.
4. As text accumulates, `lib/markdown.ts` splits on `##` headings and renders each
   section progressively with a custom lightweight markdown renderer.

## Project structure

```
app/
  page.tsx                 Landing page
  generate/page.tsx        Input form
  results/page.tsx         Generated business case (streaming)
  api/generate/route.ts    Calls Claude, streams the response
  globals.css              Tailwind v4 theme + document styling
data/
  industries.ts            Industries + regulatory context
  use-case-templates.ts    Common AI use-case starters
lib/
  prompts.ts               System + dynamic user prompt
  markdown.ts              Lightweight markdown -> HTML + section splitter
  pdf-export.ts            Client-side PDF generation
  encode.ts                URL-safe input encoding between pages
  types.ts                 Shared input types
components/
  InputForm.tsx
  StreamingSection.tsx
  BusinessCaseDocument.tsx
  ExportBar.tsx
  InputsDrawer.tsx
  SiteHeader.tsx
```

## Notes

Generated documents are AI-drafted starting points. Review figures and assumptions
before sharing with leadership.
