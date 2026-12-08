# Copilot instructions: AI Business Case Generator

Next.js app that streams an executive-ready AI business case from Claude based on a form of
inputs. React state only — no database, no auth.

## Critical: framework versions

- **Next.js 16 (App Router)** and **Tailwind CSS v4** — both differ from older conventions.
  Per `AGENTS.md`, read the relevant guide in `node_modules/next/dist/docs/` before writing
  framework code; APIs and file structure may differ from training data.
- Tailwind v4 has **no `tailwind.config`**. The theme is defined in CSS via `@theme inline`
  in `app/globals.css` (color/font tokens like `--color-accent`, `--font-inter`). Add design
  tokens there, not in a JS config.
- `next.config.ts` pins `turbopack.root` to this directory because a stray lockfile exists in
  `$HOME`; don't remove it.

## Commands

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` — production build (also runs `tsc` type-check)
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)
- No test runner is configured.

## Architecture & data flow

1. `app/generate/page.tsx` renders `components/InputForm.tsx`. The form uses **React state and
   `onClick` only — no `<form>` element** (intentional).
2. On submit, inputs are serialized to a single URL-safe base64url `?data=` query param via
   `lib/encode.ts` (`encodeInputs`/`decodeInputs`) and the user is routed to `/results`.
3. `components/ResultsView.tsx` decodes the param, POSTs the inputs to `app/api/generate/route.ts`,
   and reads the streamed **plain-text** response chunk by chunk.
4. The route builds the prompt in `lib/prompts.ts` and streams Claude's output via a
   `ReadableStream` (model id `claude-sonnet-4-6`, key from `process.env.ANTHROPIC_API_KEY`).
5. As text accumulates, `lib/markdown.ts` `splitSections` keys on `##` headings and renders each
   section progressively with the custom renderer.

## Key conventions

- **Prompt logic lives only in `lib/prompts.ts`.** `SYSTEM_PROMPT` + `buildUserPrompt`. The model
  must emit **exactly seven `##` sections** in a fixed order; the frontend parser and PDF depend on
  this. Missing optional inputs are filled with assumptions the model flags inline.
- **Custom markdown renderer** in `lib/markdown.ts` — there is no markdown library. It supports only
  `##/###` headings, GFM tables, lists, bold/italic/code. If output needs new markdown features, extend
  this renderer.
- **Streaming error channel**: the API appends `\n\n[ERROR] <message>` into the text stream on failure
  (it does not switch status codes mid-stream). `ResultsView` scans accumulated text for `[ERROR]`.
- **No synchronous `setState` in effect bodies** (ESLint `react-hooks/set-state-in-effect` is enforced).
  Derive initial state during render / `useMemo` and only call `setState` inside async callbacks — see
  `ResultsView.tsx`.
- **`data/industries.ts`** entries carry a `regulated` boolean + `regulatoryContext` string that get
  injected into the prompt; regulated industries trigger explicit compliance-risk flagging.
- **`data/use-case-templates.ts`** entries pre-fill the form (use case name, problem, suggested industry).
- **PDF export** (`lib/pdf-export.ts`) is client-only: `html2pdf.js` is dynamically imported (references
  `window`). Its bundled types are imperfect, so the fluent chain is cast to a local `FluentWorker`
  interface — keep that pattern when editing.
- **`data-no-print`** marks DOM that must be stripped from the PDF/print output.
- Path alias `@/*` maps to the repo root.

## Design

Professional document aesthetic: **Inter + JetBrains Mono**, cool neutrals (gray-50 background,
white cards), single deep navy accent (`--accent: #15314b`). The streamed document is styled by the
`.doc-prose` rules in `app/globals.css`. Avoid serif fonts and warm/colored backgrounds.

## Environment

Copy `.env.local.example` to `.env.local` and set `ANTHROPIC_API_KEY`. `.env.local` is gitignored.

## gstack

This environment has the **gstack** skill suite installed (`~/.claude/skills/gstack`).

- Use the **`/browse`** skill from gstack for **all web browsing**.
- **Never** use `mcp__claude-in-chrome__*` tools.

Available gstack skills: `/office-hours`, `/plan-ceo-review`, `/plan-eng-review`,
`/plan-design-review`, `/design-consultation`, `/design-shotgun`, `/design-html`, `/review`,
`/ship`, `/land-and-deploy`, `/canary`, `/benchmark`, `/browse`, `/connect-chrome`, `/qa`,
`/qa-only`, `/design-review`, `/setup-browser-cookies`, `/setup-deploy`, `/setup-gbrain`,
`/retro`, `/investigate`, `/document-release`, `/document-generate`, `/codex`, `/cso`,
`/autoplan`, `/plan-devex-review`, `/devex-review`, `/careful`, `/freeze`, `/guard`,
`/unfreeze`, `/gstack-upgrade`, `/learn`.
