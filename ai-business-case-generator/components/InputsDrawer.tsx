"use client";

import { useState } from "react";
import { getIndustry } from "@/data/industries";
import type { BusinessCaseInputs } from "@/lib/types";

function Row({ label, value }: { label: string; value?: string }) {
  if (!value || !value.trim()) return null;
  return (
    <div className="py-2 border-b border-border last:border-0">
      <dt className="font-mono text-[11px] uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd className="text-sm text-foreground mt-0.5">{value}</dd>
    </div>
  );
}

export default function InputsDrawer({
  inputs,
}: {
  inputs: BusinessCaseInputs;
}) {
  const [open, setOpen] = useState(false);
  const industryName = getIndustry(inputs.industry)?.name ?? inputs.industry;

  return (
    <div data-no-print className="rounded-lg border border-border bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="text-sm font-medium text-foreground">
          Inputs used for this case
        </span>
        <span className="font-mono text-xs text-muted">
          {open ? "Hide −" : "Show +"}
        </span>
      </button>
      {open && (
        <dl className="px-4 pb-3">
          <Row label="Use case" value={inputs.useCaseName} />
          <Row label="Industry" value={industryName} />
          <Row label="Problem" value={inputs.problem} />
          <Row label="Who benefits" value={inputs.beneficiary} />
          <Row label="Current state" value={inputs.currentState} />
          <Row label="Org size" value={`${inputs.orgSize} employees`} />
          <Row label="Risk tolerance" value={inputs.riskTolerance} />
          <Row label="AI maturity" value={inputs.aiMaturity} />
          <Row label="Primary constraint" value={inputs.primaryConstraint} />
          <Row label="Volume / year" value={inputs.volumePerYear} />
          <Row label="Cost per transaction" value={inputs.costPerTransaction} />
          <Row label="Target improvement" value={inputs.targetImprovement} />
        </dl>
      )}
    </div>
  );
}
