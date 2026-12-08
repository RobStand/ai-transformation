"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { industries } from "@/data/industries";
import { useCaseTemplates } from "@/data/use-case-templates";
import { encodeInputs } from "@/lib/encode";
import {
  type BusinessCaseInputs,
  defaultInputs,
  type RiskTolerance,
} from "@/lib/types";

const RISK_OPTIONS: RiskTolerance[] = [
  "Conservative",
  "Moderate",
  "Aggressive",
];

function Label({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
      {hint && (
        <span className="block font-normal text-xs text-muted mt-0.5">
          {hint}
        </span>
      )}
    </label>
  );
}

const inputClass =
  "w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground placeholder:text-slate-400 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20";

function SectionHeading({
  num,
  title,
  subtitle,
}: {
  num: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-xs text-cobalt border border-border rounded px-1.5 py-0.5">
          {num}
        </span>
        <h2 className="font-display text-base font-semibold uppercase tracking-wide text-accent">
          {title}
        </h2>
      </div>
      <p className="text-sm text-muted mt-1">{subtitle}</p>
    </div>
  );
}

export default function InputForm() {
  const router = useRouter();
  const [inputs, setInputs] = useState<BusinessCaseInputs>(defaultInputs);
  const [templateId, setTemplateId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof BusinessCaseInputs>(
    key: K,
    value: BusinessCaseInputs[K],
  ) => setInputs((prev) => ({ ...prev, [key]: value }));

  const canSubmit = useMemo(
    () => inputs.useCaseName.trim().length > 0 && inputs.problem.trim().length > 0,
    [inputs.useCaseName, inputs.problem],
  );

  const applyTemplate = (id: string) => {
    setTemplateId(id);
    const t = useCaseTemplates.find((x) => x.id === id);
    if (!t) return;
    setInputs((prev) => ({
      ...prev,
      useCaseName: t.name,
      problem: t.problem,
      industry: t.suggestedIndustry ?? prev.industry,
    }));
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitting(true);
    const data = encodeInputs(inputs);
    router.push(`/results?data=${data}`);
  };

  return (
    <div className="space-y-8">
      {/* Template quick-start */}
      <div className="rounded-lg border border-border bg-white p-4">
        <Label hint="Optional — pre-fills the use case and problem. You can edit everything after.">
          Start from a common use case
        </Label>
        <select
          className={inputClass}
          value={templateId}
          onChange={(e) => applyTemplate(e.target.value)}
        >
          <option value="">Start from scratch…</option>
          {useCaseTemplates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Section 1 */}
      <section className="rounded-lg border border-border bg-white p-6">
        <SectionHeading
          num="01"
          title="The opportunity"
          subtitle="What you want to do and why it matters."
        />
        <div className="space-y-5">
          <div>
            <Label>Use case name</Label>
            <input
              className={inputClass}
              placeholder="e.g. Automated loan underwriting assistance"
              value={inputs.useCaseName}
              onChange={(e) => set("useCaseName", e.target.value)}
            />
          </div>
          <div>
            <Label>Industry</Label>
            <select
              className={inputClass}
              value={inputs.industry}
              onChange={(e) => set("industry", e.target.value)}
            >
              {industries.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label hint="2–3 sentences — what is the current pain?">
              Problem being solved
            </Label>
            <textarea
              className={inputClass}
              rows={3}
              placeholder="Describe the problem in plain business terms."
              value={inputs.problem}
              onChange={(e) => set("problem", e.target.value)}
            />
          </div>
          <div>
            <Label>Who benefits</Label>
            <select
              className={inputClass}
              value={inputs.beneficiary}
              onChange={(e) =>
                set(
                  "beneficiary",
                  e.target.value as BusinessCaseInputs["beneficiary"],
                )
              }
            >
              <option value="customers">Customers</option>
              <option value="employees">Employees</option>
              <option value="both">Both</option>
            </select>
          </div>
          <div>
            <Label hint="How is this done today? What are the costs or inefficiencies?">
              Current state
            </Label>
            <textarea
              className={inputClass}
              rows={3}
              placeholder="e.g. Five analysts review applications manually; average turnaround is 4 days."
              value={inputs.currentState}
              onChange={(e) => set("currentState", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="rounded-lg border border-border bg-white p-6">
        <SectionHeading
          num="02"
          title="The organization"
          subtitle="Context that shapes the recommendation."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label>Organization size</Label>
            <select
              className={inputClass}
              value={inputs.orgSize}
              onChange={(e) =>
                set("orgSize", e.target.value as BusinessCaseInputs["orgSize"])
              }
            >
              <option value="<500">Under 500 employees</option>
              <option value="500-5,000">500–5,000</option>
              <option value="5,000-50,000">5,000–50,000</option>
              <option value="50,000+">50,000+</option>
            </select>
          </div>
          <div>
            <Label>Existing AI maturity</Label>
            <select
              className={inputClass}
              value={inputs.aiMaturity}
              onChange={(e) =>
                set(
                  "aiMaturity",
                  e.target.value as BusinessCaseInputs["aiMaturity"],
                )
              }
            >
              <option value="No AI yet">No AI yet</option>
              <option value="Experimenting">Experimenting</option>
              <option value="Some production AI">Some production AI</option>
              <option value="Scaled AI">Scaled AI</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <Label>Risk tolerance</Label>
            <div className="inline-flex rounded-md border border-border overflow-hidden">
              {RISK_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => set("riskTolerance", r)}
                  className={`px-4 py-2 text-sm transition-colors ${
                    inputs.riskTolerance === r
                      ? "bg-cobalt text-white"
                      : "bg-white text-muted hover:bg-slate-50"
                  } ${r !== "Conservative" ? "border-l border-border" : ""}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2">
            <Label>Primary constraint</Label>
            <select
              className={inputClass}
              value={inputs.primaryConstraint}
              onChange={(e) =>
                set(
                  "primaryConstraint",
                  e.target.value as BusinessCaseInputs["primaryConstraint"],
                )
              }
            >
              <option value="Budget">Budget</option>
              <option value="Talent">Talent</option>
              <option value="Data">Data</option>
              <option value="Regulatory">Regulatory</option>
              <option value="Executive buy-in">Executive buy-in</option>
            </select>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="rounded-lg border border-border bg-white p-6">
        <SectionHeading
          num="03"
          title="The numbers"
          subtitle="Optional, but they sharpen the ROI estimate."
        />
        <div className="space-y-5">
          <div>
            <Label>People or transactions affected per year</Label>
            <input
              className={inputClass}
              inputMode="numeric"
              placeholder="e.g. 25000"
              value={inputs.volumePerYear ?? ""}
              onChange={(e) => set("volumePerYear", e.target.value)}
            />
          </div>
          <div>
            <Label>Current cost or time per transaction</Label>
            <input
              className={inputClass}
              placeholder="e.g. $18 and 12 minutes per application"
              value={inputs.costPerTransaction ?? ""}
              onChange={(e) => set("costPerTransaction", e.target.value)}
            />
          </div>
          <div>
            <Label>Target improvement</Label>
            <input
              className={inputClass}
              placeholder="e.g. reduce processing time by 60%"
              value={inputs.targetImprovement ?? ""}
              onChange={(e) => set("targetImprovement", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pb-4">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit || submitting}
          className="inline-flex items-center justify-center rounded-md bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Generating…" : "Generate business case"}
        </button>
        {!canSubmit && (
          <p className="text-xs text-muted">
            A use case name and problem statement are required.
          </p>
        )}
      </div>
    </div>
  );
}
