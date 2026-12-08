import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-border bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent-fg bg-accent rounded px-1.5 py-1 leading-none">
            AI
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-accent">
            business-case<span className="text-cobalt">/</span>generator
          </span>
        </Link>
        <Link
          href="/generate"
          className="text-sm text-muted hover:text-cobalt transition-colors"
        >
          New case →
        </Link>
      </div>
    </header>
  );
}
