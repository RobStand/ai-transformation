/**
 * Client-side PDF export using html2pdf.js. Renders a clean, document-style
 * PDF from a DOM node — header with use case + date, page numbers, no colored
 * backgrounds.
 */

export interface PdfOptions {
  useCaseName: string;
}

interface PdfDoc {
  internal: {
    getNumberOfPages: () => number;
    pageSize: { getWidth: () => number; getHeight: () => number };
  };
  setPage: (n: number) => void;
  setFontSize: (n: number) => void;
  setTextColor: (n: number) => void;
  text: (text: string, x: number, y: number, opts?: { align?: string }) => void;
}

/**
 * The html2pdf worker is a fluent, promise-like object at runtime. The bundled
 * types model it imperfectly, so we describe the chain we actually use.
 */
interface FluentWorker {
  set(opts: Record<string, unknown>): FluentWorker;
  from(el: HTMLElement): FluentWorker;
  toPdf(): FluentWorker;
  get(key: string): FluentWorker;
  then(cb: (pdf: PdfDoc) => void): FluentWorker;
  save(): Promise<void>;
}

export async function exportToPdf(
  source: HTMLElement,
  { useCaseName }: PdfOptions,
): Promise<void> {
  // html2pdf references `window`; import only in the browser.
  const html2pdf = (await import("html2pdf.js")).default;

  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Build a print-optimized clone so on-screen styling doesn't leak in.
  const wrapper = document.createElement("div");
  wrapper.style.fontFamily =
    "var(--font-geist-sans), Arial, Helvetica, sans-serif";
  wrapper.style.color = "#111827";

  const header = document.createElement("div");
  header.style.borderBottom = "1.5px solid #15314b";
  header.style.paddingBottom = "10px";
  header.style.marginBottom = "18px";
  header.innerHTML = `
    <div style="font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:#64748b;">AI Business Case</div>
    <div style="font-size:17px;font-weight:700;color:#15314b;margin-top:3px;">${escapeHtml(
      useCaseName || "Business Case",
    )}</div>
    <div style="font-size:10px;color:#64748b;margin-top:3px;">Generated ${date}</div>
  `;
  wrapper.appendChild(header);

  const content = source.cloneNode(true) as HTMLElement;
  content
    .querySelectorAll<HTMLElement>("[data-no-print]")
    .forEach((el) => el.remove());
  wrapper.appendChild(content);

  const filename =
    (useCaseName || "business-case")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") + "-business-case.pdf";

  const opts: Record<string, unknown> = {
    margin: [15, 14, 16, 14],
    filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["css", "legacy"] },
  };

  const worker = html2pdf() as unknown as FluentWorker;

  await worker
    .set(opts)
    .from(wrapper)
    .toPdf()
    .get("pdf")
    .then((pdf) => {
      const total = pdf.internal.getNumberOfPages();
      for (let p = 1; p <= total; p++) {
        pdf.setPage(p);
        const w = pdf.internal.pageSize.getWidth();
        const h = pdf.internal.pageSize.getHeight();
        pdf.setFontSize(8);
        pdf.setTextColor(120);
        pdf.text(`Page ${p} of ${total}`, w / 2, h - 7, { align: "center" });
      }
    })
    .save();
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
