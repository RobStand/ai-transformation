'use client'

/**
 * PDF export via html2pdf.js (dynamically imported so it never runs on the
 * server). Pass the DOM node to render.
 */
export async function exportElementToPdf(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  // html2pdf.js references `window`/`self`; only import in the browser.
  const html2pdf = (await import('html2pdf.js')).default
  const opt = {
    margin: [12, 12, 16, 12] as [number, number, number, number],
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  }
  await html2pdf().set(opt).from(element).save()
}
