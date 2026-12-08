"use client";

import { forwardRef } from "react";
import { splitSections } from "@/lib/markdown";
import StreamingSection from "./StreamingSection";

interface BusinessCaseDocumentProps {
  markdown: string;
  /** True while the response is still streaming. */
  streaming: boolean;
}

/**
 * The full assembled business-case document. Splits the streaming markdown
 * into sections and renders each progressively. Forwards a ref to the content
 * node so the PDF exporter can capture it.
 */
const BusinessCaseDocument = forwardRef<
  HTMLDivElement,
  BusinessCaseDocumentProps
>(function BusinessCaseDocument({ markdown, streaming }, ref) {
  const sections = splitSections(markdown);

  return (
    <div ref={ref}>
      {sections.length === 0 && streaming && (
        <p className="text-sm text-muted">Drafting your business case…</p>
      )}
      <div className="space-y-2">
        {sections.map((section, idx) => (
          <StreamingSection
            key={section.title + idx}
            title={section.title}
            body={section.body}
            index={idx}
            streaming={streaming && idx === sections.length - 1}
          />
        ))}
      </div>
    </div>
  );
});

export default BusinessCaseDocument;
