"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import BusinessCaseDocument from "@/components/BusinessCaseDocument";
import ExportBar from "@/components/ExportBar";
import InputsDrawer from "@/components/InputsDrawer";
import { decodeInputs } from "@/lib/encode";

type Status = "loading" | "streaming" | "done" | "error";

export default function ResultsView() {
  const params = useSearchParams();
  const docRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const inputs = useMemo(() => {
    const data = params.get("data");
    return data ? decodeInputs(data) : null;
  }, [params]);

  const [markdown, setMarkdown] = useState("");
  const [status, setStatus] = useState<Status>(inputs ? "loading" : "error");
  const [error, setError] = useState(
    inputs ? "" : "Missing or invalid inputs. Please start a new business case.",
  );

  useEffect(() => {
    if (!inputs || startedRef.current) return;
    startedRef.current = true;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(inputs),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const detail = await res.json().catch(() => null);
          throw new Error(detail?.error ?? `Request failed (${res.status}).`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";

        setStatus("streaming");
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });

          const errIdx = acc.indexOf("[ERROR]");
          if (errIdx !== -1) {
            setMarkdown(acc.slice(0, errIdx));
            setError(acc.slice(errIdx + 7).trim() || "Generation failed.");
            setStatus("error");
            return;
          }
          setMarkdown(acc);
        }
        setStatus("done");
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setStatus("error");
      }
    })();

    return () => controller.abort();
  }, [inputs]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
            {inputs?.useCaseName || "Business case"}
          </h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted">
            {status === "streaming" && (
              <>
                <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-cobalt" />
                Generating…
              </>
            )}
            {status === "done" && <span>Complete</span>}
            {status === "loading" && <span>Preparing…</span>}
          </div>
        </div>
        <div className="flex items-center gap-3" data-no-print>
          {status === "done" && inputs && (
            <ExportBar
              markdown={markdown}
              getDocNode={() => docRef.current}
              useCaseName={inputs.useCaseName}
            />
          )}
          <Link
            href="/generate"
            className="text-sm text-muted hover:text-foreground transition-colors whitespace-nowrap"
          >
            Start over
          </Link>
        </div>
      </div>

      {inputs && (
        <div className="mb-6">
          <InputsDrawer inputs={inputs} />
        </div>
      )}

      {status === "error" ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-5">
          <p className="text-sm font-medium text-red-800">
            Could not generate the business case
          </p>
          <p className="mt-1 text-sm text-red-700">{error}</p>
          <Link
            href="/generate"
            className="mt-3 inline-block text-sm font-medium text-red-800 underline"
          >
            Try again
          </Link>
        </div>
      ) : (
        <article className="rounded-lg border border-border bg-white p-7 sm:p-10 shadow-sm">
          <BusinessCaseDocument
            ref={docRef}
            markdown={markdown}
            streaming={status === "streaming" || status === "loading"}
          />
        </article>
      )}
    </div>
  );
}
