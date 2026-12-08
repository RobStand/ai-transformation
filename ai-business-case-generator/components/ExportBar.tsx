"use client";

import { useState } from "react";
import { exportToPdf } from "@/lib/pdf-export";

interface ExportBarProps {
  /** Plain-text/markdown version for clipboard. */
  markdown: string;
  /** The DOM node to render into the PDF. */
  getDocNode: () => HTMLElement | null;
  useCaseName: string;
}

function Btn({
  onClick,
  children,
  disabled,
  primary,
}: {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={
        primary
          ? "inline-flex items-center gap-1.5 rounded-md bg-cobalt px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt disabled:cursor-not-allowed disabled:opacity-40"
          : "inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1.5 text-sm text-foreground transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt disabled:cursor-not-allowed disabled:opacity-40"
      }
    >
      {children}
    </button>
  );
}

export default function ExportBar({
  markdown,
  getDocNode,
  useCaseName,
}: ExportBarProps) {
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handlePdf = async () => {
    const node = getDocNode();
    if (!node) return;
    setExporting(true);
    try {
      await exportToPdf(node, { useCaseName });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      data-no-print
      className="flex flex-wrap items-center gap-2"
    >
      <Btn onClick={handleCopy}>{copied ? "Copied ✓" : "Copy"}</Btn>
      <Btn onClick={handlePdf} disabled={exporting} primary>
        {exporting ? "Preparing…" : "Download PDF"}
      </Btn>
      <Btn onClick={() => window.print()}>Print</Btn>
    </div>
  );
}
