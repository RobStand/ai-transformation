import { getIndustry } from "@/data/industries";
import type { BusinessCaseInputs } from "./types";

export const SYSTEM_PROMPT = `You are a senior AI transformation advisor with experience leading AI programs at large enterprises and regulated industries. You write business cases that speak to executives — focused on business outcomes, financially literate, honest about risk, and free of technology jargon. Your writing is direct, clear, and structured. You do not use consulting filler language. Every claim is grounded in the inputs provided.`;

const SECTION_INSTRUCTIONS = `Produce the business case as a single Markdown document with exactly the following seven sections, each introduced by a level-2 Markdown heading (##) using these exact titles and order:

## Executive Summary
3–4 sentences. Crisp and board-ready. Lead with the business outcome, not the technology.

## Problem Statement
The current state, quantified where possible. What is it costing the organization in time, money, risk, or competitive position? 2–3 paragraphs.

## Proposed Solution
What AI approach addresses this problem. Describe the solution in business terms first, technology second. Include how it integrates with existing workflows. 2–3 paragraphs.

## Expected Benefits
A Markdown table with exactly three columns: "Benefit", "How Measured", "Estimated Impact". Include both quantitative (cost savings, throughput, error reduction) and qualitative (employee experience, customer/member trust) benefits. 5–7 rows.

## Investment & ROI
Estimated cost categories (implementation, integration, change management, ongoing operations), an estimated payback period, and a simple ROI narrative. Be honest about uncertainty — use ranges, not false precision.

## Risk Factors & Mitigations
A Markdown table with exactly four columns: "Risk", "Likelihood", "Impact", "Mitigation". Use High/Med/Low for Likelihood and Impact. 4–6 rows. Include regulatory, operational, and adoption risks.

## Recommended Next Steps
Three to five concrete actions, each with a suggested owner type (e.g. "CTO", "AI Program Lead", "Legal/Compliance") and a rough timeline. Close with a direct call to action for the executive reader.

Formatting rules:
- Use only the seven headings above, each exactly once, in order.
- Render tables as valid GitHub-flavored Markdown tables.
- Do not add a title, preamble, or closing remarks outside the seven sections.
- Where you make an assumption because an input was missing, state it explicitly inline (e.g. "Assumption: ...").`;

function line(label: string, value?: string | null): string {
  const v = (value ?? "").trim();
  return `- ${label}: ${v.length > 0 ? v : "(not provided — make a reasonable assumption and flag it explicitly)"}`;
}

export function buildUserPrompt(inputs: BusinessCaseInputs): string {
  const industry = getIndustry(inputs.industry);
  const industryName = industry?.name ?? inputs.industry;

  const regulatoryNote = industry
    ? `Industry regulatory context: ${industry.regulatoryContext}${
        industry.regulated
          ? " This is a regulated industry — explicitly flag compliance and regulatory risks in the Risk Factors & Mitigations section."
          : ""
      }`
    : "";

  return `Write an executive-ready AI business case for the following initiative.

THE OPPORTUNITY
${line("Use case", inputs.useCaseName)}
${line("Industry", industryName)}
${line("Problem being solved", inputs.problem)}
${line("Primary beneficiaries", inputs.beneficiary)}
${line("Current state (how it's done today, costs/inefficiencies)", inputs.currentState)}

THE ORGANIZATION
${line("Organization size", inputs.orgSize + " employees")}
${line("Risk tolerance", inputs.riskTolerance)}
${line("Existing AI maturity", inputs.aiMaturity)}
${line("Primary constraint", inputs.primaryConstraint)}

THE NUMBERS
${line("People/transactions affected per year", inputs.volumePerYear)}
${line("Current cost or time per transaction", inputs.costPerTransaction)}
${line("Target improvement", inputs.targetImprovement)}

${regulatoryNote}

Tailor the tone and recommendations to the organization's size, risk tolerance, AI maturity, and primary constraint. If the numbers were not provided, make reasonable, clearly-flagged assumptions to estimate ROI rather than omitting it.

${SECTION_INSTRUCTIONS}`;
}
