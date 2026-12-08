export type Beneficiary = "customers" | "employees" | "both";
export type OrgSize = "<500" | "500-5,000" | "5,000-50,000" | "50,000+";
export type RiskTolerance = "Conservative" | "Moderate" | "Aggressive";
export type AiMaturity =
  | "No AI yet"
  | "Experimenting"
  | "Some production AI"
  | "Scaled AI";
export type PrimaryConstraint =
  | "Budget"
  | "Talent"
  | "Data"
  | "Regulatory"
  | "Executive buy-in";

export interface BusinessCaseInputs {
  // Section 1: The opportunity
  useCaseName: string;
  industry: string; // industry id
  problem: string;
  beneficiary: Beneficiary;
  currentState: string;

  // Section 2: The organization
  orgSize: OrgSize;
  riskTolerance: RiskTolerance;
  aiMaturity: AiMaturity;
  primaryConstraint: PrimaryConstraint;

  // Section 3: The numbers (optional)
  volumePerYear?: string;
  costPerTransaction?: string;
  targetImprovement?: string;
}

export const defaultInputs: BusinessCaseInputs = {
  useCaseName: "",
  industry: "financial-services",
  problem: "",
  beneficiary: "both",
  currentState: "",
  orgSize: "5,000-50,000",
  riskTolerance: "Moderate",
  aiMaturity: "Experimenting",
  primaryConstraint: "Budget",
  volumePerYear: "",
  costPerTransaction: "",
  targetImprovement: "",
};
