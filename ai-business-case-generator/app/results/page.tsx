import { Suspense } from "react";
import ResultsView from "@/components/ResultsView";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "Business case — AI Business Case Generator",
};

export default function ResultsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted">
              Loading…
            </div>
          }
        >
          <ResultsView />
        </Suspense>
      </main>
    </>
  );
}
