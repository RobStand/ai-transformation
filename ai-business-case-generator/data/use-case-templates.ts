export interface UseCaseTemplate {
  id: string;
  name: string;
  /** Suggested industry id (optional pre-selection). */
  suggestedIndustry?: string;
  /** Pre-filled problem statement the user can edit. */
  problem: string;
}

export const useCaseTemplates: UseCaseTemplate[] = [
  {
    id: "doc-processing",
    name: "Intelligent document processing",
    problem:
      "Staff manually key data from invoices, forms, and contracts into core systems. The work is slow, error-prone, and scales linearly with volume, creating backlogs and rework.",
  },
  {
    id: "customer-service",
    name: "Customer service automation",
    problem:
      "Contact-center agents spend most of their time answering repetitive questions. Wait times are long, handle times are high, and customer satisfaction suffers during peak periods.",
  },
  {
    id: "fraud-detection",
    name: "Fraud detection",
    suggestedIndustry: "financial-services",
    problem:
      "Existing rules-based fraud controls generate high false-positive rates and miss novel fraud patterns, driving customer friction and avoidable losses.",
  },
  {
    id: "predictive-maintenance",
    name: "Predictive maintenance",
    suggestedIndustry: "manufacturing",
    problem:
      "Equipment fails unexpectedly, causing unplanned downtime and emergency repairs. Maintenance is currently calendar-based rather than condition-based, wasting labor and parts.",
  },
  {
    id: "demand-forecasting",
    name: "Demand forecasting",
    suggestedIndustry: "retail",
    problem:
      "Forecasts rely on spreadsheets and intuition, leading to stockouts on popular items and overstock on others, tying up working capital and hurting service levels.",
  },
  {
    id: "onboarding-assistant",
    name: "Employee onboarding assistant",
    problem:
      "New hires wait on HR and IT for answers to routine questions, and managers spend significant time on repetitive onboarding tasks, slowing time-to-productivity.",
  },
  {
    id: "compliance-monitoring",
    name: "Compliance monitoring",
    suggestedIndustry: "financial-services",
    problem:
      "Compliance teams sample transactions and communications manually, leaving most activity unreviewed and surfacing issues only after they have escalated.",
  },
  {
    id: "credit-risk",
    name: "Credit risk modeling",
    suggestedIndustry: "financial-services",
    problem:
      "Underwriting decisions rely on legacy scorecards that are slow to update and poorly capture thin-file or non-traditional applicants, limiting growth and accuracy.",
  },
  {
    id: "claims-processing",
    name: "Claims processing automation",
    suggestedIndustry: "insurance",
    problem:
      "Claims are triaged and adjudicated manually, creating long cycle times, inconsistent decisions, and high administrative cost per claim.",
  },
  {
    id: "clinical-documentation",
    name: "Clinical documentation assistant",
    suggestedIndustry: "healthcare",
    problem:
      "Clinicians spend hours each day on documentation, contributing to burnout and reducing time spent on direct patient care.",
  },
  {
    id: "contract-review",
    name: "Contract review & analysis",
    suggestedIndustry: "professional-services",
    problem:
      "Reviewing contracts for key terms and risks is time-consuming and inconsistent across reviewers, creating bottlenecks and exposure to missed obligations.",
  },
  {
    id: "knowledge-search",
    name: "Enterprise knowledge search",
    problem:
      "Employees cannot quickly find accurate answers across scattered documents, wikis, and systems, leading to duplicated work and inconsistent decisions.",
  },
  {
    id: "supply-chain-optimization",
    name: "Supply chain optimization",
    suggestedIndustry: "logistics",
    problem:
      "Routing, inventory, and supplier decisions are made in silos, resulting in excess cost, missed delivery windows, and poor resilience to disruption.",
  },
  {
    id: "quality-inspection",
    name: "Automated quality inspection",
    suggestedIndustry: "manufacturing",
    problem:
      "Manual visual inspection is inconsistent and cannot keep pace with line speed, allowing defects to reach customers and driving warranty cost.",
  },
  {
    id: "marketing-personalization",
    name: "Marketing personalization",
    suggestedIndustry: "retail",
    problem:
      "Campaigns are broadly targeted, producing low conversion and high spend. The organization lacks the ability to tailor offers to individual customers at scale.",
  },
  {
    id: "churn-prediction",
    name: "Customer churn prediction",
    problem:
      "At-risk customers are identified only after they leave. Retention efforts are reactive and untargeted, eroding recurring revenue.",
  },
  {
    id: "it-helpdesk",
    name: "IT helpdesk automation",
    problem:
      "The IT service desk is overwhelmed by password resets, access requests, and how-to questions, delaying resolution of higher-priority incidents.",
  },
  {
    id: "loan-underwriting",
    name: "Automated loan underwriting assistance",
    suggestedIndustry: "credit-unions",
    problem:
      "Loan applications are reviewed manually, creating inconsistent turnaround times and limiting capacity to grow lending without adding headcount.",
  },
  {
    id: "energy-load-forecasting",
    name: "Energy load forecasting",
    suggestedIndustry: "energy-utilities",
    problem:
      "Load forecasts are coarse and slow to adapt, complicating capacity planning and increasing reliance on expensive peak generation.",
  },
  {
    id: "student-support",
    name: "Student support assistant",
    suggestedIndustry: "education",
    problem:
      "Students struggle to get timely answers about enrollment, financial aid, and coursework, increasing advisor workload and contributing to attrition.",
  },
];

export function getTemplate(id: string): UseCaseTemplate | undefined {
  return useCaseTemplates.find((t) => t.id === id);
}
