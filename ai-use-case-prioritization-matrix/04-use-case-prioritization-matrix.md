# Claude Code Build Instructions: AI Use Case Prioritization Matrix

## What we're building

An interactive tool that helps enterprise teams evaluate, score, and prioritize a list of AI use cases across four dimensions: Business Impact, Implementation Feasibility, Risk Level, and Strategic Alignment. Users can enter their own use cases or choose from a prebuilt library of 40+ real-world examples organized by industry. The tool outputs a ranked prioritization matrix with a quadrant visualization, a recommended sequencing roadmap, and Claude-generated rationale for the top picks.

This is a portfolio piece demonstrating that you have a repeatable, structured methodology for the hardest early question in AI transformation: where do we actually start?

---

## The problem this solves

Every AI transformation engagement starts with the same conversation: "We have fifteen ideas for AI. Which one should we do first?" Most organizations either chase the shiniest use case, default to whatever a vendor is selling, or get paralyzed by the options. This tool gives transformation leads and program managers a structured, defensible way to evaluate and sequence AI investments — the same kind of analysis a Big 4 team would take three weeks to produce in a workshop.

The target user is a VP of AI Transformation, AI program lead, or senior technology executive preparing to brief a leadership team or board on AI investment priorities.

---

## Tech stack

- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts (scatter plot / quadrant chart + bar chart)
- **AI**: Anthropic SDK (`@anthropic-ai/sdk`) with streaming for rationale generation
- **Export**: `html2pdf.js` for PDF export
- **State**: React state + `useReducer` — no database, no auth

---

## Project structure

```
/
├── app/
│   ├── page.tsx                        # Landing page
│   ├── matrix/
│   │   └── page.tsx                    # Main tool: use case list + scoring
│   ├── results/
│   │   └── page.tsx                    # Quadrant visualization + roadmap
│   └── api/
│       └── prioritize/
│           └── route.ts                # Calls Claude for rationale
├── data/
│   ├── use-cases.ts                    # Prebuilt use case library (40+ cases)
│   ├── industries.ts                   # Industry list
│   └── scoring-criteria.ts            # Scoring dimension definitions
├── lib/
│   ├── scoring.ts                      # Scoring and ranking logic
│   ├── quadrant.ts                     # Quadrant assignment logic
│   └── pdf-export.ts
└── components/
    ├── UseCaseLibrary.tsx              # Browsable prebuilt library with filters
    ├── UseCaseCard.tsx                 # Individual use case (in list and library)
    ├── ScoringPanel.tsx                # Scoring sliders for a use case
    ├── QuadrantChart.tsx               # 2x2 scatter plot visualization
    ├── RankedList.tsx                  # Ordered list with scores
    ├── RoadmapView.tsx                 # Phased sequencing recommendation
    └── ExportBar.tsx
```

---

## Prebuilt use case library: data/use-cases.ts

40+ real-world AI use cases, organized by industry. Each use case has:

```typescript
interface UseCase {
  id: string
  name: string
  industry: string[]           // can span multiple industries
  category: string             // functional area
  description: string          // 1-2 sentences on what it does
  defaultScores: {
    businessImpact: number     // 1-5 suggested default
    feasibility: number        // 1-5 suggested default
    risk: number               // 1-5 (5 = lowest risk)
    strategicAlignment: number // left blank — user must fill
  }
  typicalTimeline: string      // e.g. "3-6 months"
  aiType: string               // e.g. "Generative AI", "Predictive Model", "Document AI"
  proofPoints: string          // brief real-world evidence, e.g. "Credit unions report 20% reduction in call escalations"
  regulatoryNote?: string      // optional flag for regulated industries
}
```

### Financial Services / Credit Unions

1. **Intelligent Member Service Assistant**
   Conversational AI that handles routine member inquiries (balances, transactions, loan status, FAQs) 24/7 via chat and voice, escalating complex issues to staff.
   Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 3-4 months | Type: Conversational AI
   Proof: Credit unions report 20% reduction in member escalations and significant reduction in average call handle time after deployment.
   Regulatory note: Ensure escalation paths for complaints and adverse actions comply with CFPB expectations.

2. **Loan Document Processing Automation**
   AI-powered extraction and validation of loan application documents (pay stubs, tax returns, bank statements), reducing manual review time and error rates.
   Default scores: Impact 5, Feasibility 4, Risk 4 | Timeline: 2-4 months | Type: Document AI
   Proof: Institutions report loan decision cycles compressing from days to hours.
   Regulatory note: Ensure audit trail for all automated decisions; human review required for adverse action.

3. **Real-Time Fraud Detection**
   Machine learning models that analyze transaction patterns in real time to flag anomalous activity, reducing false positives compared to rule-based systems.
   Default scores: Impact 5, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: Predictive Model
   Proof: Financial institutions consistently report fraud loss reduction of 20-40% with ML-based detection.
   Regulatory note: Model must be validated; disparate impact testing required under fair lending guidance.

4. **AI-Assisted Underwriting**
   Predictive models that augment (not replace) underwriter judgment, surfacing risk signals and suggesting decision pathways for loan applications.
   Default scores: Impact 4, Feasibility 3, Risk 2 | Timeline: 6-12 months | Type: Predictive Model
   Proof: Early adopters report underwriting throughput improvements of 30-50%.
   Regulatory note: High regulatory scrutiny. Requires SR 11-7 model validation, fair lending bias testing, and explainability documentation. Human remains in decision loop.

5. **Member Churn Prediction and Retention**
   Predictive model that identifies members showing early signals of attrition, enabling proactive outreach and personalized retention offers.
   Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 3-5 months | Type: Predictive Model
   Proof: Financial institutions report 15-20% reduction in churn with proactive AI-driven engagement.

6. **Next-Best-Product Recommendation**
   AI that analyzes member financial behavior and life events to recommend relevant products (savings accounts, auto loans, mortgages) at the right moment.
   Default scores: Impact 4, Feasibility 3, Risk 4 | Timeline: 4-6 months | Type: Predictive Model
   Proof: Cross-sell conversion improvements of up to 25% reported versus traditional campaign approaches.

7. **BSA/AML Alert Triage**
   AI that reviews and prioritizes the queue of suspicious activity alerts generated by transaction monitoring systems, reducing false positive workload for compliance staff.
   Default scores: Impact 4, Feasibility 3, Risk 2 | Timeline: 6-10 months | Type: Predictive Model
   Regulatory note: High regulatory sensitivity. Must document model logic for BSA exam. Human review required for all SAR filings.

8. **Staff Knowledge Assistant**
   Internal RAG-based assistant that helps frontline staff (branch, call center) instantly retrieve answers from policy documents, rate sheets, product guides, and compliance FAQs.
   Default scores: Impact 4, Feasibility 5, Risk 5 | Timeline: 2-3 months | Type: Generative AI / RAG
   Proof: Contact center agents become effective faster; training ramp reduced significantly.

9. **Complaint and Feedback Analysis**
   NLP model that categorizes, routes, and analyzes member complaints and survey feedback to surface systemic issues and compliance risks.
   Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 1-2 months | Type: NLP / Text Analytics

10. **Mortgage Pre-Qualification Assistant**
    Conversational AI that walks prospective members through mortgage pre-qualification, gathering information and setting realistic expectations before engaging a loan officer.
    Default scores: Impact 3, Feasibility 4, Risk 3 | Timeline: 3-5 months | Type: Conversational AI
    Regulatory note: Must not constitute a credit decision. Disclosures required.

### Healthcare

11. **Clinical Documentation Assistant**
    AI that listens to (or reads transcripts of) patient-provider interactions and generates structured clinical notes, reducing documentation burden on clinicians.
    Default scores: Impact 5, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: Generative AI
    Regulatory note: HIPAA compliance required. FDA may classify as a medical device depending on configuration.

12. **Prior Authorization Automation**
    AI agent that reads clinical documentation and payer policies to automate prior authorization submissions, reducing turnaround time and denial rates.
    Default scores: Impact 5, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: Agentic AI / Document AI

13. **Patient No-Show Prediction**
    Predictive model that identifies patients at high risk of missing appointments, enabling targeted outreach and overbooking strategies.
    Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 2-4 months | Type: Predictive Model

14. **Medical Coding Automation**
    AI-assisted ICD/CPT code assignment from clinical notes, reducing coder workload and improving coding accuracy.
    Default scores: Impact 4, Feasibility 4, Risk 3 | Timeline: 3-6 months | Type: Document AI / NLP

15. **Care Gap Identification**
    Predictive analytics that identifies patients overdue for preventive care, screenings, or chronic disease management, enabling proactive outreach.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 3-5 months | Type: Predictive Model

### Professional Services (Consulting, Legal, Accounting)

16. **Contract Review and Risk Extraction**
    AI that reads contracts and extracts key terms, flags unusual clauses, compares against standard templates, and produces a risk summary.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 2-4 months | Type: Document AI / Generative AI

17. **Research and Due Diligence Acceleration**
    AI assistant that synthesizes large volumes of documents, filings, and market data into structured summaries for analysts and consultants.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 2-3 months | Type: Generative AI / RAG

18. **Proposal and RFP Response Generation**
    AI that drafts responses to RFPs and client proposals by drawing on a library of past proposals, service descriptions, and case studies.
    Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 1-2 months | Type: Generative AI

19. **Meeting Summary and Action Item Extraction**
    AI that transcribes meetings and generates structured summaries with decisions made, open questions, and action items with owners.
    Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 1 month | Type: Generative AI

20. **Talent and Skills Matching**
    AI that matches client engagement requirements against staff skills profiles to optimize team composition and identify skill gaps.
    Default scores: Impact 3, Feasibility 4, Risk 5 | Timeline: 2-4 months | Type: Predictive Model / NLP

### Manufacturing and Operations

21. **Predictive Equipment Maintenance**
    ML models trained on sensor data that predict equipment failures before they occur, enabling proactive maintenance and reducing unplanned downtime.
    Default scores: Impact 5, Feasibility 3, Risk 4 | Timeline: 4-8 months | Type: Predictive Model / IoT AI

22. **Visual Quality Inspection**
    Computer vision system that inspects products on the production line for defects at speeds and accuracy levels impossible for human inspectors.
    Default scores: Impact 4, Feasibility 3, Risk 4 | Timeline: 4-8 months | Type: Computer Vision

23. **Demand Forecasting**
    ML models that forecast product demand by analyzing historical sales, market signals, seasonality, and external data, improving inventory planning.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 3-6 months | Type: Predictive Model

24. **Supply Chain Disruption Detection**
    AI that monitors supplier news, shipping data, and geopolitical signals to flag supply chain risks before they materialize.
    Default scores: Impact 4, Feasibility 3, Risk 4 | Timeline: 4-6 months | Type: Predictive Model / NLP

25. **Process Optimization Agent**
    AI agent that analyzes production line data and recommends process parameter adjustments to optimize yield, throughput, or energy use.
    Default scores: Impact 4, Feasibility 2, Risk 3 | Timeline: 6-12 months | Type: Agentic AI

### Retail and Consumer

26. **Personalized Product Recommendations**
    AI recommendation engine that surfaces relevant products to customers based on browsing history, purchase patterns, and similar customer profiles.
    Default scores: Impact 4, Feasibility 4, Risk 5 | Timeline: 3-5 months | Type: Recommendation System

27. **Inventory Optimization**
    ML model that optimizes stock levels across locations, reducing both stockouts and overstock, by predicting demand at SKU/location level.
    Default scores: Impact 4, Feasibility 3, Risk 4 | Timeline: 4-6 months | Type: Predictive Model

28. **Customer Service Automation**
    AI that handles tier-1 customer service inquiries (order status, returns, product questions) via chat, reducing contact center volume.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 2-4 months | Type: Conversational AI

29. **Dynamic Pricing**
    AI that adjusts product prices in real time based on demand signals, competitor pricing, inventory levels, and margin targets.
    Default scores: Impact 4, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: Predictive Model
    Regulatory note: Price discrimination risks; legal review recommended.

30. **Visual Search**
    Computer vision that allows customers to search for products by uploading a photo, improving product discovery.
    Default scores: Impact 3, Feasibility 3, Risk 5 | Timeline: 4-6 months | Type: Computer Vision

### Cross-Industry / Enterprise-Wide

31. **Internal IT Helpdesk Assistant**
    AI that handles tier-1 IT support requests (password resets, software access, troubleshooting guides) via chat, deflecting tickets from the IT team.
    Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 1-2 months | Type: Generative AI / RAG

32. **HR Policy and Benefits Assistant**
    AI that answers employee questions about HR policies, benefits, PTO, and onboarding, drawing from the employee handbook and HR documentation.
    Default scores: Impact 3, Feasibility 5, Risk 5 | Timeline: 1-2 months | Type: Generative AI / RAG

33. **Automated Report Generation**
    AI that generates routine business reports (weekly ops summaries, performance dashboards, board reports) from structured data sources.
    Default scores: Impact 3, Feasibility 4, Risk 5 | Timeline: 2-3 months | Type: Generative AI

34. **Procurement and Vendor Contract Intelligence**
    AI that analyzes vendor contracts at scale to identify cost-saving opportunities, expiring terms, and non-standard clauses across the contract portfolio.
    Default scores: Impact 4, Feasibility 4, Risk 4 | Timeline: 2-4 months | Type: Document AI

35. **Cybersecurity Threat Detection**
    AI that analyzes network traffic, logs, and user behavior to detect anomalies and potential security threats in real time.
    Default scores: Impact 5, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: Predictive Model / Anomaly Detection

36. **Compliance Monitoring and Reporting**
    AI that continuously monitors transactions, communications, and processes against regulatory rules, flagging potential violations for human review.
    Default scores: Impact 4, Feasibility 3, Risk 3 | Timeline: 4-8 months | Type: NLP / Rule-Augmented AI
    Regulatory note: Human review required before any regulatory filing or enforcement action.

37. **Employee Productivity Assistant (Copilot-style)**
    Generative AI integrated into productivity tools (email, documents, meetings) to help employees draft, summarize, and research faster.
    Default scores: Impact 3, Feasibility 5, Risk 4 | Timeline: 1-3 months | Type: Generative AI

38. **Customer Sentiment and Voice of Customer Analysis**
    NLP that analyzes customer interactions across channels (calls, emails, reviews, surveys) to surface themes, sentiment trends, and emerging issues.
    Default scores: Impact 3, Feasibility 4, Risk 5 | Timeline: 2-3 months | Type: NLP / Text Analytics

39. **Sales Forecasting and Pipeline Intelligence**
    AI that analyzes CRM data to predict deal close probability, forecast revenue, and surface at-risk deals requiring attention.
    Default scores: Impact 4, Feasibility 4, Risk 5 | Timeline: 2-4 months | Type: Predictive Model

40. **Intelligent Process Automation (IPA)**
    Combination of AI and RPA that handles complex document-heavy workflows end to end — receiving input, extracting data, making decisions, and taking action.
    Default scores: Impact 4, Feasibility 3, Risk 4 | Timeline: 4-8 months | Type: Agentic AI / RPA

41. **Code Generation and Developer Assistance**
    AI coding assistant that helps developers write, review, and debug code, accelerating software development cycles.
    Default scores: Impact 4, Feasibility 5, Risk 4 | Timeline: 1-2 months | Type: Generative AI

42. **Accessibility and Language Support**
    AI that provides real-time translation, transcription, and accessibility features across customer and employee touchpoints.
    Default scores: Impact 3, Feasibility 4, Risk 5 | Timeline: 2-4 months | Type: NLP / Generative AI

---

## Scoring dimensions: data/scoring-criteria.ts

Four dimensions, each scored 1-5 by the user. Provide clear guidance text for each score level.

### 1. Business Impact (weight: 35%)
How much value does this use case deliver if it succeeds?
- 5: Transformational — directly drives major revenue, cost reduction, or competitive differentiation
- 4: Significant — measurable improvement in a core business metric (cost, speed, quality, member/customer experience)
- 3: Moderate — meaningful efficiency gain in an important process
- 2: Minor — incremental improvement, limited strategic significance
- 1: Minimal — marginal benefit, hard to measure

### 2. Implementation Feasibility (weight: 25%)
How achievable is this given our current data, talent, and technology?
- 5: Very High — data is ready, technology is mature, vendor solutions exist, low integration complexity
- 4: High — some preparation needed but no major blockers
- 3: Moderate — meaningful data or integration work required, or limited internal expertise
- 2: Low — significant gaps in data readiness, talent, or infrastructure
- 1: Very Low — foundational capabilities are missing; major investment required before this is viable

### 3. Risk Level (score reflects LOW risk = HIGH number)
What is the regulatory, operational, and reputational risk if this goes wrong?
- 5: Very Low Risk — no regulatory exposure, easy to reverse, limited customer impact if errors occur
- 4: Low Risk — minor regulatory exposure, errors are catchable before impact
- 3: Moderate Risk — some regulatory exposure or customer impact from errors; human oversight required
- 2: High Risk — significant regulatory scrutiny, fair lending or privacy implications, errors could cause harm
- 1: Very High Risk — high regulatory sensitivity (credit decisions, health outcomes, employment), major compliance requirements

### 4. Strategic Alignment (weight: 20%)
How well does this use case support the organization's stated strategic priorities?
- 5: Core — directly advances a named strategic initiative or OKR
- 4: Strong — clearly supports strategic direction even if not explicitly named
- 3: Moderate — adjacent to strategic priorities; indirect support
- 2: Weak — limited connection to current strategic agenda
- 1: Misaligned — does not support current organizational priorities

---

## Scoring logic: lib/scoring.ts

```typescript
export interface UseCaseScore {
  id: string
  name: string
  businessImpact: number       // 1-5
  feasibility: number          // 1-5
  risk: number                 // 1-5 (5 = lowest risk)
  strategicAlignment: number   // 1-5
}

export interface ScoredUseCase extends UseCaseScore {
  weightedScore: number        // composite score
  quadrant: QuadrantLabel
  recommendedPhase: 1 | 2 | 3
}

export type QuadrantLabel =
  | 'Quick Wins'          // High impact, High feasibility
  | 'Strategic Bets'      // High impact, Low feasibility
  | 'Fill-ins'            // Low impact, High feasibility
  | 'Deprioritize'        // Low impact, Low feasibility

// Weights
const WEIGHTS = {
  businessImpact: 0.35,
  feasibility: 0.25,
  risk: 0.20,
  strategicAlignment: 0.20,
}

export function computeWeightedScore(scores: UseCaseScore): number {
  return (
    scores.businessImpact * WEIGHTS.businessImpact +
    scores.feasibility * WEIGHTS.feasibility +
    scores.risk * WEIGHTS.risk +
    scores.strategicAlignment * WEIGHTS.strategicAlignment
  )
}

export function assignQuadrant(scores: UseCaseScore): QuadrantLabel {
  const highImpact = scores.businessImpact >= 3.5
  const highFeasibility = scores.feasibility >= 3.5
  if (highImpact && highFeasibility) return 'Quick Wins'
  if (highImpact && !highFeasibility) return 'Strategic Bets'
  if (!highImpact && highFeasibility) return 'Fill-ins'
  return 'Deprioritize'
}

export function assignPhase(useCase: ScoredUseCase): 1 | 2 | 3 {
  // Phase 1: Quick Wins with high weighted score
  // Phase 2: Strategic Bets and remaining Quick Wins
  // Phase 3: Fill-ins and lower-priority items
}

export function rankUseCases(scored: ScoredUseCase[]): ScoredUseCase[] {
  return [...scored].sort((a, b) => b.weightedScore - a.weightedScore)
}
```

---

## Main tool page: app/matrix/page.tsx

Two-panel layout on desktop. Left panel: use case list. Right panel: scoring panel for the selected use case.

### Left panel — use case list

At the top: a button "Browse use case library" that opens the library modal.

List of use cases the user has added (initially empty). Each item shows:
- Use case name
- Industry tag
- Current scores as small colored dots or mini bars (so the user can see scoring status at a glance)
- Edit and remove buttons

At the bottom of the list: "+ Add custom use case" button — opens a simple form to enter a name, description, and industry.

When 2 or more use cases are added and scored, show a "See prioritization results" button.

### Right panel — scoring panel

When a use case is selected, show its name, description, and proof points at the top.

Below that, four scoring sliders (1-5) — one per dimension. Each slider shows:
- Dimension name and weight (e.g. "Business Impact — 35%")
- Guidance text for the current score level (updates as the slider moves)
- The current numeric value

Include a "Suggest scores" button that pre-fills the default scores from the use case library entry (if applicable) — user can override.

Progress indicator: show how many of the user's use cases still need scoring.

### Library modal

Opens as a full-screen modal. Left sidebar: industry filter (All, Financial Services, Healthcare, Professional Services, Manufacturing, Retail, Cross-Industry). Search bar at top.

Each use case shown as a card:
- Name, industry tag, AI type tag, typical timeline
- One-line description
- Proof point in italic
- Regulatory flag icon if applicable
- "+ Add to my list" button — adds to the user's use case list with default scores pre-filled

Allow adding multiple use cases before closing the modal.

---

## Results page: app/results/page.tsx

Four sections, presented in tabs or scroll sections:

### Section 1: Quadrant Chart

A 2x2 scatter plot:
- X axis: Feasibility (left = low, right = high)
- Y axis: Business Impact (bottom = low, top = high)
- Four labeled quadrants: Quick Wins (top right), Strategic Bets (top left), Fill-ins (bottom right), Deprioritize (bottom left)
- Each use case plotted as a labeled dot, sized by weighted score, colored by quadrant
- Clicking a dot shows a tooltip with name, scores, and recommended phase

Use Recharts `ScatterChart` with `Scatter`, `XAxis`, `YAxis`, `Tooltip`, `ReferenceLine` to draw the quadrant dividers.

### Section 2: Ranked List

Ordered list of all use cases by weighted score. For each:
- Rank number
- Name and industry
- Quadrant badge (color-coded)
- Weighted score (shown as X.X / 5.0)
- Score breakdown: four small bars for each dimension
- Recommended phase badge (Phase 1 / 2 / 3)

### Section 3: Phased Roadmap

A three-phase visual timeline:

**Phase 1: Quick Wins (0-6 months)**
Use cases in the Quick Wins quadrant with highest weighted scores. These have high impact and high feasibility — do these first to build momentum and prove ROI.

**Phase 2: Strategic Investments (6-18 months)**
Strategic Bets with highest scores. High impact but require capability building — start preparing now while Phase 1 is running.

**Phase 3: Fill-ins and Longer Horizon (18+ months)**
Remaining items, evaluated opportunistically. Deprioritize quadrant items flagged with a note: "Revisit when strategic priorities or feasibility changes."

### Section 4: Claude Recommendations

A Claude-generated narrative section. Two parts:

**Overall assessment** (3-4 sentences): What does this portfolio of use cases tell us about the organization's AI opportunity? What should leadership take away?

**Top 3 priority rationale**: For the top 3 ranked use cases, a paragraph each explaining why this use case deserves priority, what success looks like, and what the critical dependencies are. Be specific to the scores and proof points, not generic.

**One risk flag**: What is the highest-risk use case in the list (lowest risk score), and what should the organization know before pursuing it?

Stream this section from the Claude API.

---

## API route: app/api/prioritize/route.ts

POST endpoint. Accepts the full scored use case list with all scores and rankings.

**System prompt:**
```
You are a senior AI transformation advisor with deep experience helping enterprises prioritize 
AI investments. You give direct, specific advice grounded in the actual scores and data 
provided — not generic recommendations. You understand that sequencing AI investments is as 
important as selecting them, and that quick wins matter enormously for building organizational 
momentum. You know that high-risk use cases in regulated industries (financial services, 
healthcare) require special treatment regardless of their impact score.
```

**User prompt:** include all use case names, scores, quadrant assignments, and proof points. Ask Claude to produce the overall assessment and per-use-case rationale as described above. Request JSON output with keys: `overallAssessment`, `topThreeRationale` (array of {name, rationale}), `riskFlag` {name, rationale}.

Use `claude-sonnet-4-6`. Stream the response. API key from `process.env.ANTHROPIC_API_KEY`.

---

## Export

PDF export via `html2pdf.js`. The PDF should include:
- A cover section: "AI Use Case Prioritization — [date]"
- The ranked list with scores (the quadrant chart can be omitted or included as a static image)
- The phased roadmap
- The Claude-generated rationale
- A footer noting this was generated with the AI Use Case Prioritization Matrix tool

Also offer "Copy ranked list as CSV" — simple export of use case name, scores, weighted score, quadrant, and recommended phase.

---

## Visual design

Authoritative and data-forward. This is a tool that produces a decision artifact, not a consumer app.

- Background: light gray
- Document/panel areas: white with subtle shadow
- Quadrant chart: use four distinct colors for the quadrants — consider green (Quick Wins), blue (Strategic Bets), amber (Fill-ins), gray (Deprioritize)
- Ranked list: alternating row shading, clear score visualization
- Phase roadmap: horizontal timeline with phase lanes, color-coded to match quadrant colors
- Badges: small, color-coded by quadrant
- Regulatory flags: amber warning icon — visible but not alarming
- Mobile: the scoring panel collapses below the use case list; the quadrant chart renders as a simplified ranked list view

---

## UX details

- Autosave to `localStorage` so users don't lose their work if they navigate away
- A "Share / Resume" feature: encode the full use case list and scores as a URL param so the user can bookmark or share the session
- "Reset scores" button on each use case — returns to defaults
- A summary bar at the top of the matrix page: "X use cases added, Y scored, Z ready for results"
- Scoring panel shows an alert if a use case has a risk score of 1 or 2: "High regulatory sensitivity. Review with compliance before prioritizing."

---

## Environment

```
ANTHROPIC_API_KEY=your_key_here
```

---

## Suggested build order

1. Scaffold Next.js + Tailwind
2. Build `use-cases.ts` with all 42 use cases
3. Build `scoring-criteria.ts` with dimension definitions and guidance text
4. Build `scoring.ts` with weighted score, quadrant, and phase logic
5. Build the library modal component
6. Build the main matrix page (use case list + scoring panel)
7. Build the results page — ranked list first, then quadrant chart, then roadmap
8. Build the Claude API route and wire up the recommendations section
9. Add localStorage autosave and URL encoding
10. Add PDF export and CSV export
11. Build landing page
12. Polish: regulatory flag alerts, scoring guidance text, mobile layout, loading states

---

## Definition of done

- User can browse the library, add use cases, and score them
- Default scores pre-fill from library data and can be overridden
- Quadrant chart renders correctly with all use cases plotted
- Ranked list shows correct weighted scores and phase assignments
- Phased roadmap organizes use cases into the three phases correctly
- Claude recommendations stream in and are specific to the actual use cases and scores
- Regulatory flags are visible on high-risk use cases in both the library and results
- localStorage autosave works
- PDF export produces a clean, printable document
- CSV export works correctly
- Looks professional enough to present to a board or leadership team as a real decision artifact
