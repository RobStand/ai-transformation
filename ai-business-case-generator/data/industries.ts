export interface Industry {
  id: string;
  name: string;
  /** Regulatory / compliance context injected into the prompt. */
  regulatoryContext: string;
  /** Whether this is a heavily regulated industry (drives compliance flagging). */
  regulated: boolean;
}

export const industries: Industry[] = [
  {
    id: "financial-services",
    name: "Financial Services / Banking",
    regulated: true,
    regulatoryContext:
      "Subject to fair lending laws (ECOA, FCRA), BSA/AML requirements, model risk management guidance (SR 11-7), SEC/FINRA oversight where applicable, and increasing regulatory scrutiny of algorithmic decision-making and explainability.",
  },
  {
    id: "credit-unions",
    name: "Credit Unions",
    regulated: true,
    regulatoryContext:
      "Regulated by the NCUA; subject to fair lending, BSA/AML, member privacy (GLBA), and field-of-membership constraints. Member-trust and not-for-profit mission considerations weigh heavily in technology decisions.",
  },
  {
    id: "insurance",
    name: "Insurance",
    regulated: true,
    regulatoryContext:
      "Regulated at the state level (NAIC model laws); subject to rate-filing requirements, unfair discrimination prohibitions, and growing scrutiny of AI use in underwriting and claims under NAIC's AI model bulletin.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    regulated: true,
    regulatoryContext:
      "Subject to HIPAA privacy and security rules, FDA oversight for clinical decision software (SaMD), and emerging requirements around algorithmic transparency and bias in care delivery. Patient safety and PHI protection are paramount.",
  },
  {
    id: "retail",
    name: "Retail",
    regulated: false,
    regulatoryContext:
      "Subject to consumer protection law, PCI-DSS for payment data, and state privacy regulations (CCPA/CPRA). Lower regulatory burden, but brand and customer-trust risk is significant.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    regulated: false,
    regulatoryContext:
      "Subject to OSHA workplace-safety standards and product-liability exposure; sector-specific regulation (e.g. automotive, aerospace) may apply. Operational-technology (OT) security is a key consideration.",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    regulated: false,
    regulatoryContext:
      "Subject to professional-conduct standards, client confidentiality obligations, and data-handling commitments in master service agreements. Reputational risk and quality assurance are central.",
  },
  {
    id: "government",
    name: "Government / Public Sector",
    regulated: true,
    regulatoryContext:
      "Subject to procurement rules, FedRAMP/StateRAMP authorization, records-retention and FOIA obligations, and heightened expectations for algorithmic accountability, transparency, and equity in public-facing decisions.",
  },
  {
    id: "education",
    name: "Education",
    regulated: true,
    regulatoryContext:
      "Subject to FERPA student-privacy protections and, for K-12, COPPA. Accessibility (Section 508 / WCAG) and equity considerations are significant in any student-facing system.",
  },
  {
    id: "energy-utilities",
    name: "Energy & Utilities",
    regulated: true,
    regulatoryContext:
      "Subject to FERC/NERC reliability standards, critical-infrastructure protection (CIP) requirements, and state public-utility-commission oversight. Grid reliability and cyber-physical security are critical.",
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    regulated: false,
    regulatoryContext:
      "Subject to DOT/FMCSA transportation rules, customs and trade-compliance requirements, and contractual SLAs. Safety, on-time performance, and resilience to disruption are core concerns.",
  },
  {
    id: "technology",
    name: "Technology",
    regulated: false,
    regulatoryContext:
      "Subject to data-protection regimes (GDPR/CCPA), SOC 2 / ISO 27001 expectations from customers, and emerging AI-governance frameworks (EU AI Act). Speed-to-market is balanced against security and trust commitments.",
  },
];

export function getIndustry(id: string): Industry | undefined {
  return industries.find((i) => i.id === id);
}
