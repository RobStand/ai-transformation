# Claude Code Build Instructions: AI Business Case Generator

## What we're building

A web app that helps enterprise teams generate a structured, executive-ready AI business case. The user inputs a use case, industry, and key organizational parameters. Claude generates a complete business case document — problem statement, proposed solution, ROI estimate, risk factors, success metrics, and an executive summary — formatted for a CFO or board audience.

This is a portfolio piece demonstrating AI transformation methodology. It should feel like a real consulting deliverable tool, not a chatbot.

---

## The problem this solves

Most AI initiatives die before they start because the people building them can't speak the language of the people funding them. A Big 4 firm would charge $30–50K to produce a polished business case for an AI initiative. This tool produces a credible first draft in five minutes. The target user is an internal AI champion or transformation lead who needs to get budget approved.

---

## Tech stack

- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic SDK (`@anthropic-ai/sdk`) with streaming
- **Export**: `html2pdf.js` or `@react-pdf/renderer` for PDF export
- **State**: React state only — no database, no auth

---

## Project structure

```
/
├── app/
│   ├── page.tsx                        # Landing page
│   ├── generate/
│   │   └── page.tsx                    # Input form
│   ├── results/
│   │   └── page.tsx                    # Generated business case
│   └── api/
│       └── generate/
│           └── route.ts                # Calls Claude, streams response
├── data/
│   ├── industries.ts                   # Industry list with regulatory context
│   └── use-case-templates.ts           # Common AI use case patterns
├── lib/
│   ├── prompts.ts                      # Prompt construction logic
│   └── pdf-export.ts                   # PDF generation utility
└── components/
    ├── InputForm.tsx
    ├── StreamingSection.tsx            # Renders a section as it streams in
    ├── BusinessCaseDocument.tsx        # Full assembled document
    └── ExportBar.tsx                   # Copy / PDF / print controls
```

---

## Input form: app/generate/page.tsx

Collect the following inputs. Group them into three sections with clear headings. Use a clean single-column layout — no wizard steps, just a well-organized form on one page.

**Section 1: The opportunity**
- Use case name (text input, e.g. "Automated loan underwriting assistance")
- Industry (dropdown — see industries.ts)
- Problem being solved (textarea, 2-3 sentences — what is the current pain?)
- Who benefits (dropdown: customers, employees, both)
- Current state (textarea — how is this done today? what are the costs/inefficiencies?)

**Section 2: The organization**
- Organization size (dropdown: <500 employees, 500–5,000, 5,000–50,000, 50,000+)
- Risk tolerance (slider or segmented control: Conservative / Moderate / Aggressive)
- Existing AI maturity (dropdown: No AI yet, Experimenting, Some production AI, Scaled AI)
- Primary constraint (dropdown: Budget, Talent, Data, Regulatory, Executive buy-in)

**Section 3: The numbers (optional but encouraged)**
- Estimated number of people/transactions affected per year (number input)
- Current cost or time per transaction (text input, freeform)
- Target improvement (text input, freeform — e.g. "reduce processing time by 60%")

Submit button: "Generate business case" — triggers the API call and navigates to results page, passing inputs as URL-encoded state or query params.

Do not use a `<form>` element. Use React state and onClick handlers throughout.

---

## Output structure

The business case has seven sections. Claude generates each in order. Stream the response and render each section as it arrives — users should see the document build in real time.

1. **Executive Summary** — 3–4 sentences. Crisp, board-ready. Leads with the business outcome, not the technology.

2. **Problem Statement** — The current state, quantified where possible. What is it costing the organization in time, money, risk, or competitive position? 2–3 paragraphs.

3. **Proposed Solution** — What AI approach addresses this problem. Describe the solution in business terms first, technology second. Include how it integrates with existing workflows. 2–3 paragraphs.

4. **Expected Benefits** — Structured as a table with three columns: Benefit, How Measured, Estimated Impact. Include both quantitative (cost savings, throughput, error reduction) and qualitative (employee experience, member/customer trust) benefits. Aim for 5–7 rows.

5. **Investment & ROI** — Estimated cost categories (implementation, integration, change management, ongoing operations), estimated payback period, and a simple ROI narrative. Be honest about uncertainty — use ranges, not false precision.

6. **Risk Factors & Mitigations** — A table: Risk, Likelihood (High/Med/Low), Impact (High/Med/Low), Mitigation. 4–6 rows. Include regulatory, operational, and adoption risks. For regulated industries (banking, healthcare, insurance), flag compliance risks specifically.

7. **Recommended Next Steps** — Three to five concrete actions with a suggested owner type (e.g. "CTO", "AI Program Lead", "Legal/Compliance") and rough timeline. Close with a call to action for the executive reader.

---

## API route: app/api/generate/route.ts

POST endpoint. Accepts the full input object. Constructs the Claude prompt and streams the response back using the Vercel AI SDK streaming pattern or Next.js `ReadableStream`.

**System prompt:**
```
You are a senior AI transformation advisor with experience leading AI programs at large 
enterprises and regulated industries. You write business cases that speak to executives — 
focused on business outcomes, financially literate, honest about risk, and free of 
technology jargon. Your writing is direct, clear, and structured. You do not use 
consulting filler language. Every claim is grounded in the inputs provided.
```

**User prompt:** construct dynamically from the form inputs. Include all provided fields. If optional fields were left blank, instruct Claude to make reasonable assumptions and flag them explicitly in the output.

Instruct Claude to output each section with a clear markdown heading (##) so the frontend can parse and render them separately.

Use `claude-sonnet-4-6`. Stream the response. Set API key from `process.env.ANTHROPIC_API_KEY`.

---

## Results page: app/results/page.tsx

- Show a document-style layout — white card on light gray background, like a real report
- As each section streams in, render it progressively under its heading
- Show a subtle loading indicator ("Generating..." with a pulsing dot) while streaming
- Once complete, show the export bar: Copy to clipboard / Download PDF / Print
- Include a "Start over" link that returns to the input form
- The full set of inputs that generated this case should be summarized in a collapsed sidebar or drawer (so the reader knows what assumptions were fed in)

---

## PDF export: lib/pdf-export.ts

Use `html2pdf.js` (client-side, no server needed) to generate a clean PDF from the rendered document. Style the PDF to look like a real business document — not a webpage printout. Include:
- A header with the use case name and generation date
- Page numbers
- Clean typography — no colored backgrounds in the PDF

---

## data/industries.ts

Include at minimum: Financial Services / Banking, Credit Unions, Insurance, Healthcare, Retail, Manufacturing, Professional Services, Government / Public Sector, Education, Energy & Utilities, Logistics & Supply Chain, Technology.

For each industry, include a short string of regulatory/compliance context that gets injected into the prompt (e.g. for Financial Services: "Subject to fair lending laws, BSA/AML requirements, model risk management guidance (SR 11-7), and increasing regulatory scrutiny of algorithmic decision-making.").

---

## data/use-case-templates.ts

Optional but useful: a list of 15–20 common AI use cases the user can select to pre-fill the form. Examples: intelligent document processing, customer service automation, fraud detection, predictive maintenance, demand forecasting, employee onboarding assistant, compliance monitoring, credit risk modeling. Selecting a template pre-populates the use case name and problem statement fields (user can edit).

---

## Visual design

Professional and document-oriented. This is not a colorful app — it should feel like something a McKinsey partner would pull up in a client meeting.

- Background: light gray (`gray-50`)
- Document card: white, generous padding, subtle shadow
- Typography: clean serif or Inter — whichever looks more like a real document
- Section headings: clear hierarchy, not overstyled
- Tables: clean borders, alternating row shading
- Accent color: single deep color — navy, slate, or dark teal
- Mobile: functional but this is primarily a desktop tool

---

## Environment

```
ANTHROPIC_API_KEY=your_key_here
```

Add `.env.local` to `.gitignore`.

---

## Suggested build order

1. Scaffold Next.js + Tailwind
2. Build `industries.ts` and `use-case-templates.ts`
3. Build `prompts.ts` — the prompt construction logic
4. Build the input form page
5. Build the API route with streaming
6. Build the results page with progressive rendering
7. Add PDF export
8. Build landing page
9. Polish: loading states, error handling, mobile layout

---

## Definition of done

- User can fill in the form and receive a complete, structured business case
- Document streams in progressively — does not wait for full completion to start rendering
- All seven sections appear with proper formatting including tables
- PDF export produces a clean, printable document
- Industry-specific regulatory context appears in the Risk section for regulated industries
- Use case templates pre-fill the form correctly
- Looks professional enough to demo to a hiring manager or show to an enterprise customer
