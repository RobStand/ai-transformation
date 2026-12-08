"use client";

import { renderMarkdown } from "@/lib/markdown";

interface StreamingSectionProps {
  title: string;
  body: string;
  /** Zero-based position of this section in the document. */
  index: number;
  /** True while this is the last section and the stream is still active. */
  streaming?: boolean;
}

/** Renders a single business-case section as it streams in. */
export default function StreamingSection({
  title,
  body,
  index,
  streaming,
}: StreamingSectionProps) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <section className="doc-prose">
      <div className={`doc-eyebrow${index === 0 ? " first" : ""}`}>
        <span className="num">{num}</span>
        <span className="dash">—</span>
        <span className="label">{title}</span>
        {streaming && (
          <span className="pulse-dot ml-1 inline-block h-1.5 w-1.5 rounded-full bg-cobalt align-middle" />
        )}
      </div>
      <div dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
    </section>
  );
}
