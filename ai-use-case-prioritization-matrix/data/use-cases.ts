export interface UseCaseDefaultScores {
  businessImpact: number // 1-5 suggested default
  feasibility: number // 1-5 suggested default
  risk: number // 1-5 (5 = lowest risk)
  strategicAlignment: number | null // left blank — user must fill
}

export interface UseCase {
  id: string
  name: string
  industry: string[] // industry ids; can span multiple
  category: string // functional area
  description: string // 1-2 sentences on what it does
  defaultScores: UseCaseDefaultScores
  typicalTimeline: string // e.g. "3-6 months"
  aiType: string // e.g. "Generative AI", "Predictive Model", "Document AI"
  proofPoints: string // brief real-world evidence
  regulatoryNote?: string // optional flag for regulated industries
}

export const USE_CASES: UseCase[] = [
  // ── Financial Services / Credit Unions ──────────────────────────────
  {
    id: 'fs-member-service-assistant',
    name: 'Intelligent Member Service Assistant',
    industry: ['financial-services'],
    category: 'Customer Service',
    description:
      'Conversational AI that handles routine member inquiries (balances, transactions, loan status, FAQs) 24/7 via chat and voice, escalating complex issues to staff.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '3-4 months',
    aiType: 'Conversational AI',
    proofPoints:
      'Credit unions report 20% reduction in member escalations and significant reduction in average call handle time after deployment.',
    regulatoryNote:
      'Ensure escalation paths for complaints and adverse actions comply with CFPB expectations.',
  },
  {
    id: 'fs-loan-doc-processing',
    name: 'Loan Document Processing Automation',
    industry: ['financial-services'],
    category: 'Operations',
    description:
      'AI-powered extraction and validation of loan application documents (pay stubs, tax returns, bank statements), reducing manual review time and error rates.',
    defaultScores: { businessImpact: 5, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Document AI',
    proofPoints:
      'Institutions report loan decision cycles compressing from days to hours.',
    regulatoryNote:
      'Ensure audit trail for all automated decisions; human review required for adverse action.',
  },
  {
    id: 'fs-fraud-detection',
    name: 'Real-Time Fraud Detection',
    industry: ['financial-services'],
    category: 'Risk & Compliance',
    description:
      'Machine learning models that analyze transaction patterns in real time to flag anomalous activity, reducing false positives compared to rule-based systems.',
    defaultScores: { businessImpact: 5, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Financial institutions consistently report fraud loss reduction of 20-40% with ML-based detection.',
    regulatoryNote:
      'Model must be validated; disparate impact testing required under fair lending guidance.',
  },
  {
    id: 'fs-ai-underwriting',
    name: 'AI-Assisted Underwriting',
    industry: ['financial-services'],
    category: 'Risk & Compliance',
    description:
      'Predictive models that augment (not replace) underwriter judgment, surfacing risk signals and suggesting decision pathways for loan applications.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 2, strategicAlignment: null },
    typicalTimeline: '6-12 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Early adopters report underwriting throughput improvements of 30-50%.',
    regulatoryNote:
      'High regulatory scrutiny. Requires SR 11-7 model validation, fair lending bias testing, and explainability documentation. Human remains in decision loop.',
  },
  {
    id: 'fs-churn-prediction',
    name: 'Member Churn Prediction and Retention',
    industry: ['financial-services'],
    category: 'Marketing & Growth',
    description:
      'Predictive model that identifies members showing early signals of attrition, enabling proactive outreach and personalized retention offers.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '3-5 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Financial institutions report 15-20% reduction in churn with proactive AI-driven engagement.',
  },
  {
    id: 'fs-next-best-product',
    name: 'Next-Best-Product Recommendation',
    industry: ['financial-services'],
    category: 'Marketing & Growth',
    description:
      'AI that analyzes member financial behavior and life events to recommend relevant products (savings accounts, auto loans, mortgages) at the right moment.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-6 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Cross-sell conversion improvements of up to 25% reported versus traditional campaign approaches.',
  },
  {
    id: 'fs-bsa-aml-triage',
    name: 'BSA/AML Alert Triage',
    industry: ['financial-services'],
    category: 'Risk & Compliance',
    description:
      'AI that reviews and prioritizes the queue of suspicious activity alerts generated by transaction monitoring systems, reducing false positive workload for compliance staff.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 2, strategicAlignment: null },
    typicalTimeline: '6-10 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Compliance teams report substantial reductions in false-positive alert volume, freeing analyst capacity for genuine risk.',
    regulatoryNote:
      'High regulatory sensitivity. Must document model logic for BSA exam. Human review required for all SAR filings.',
  },
  {
    id: 'fs-staff-knowledge-assistant',
    name: 'Staff Knowledge Assistant',
    industry: ['financial-services'],
    category: 'Employee Productivity',
    description:
      'Internal RAG-based assistant that helps frontline staff (branch, call center) instantly retrieve answers from policy documents, rate sheets, product guides, and compliance FAQs.',
    defaultScores: { businessImpact: 4, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-3 months',
    aiType: 'Generative AI / RAG',
    proofPoints:
      'Contact center agents become effective faster; training ramp reduced significantly.',
  },
  {
    id: 'fs-complaint-analysis',
    name: 'Complaint and Feedback Analysis',
    industry: ['financial-services'],
    category: 'Risk & Compliance',
    description:
      'NLP model that categorizes, routes, and analyzes member complaints and survey feedback to surface systemic issues and compliance risks.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '1-2 months',
    aiType: 'NLP / Text Analytics',
    proofPoints:
      'Organizations surface systemic complaint themes weeks earlier than manual review cycles.',
  },
  {
    id: 'fs-mortgage-prequal',
    name: 'Mortgage Pre-Qualification Assistant',
    industry: ['financial-services'],
    category: 'Customer Service',
    description:
      'Conversational AI that walks prospective members through mortgage pre-qualification, gathering information and setting realistic expectations before engaging a loan officer.',
    defaultScores: { businessImpact: 3, feasibility: 4, risk: 3, strategicAlignment: null },
    typicalTimeline: '3-5 months',
    aiType: 'Conversational AI',
    proofPoints:
      'Loan officers spend more time on qualified, decision-ready applicants.',
    regulatoryNote: 'Must not constitute a credit decision. Disclosures required.',
  },

  // ── Healthcare ──────────────────────────────────────────────────────
  {
    id: 'hc-clinical-documentation',
    name: 'Clinical Documentation Assistant',
    industry: ['healthcare'],
    category: 'Clinical Operations',
    description:
      'AI that listens to (or reads transcripts of) patient-provider interactions and generates structured clinical notes, reducing documentation burden on clinicians.',
    defaultScores: { businessImpact: 5, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Generative AI',
    proofPoints:
      'Clinicians report meaningful reductions in after-hours documentation time and burnout.',
    regulatoryNote:
      'HIPAA compliance required. FDA may classify as a medical device depending on configuration.',
  },
  {
    id: 'hc-prior-auth',
    name: 'Prior Authorization Automation',
    industry: ['healthcare'],
    category: 'Revenue Cycle',
    description:
      'AI agent that reads clinical documentation and payer policies to automate prior authorization submissions, reducing turnaround time and denial rates.',
    defaultScores: { businessImpact: 5, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Agentic AI / Document AI',
    proofPoints:
      'Providers report faster authorization turnaround and reduced administrative cost per request.',
  },
  {
    id: 'hc-no-show-prediction',
    name: 'Patient No-Show Prediction',
    industry: ['healthcare'],
    category: 'Clinical Operations',
    description:
      'Predictive model that identifies patients at high risk of missing appointments, enabling targeted outreach and overbooking strategies.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Health systems recover lost capacity and improve schedule utilization with targeted reminders.',
  },
  {
    id: 'hc-medical-coding',
    name: 'Medical Coding Automation',
    industry: ['healthcare'],
    category: 'Revenue Cycle',
    description:
      'AI-assisted ICD/CPT code assignment from clinical notes, reducing coder workload and improving coding accuracy.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 3, strategicAlignment: null },
    typicalTimeline: '3-6 months',
    aiType: 'Document AI / NLP',
    proofPoints:
      'Coding teams report higher throughput and fewer downstream claim denials.',
  },
  {
    id: 'hc-care-gap',
    name: 'Care Gap Identification',
    industry: ['healthcare'],
    category: 'Clinical Operations',
    description:
      'Predictive analytics that identifies patients overdue for preventive care, screenings, or chronic disease management, enabling proactive outreach.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '3-5 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Proactive outreach improves quality measure performance and value-based care outcomes.',
  },

  // ── Professional Services ───────────────────────────────────────────
  {
    id: 'ps-contract-review',
    name: 'Contract Review and Risk Extraction',
    industry: ['professional-services'],
    category: 'Legal & Compliance',
    description:
      'AI that reads contracts and extracts key terms, flags unusual clauses, compares against standard templates, and produces a risk summary.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Document AI / Generative AI',
    proofPoints:
      'Legal teams review contracts in a fraction of the time with consistent risk flagging.',
  },
  {
    id: 'ps-due-diligence',
    name: 'Research and Due Diligence Acceleration',
    industry: ['professional-services'],
    category: 'Knowledge Work',
    description:
      'AI assistant that synthesizes large volumes of documents, filings, and market data into structured summaries for analysts and consultants.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '2-3 months',
    aiType: 'Generative AI / RAG',
    proofPoints:
      'Analysts compress days of document review into hours of synthesized output.',
  },
  {
    id: 'ps-rfp-response',
    name: 'Proposal and RFP Response Generation',
    industry: ['professional-services'],
    category: 'Sales & Growth',
    description:
      'AI that drafts responses to RFPs and client proposals by drawing on a library of past proposals, service descriptions, and case studies.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '1-2 months',
    aiType: 'Generative AI',
    proofPoints:
      'Teams produce first-draft proposals dramatically faster, freeing experts to refine rather than draft.',
  },
  {
    id: 'ps-meeting-summary',
    name: 'Meeting Summary and Action Item Extraction',
    industry: ['professional-services'],
    category: 'Employee Productivity',
    description:
      'AI that transcribes meetings and generates structured summaries with decisions made, open questions, and action items with owners.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '1 month',
    aiType: 'Generative AI',
    proofPoints:
      'Teams capture decisions and follow-ups consistently without dedicated note-takers.',
  },
  {
    id: 'ps-talent-matching',
    name: 'Talent and Skills Matching',
    industry: ['professional-services'],
    category: 'Operations',
    description:
      'AI that matches client engagement requirements against staff skills profiles to optimize team composition and identify skill gaps.',
    defaultScores: { businessImpact: 3, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Predictive Model / NLP',
    proofPoints:
      'Staffing leads assemble better-fit teams faster and surface capability gaps earlier.',
  },

  // ── Manufacturing and Operations ────────────────────────────────────
  {
    id: 'mfg-predictive-maintenance',
    name: 'Predictive Equipment Maintenance',
    industry: ['manufacturing'],
    category: 'Operations',
    description:
      'ML models trained on sensor data that predict equipment failures before they occur, enabling proactive maintenance and reducing unplanned downtime.',
    defaultScores: { businessImpact: 5, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Predictive Model / IoT AI',
    proofPoints:
      'Manufacturers report significant reductions in unplanned downtime and maintenance cost.',
  },
  {
    id: 'mfg-visual-inspection',
    name: 'Visual Quality Inspection',
    industry: ['manufacturing'],
    category: 'Quality',
    description:
      'Computer vision system that inspects products on the production line for defects at speeds and accuracy levels impossible for human inspectors.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Computer Vision',
    proofPoints:
      'Defect escape rates drop while inspection throughput rises versus manual QA.',
  },
  {
    id: 'mfg-demand-forecasting',
    name: 'Demand Forecasting',
    industry: ['manufacturing', 'retail'],
    category: 'Supply Chain',
    description:
      'ML models that forecast product demand by analyzing historical sales, market signals, seasonality, and external data, improving inventory planning.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '3-6 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Better forecasts reduce both stockouts and excess inventory carrying cost.',
  },
  {
    id: 'mfg-supply-chain-disruption',
    name: 'Supply Chain Disruption Detection',
    industry: ['manufacturing'],
    category: 'Supply Chain',
    description:
      'AI that monitors supplier news, shipping data, and geopolitical signals to flag supply chain risks before they materialize.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-6 months',
    aiType: 'Predictive Model / NLP',
    proofPoints:
      'Procurement teams gain earlier warning of disruptions, enabling proactive mitigation.',
  },
  {
    id: 'mfg-process-optimization',
    name: 'Process Optimization Agent',
    industry: ['manufacturing'],
    category: 'Operations',
    description:
      'AI agent that analyzes production line data and recommends process parameter adjustments to optimize yield, throughput, or energy use.',
    defaultScores: { businessImpact: 4, feasibility: 2, risk: 3, strategicAlignment: null },
    typicalTimeline: '6-12 months',
    aiType: 'Agentic AI',
    proofPoints:
      'Pilot lines report measurable yield and energy efficiency gains from AI-tuned parameters.',
  },

  // ── Retail and Consumer ─────────────────────────────────────────────
  {
    id: 'rt-personalized-recs',
    name: 'Personalized Product Recommendations',
    industry: ['retail'],
    category: 'Marketing & Growth',
    description:
      'AI recommendation engine that surfaces relevant products to customers based on browsing history, purchase patterns, and similar customer profiles.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '3-5 months',
    aiType: 'Recommendation System',
    proofPoints:
      'Retailers report higher average order value and conversion from personalized recommendations.',
  },
  {
    id: 'rt-inventory-optimization',
    name: 'Inventory Optimization',
    industry: ['retail'],
    category: 'Supply Chain',
    description:
      'ML model that optimizes stock levels across locations, reducing both stockouts and overstock, by predicting demand at SKU/location level.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-6 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Improved stock positioning reduces markdowns and lost sales simultaneously.',
  },
  {
    id: 'rt-customer-service-automation',
    name: 'Customer Service Automation',
    industry: ['retail'],
    category: 'Customer Service',
    description:
      'AI that handles tier-1 customer service inquiries (order status, returns, product questions) via chat, reducing contact center volume.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Conversational AI',
    proofPoints:
      'Retailers deflect a large share of tier-1 contacts while maintaining satisfaction.',
  },
  {
    id: 'rt-dynamic-pricing',
    name: 'Dynamic Pricing',
    industry: ['retail'],
    category: 'Marketing & Growth',
    description:
      'AI that adjusts product prices in real time based on demand signals, competitor pricing, inventory levels, and margin targets.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Dynamic pricing lifts margin and sell-through versus static price lists.',
    regulatoryNote: 'Price discrimination risks; legal review recommended.',
  },
  {
    id: 'rt-visual-search',
    name: 'Visual Search',
    industry: ['retail'],
    category: 'Customer Experience',
    description:
      'Computer vision that allows customers to search for products by uploading a photo, improving product discovery.',
    defaultScores: { businessImpact: 3, feasibility: 3, risk: 5, strategicAlignment: null },
    typicalTimeline: '4-6 months',
    aiType: 'Computer Vision',
    proofPoints:
      'Visual search improves discovery and engagement for hard-to-describe products.',
  },

  // ── Cross-Industry / Enterprise-Wide ────────────────────────────────
  {
    id: 'ent-it-helpdesk',
    name: 'Internal IT Helpdesk Assistant',
    industry: ['cross-industry'],
    category: 'Employee Productivity',
    description:
      'AI that handles tier-1 IT support requests (password resets, software access, troubleshooting guides) via chat, deflecting tickets from the IT team.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '1-2 months',
    aiType: 'Generative AI / RAG',
    proofPoints:
      'IT teams deflect a large share of repetitive tickets and improve resolution times.',
  },
  {
    id: 'ent-hr-assistant',
    name: 'HR Policy and Benefits Assistant',
    industry: ['cross-industry'],
    category: 'Employee Productivity',
    description:
      'AI that answers employee questions about HR policies, benefits, PTO, and onboarding, drawing from the employee handbook and HR documentation.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 5, strategicAlignment: null },
    typicalTimeline: '1-2 months',
    aiType: 'Generative AI / RAG',
    proofPoints:
      'HR teams reduce repetitive inquiries and give employees instant self-service answers.',
  },
  {
    id: 'ent-report-generation',
    name: 'Automated Report Generation',
    industry: ['cross-industry'],
    category: 'Operations',
    description:
      'AI that generates routine business reports (weekly ops summaries, performance dashboards, board reports) from structured data sources.',
    defaultScores: { businessImpact: 3, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-3 months',
    aiType: 'Generative AI',
    proofPoints:
      'Teams reclaim hours spent assembling recurring reports each cycle.',
  },
  {
    id: 'ent-contract-intelligence',
    name: 'Procurement and Vendor Contract Intelligence',
    industry: ['cross-industry'],
    category: 'Procurement',
    description:
      'AI that analyzes vendor contracts at scale to identify cost-saving opportunities, expiring terms, and non-standard clauses across the contract portfolio.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 4, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Document AI',
    proofPoints:
      'Procurement teams surface savings opportunities and renewal risks across the contract portfolio.',
  },
  {
    id: 'ent-cyber-threat-detection',
    name: 'Cybersecurity Threat Detection',
    industry: ['cross-industry'],
    category: 'Risk & Compliance',
    description:
      'AI that analyzes network traffic, logs, and user behavior to detect anomalies and potential security threats in real time.',
    defaultScores: { businessImpact: 5, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Predictive Model / Anomaly Detection',
    proofPoints:
      'Security teams detect threats earlier and reduce mean time to respond.',
  },
  {
    id: 'ent-compliance-monitoring',
    name: 'Compliance Monitoring and Reporting',
    industry: ['cross-industry'],
    category: 'Risk & Compliance',
    description:
      'AI that continuously monitors transactions, communications, and processes against regulatory rules, flagging potential violations for human review.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 3, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'NLP / Rule-Augmented AI',
    proofPoints:
      'Continuous monitoring catches compliance issues earlier than periodic manual audits.',
    regulatoryNote:
      'Human review required before any regulatory filing or enforcement action.',
  },
  {
    id: 'ent-productivity-copilot',
    name: 'Employee Productivity Assistant (Copilot-style)',
    industry: ['cross-industry'],
    category: 'Employee Productivity',
    description:
      'Generative AI integrated into productivity tools (email, documents, meetings) to help employees draft, summarize, and research faster.',
    defaultScores: { businessImpact: 3, feasibility: 5, risk: 4, strategicAlignment: null },
    typicalTimeline: '1-3 months',
    aiType: 'Generative AI',
    proofPoints:
      'Employees report time savings on drafting, summarizing, and routine knowledge work.',
  },
  {
    id: 'ent-voc-sentiment',
    name: 'Customer Sentiment and Voice of Customer Analysis',
    industry: ['cross-industry'],
    category: 'Customer Experience',
    description:
      'NLP that analyzes customer interactions across channels (calls, emails, reviews, surveys) to surface themes, sentiment trends, and emerging issues.',
    defaultScores: { businessImpact: 3, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-3 months',
    aiType: 'NLP / Text Analytics',
    proofPoints:
      'Teams identify emerging customer issues and sentiment shifts weeks earlier.',
  },
  {
    id: 'ent-sales-forecasting',
    name: 'Sales Forecasting and Pipeline Intelligence',
    industry: ['cross-industry'],
    category: 'Sales & Growth',
    description:
      'AI that analyzes CRM data to predict deal close probability, forecast revenue, and surface at-risk deals requiring attention.',
    defaultScores: { businessImpact: 4, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'Predictive Model',
    proofPoints:
      'Sales leaders gain more accurate forecasts and earlier visibility into at-risk deals.',
  },
  {
    id: 'ent-ipa',
    name: 'Intelligent Process Automation (IPA)',
    industry: ['cross-industry'],
    category: 'Operations',
    description:
      'Combination of AI and RPA that handles complex document-heavy workflows end to end — receiving input, extracting data, making decisions, and taking action.',
    defaultScores: { businessImpact: 4, feasibility: 3, risk: 4, strategicAlignment: null },
    typicalTimeline: '4-8 months',
    aiType: 'Agentic AI / RPA',
    proofPoints:
      'Organizations automate end-to-end document workflows that previously required manual handoffs.',
  },
  {
    id: 'ent-code-generation',
    name: 'Code Generation and Developer Assistance',
    industry: ['cross-industry'],
    category: 'Employee Productivity',
    description:
      'AI coding assistant that helps developers write, review, and debug code, accelerating software development cycles.',
    defaultScores: { businessImpact: 4, feasibility: 5, risk: 4, strategicAlignment: null },
    typicalTimeline: '1-2 months',
    aiType: 'Generative AI',
    proofPoints:
      'Development teams report faster delivery and reduced time on boilerplate and debugging.',
  },
  {
    id: 'ent-accessibility-language',
    name: 'Accessibility and Language Support',
    industry: ['cross-industry'],
    category: 'Customer Experience',
    description:
      'AI that provides real-time translation, transcription, and accessibility features across customer and employee touchpoints.',
    defaultScores: { businessImpact: 3, feasibility: 4, risk: 5, strategicAlignment: null },
    typicalTimeline: '2-4 months',
    aiType: 'NLP / Generative AI',
    proofPoints:
      'Real-time translation and transcription broaden reach and improve accessibility compliance.',
  },
]

export const USE_CASE_BY_ID: Record<string, UseCase> = USE_CASES.reduce(
  (acc, uc) => {
    acc[uc.id] = uc
    return acc
  },
  {} as Record<string, UseCase>,
)
