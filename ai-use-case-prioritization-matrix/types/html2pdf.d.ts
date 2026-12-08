declare module 'html2pdf.js' {
  interface Html2PdfWorker {
    set(opt: unknown): Html2PdfWorker
    from(element: HTMLElement | string): Html2PdfWorker
    save(): Promise<void>
    toPdf(): Html2PdfWorker
    output(type?: string, options?: unknown): Promise<unknown>
  }
  function html2pdf(): Html2PdfWorker
  export default html2pdf
}
