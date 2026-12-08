import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

const sections = [
  "Executive Summary",
  "Problem Statement",
  "Proposed Solution",
  "Expected Benefits",
  "Investment & ROI",
  "Risk Factors & Mitigations",
  "Recommended Next Steps",
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-5 pt-20 pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent/70 mb-4">
            AI transformation, made fundable
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-foreground max-w-3xl leading-[1.05]">
            Turn an AI idea into a board-ready business case in five minutes.
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            Most AI initiatives die before they start because the people building
            them can&apos;t speak the language of the people funding them. This tool
            produces a credible, structured business case — problem, solution, ROI,
            risk, and next steps — written for a CFO or board.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/generate"
              className="inline-flex items-center justify-center rounded-md bg-cobalt px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cobalt-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
            >
              Generate a business case
            </Link>
            <span className="text-sm text-muted">
              No account. No data stored.
            </span>
          </div>
        </section>

        <section className="border-t border-border bg-white">
          <div className="mx-auto max-w-5xl px-5 py-14 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground mb-4">
                What you get
              </h2>
              <ul className="space-y-2.5">
                {sections.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-sm">
                    <span className="font-mono text-xs text-muted mt-0.5 w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground mb-4">
                Built for the AI champion
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                A Big 4 firm would charge $30–50K to produce a polished business
                case for an AI initiative. If you&apos;re the internal transformation
                lead who needs budget approved, this gives you a credible first
                draft — quantified benefits, honest risk assessment, and
                industry-specific regulatory context — that you can edit, export to
                PDF, and put in front of leadership.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-5xl px-5 text-xs text-muted">
          Drafts are AI-generated starting points — review figures before sharing.
        </div>
      </footer>
    </>
  );
}
