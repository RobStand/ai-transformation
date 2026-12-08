import Link from "next/link";
import InputForm from "@/components/InputForm";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "New business case — AI Business Case Generator",
};

export default function GeneratePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-5 py-10">
          <div className="mb-8">
            <Link
              href="/"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              ← Back
            </Link>
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
              Build your business case
            </h1>
            <p className="mt-2 text-sm text-muted">
              Fill in what you know. Anything you leave blank, the advisor will
              estimate and flag. Only the use case name and problem are required.
            </p>
          </div>
          <InputForm />
        </div>
      </main>
    </>
  );
}
