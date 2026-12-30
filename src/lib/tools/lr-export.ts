/**
 * Lazy-loaded client-side PNG & multi-page A4 PDF exporter for LR / Bilty documents.
 * Dynamically imports html-to-image and jspdf only on click so initial JS bundle stays lean.
 */

function loadImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = reject;
    img.src = dataUrl;
  });
}

export function sanitizeLrFilename(lrNumber: string, fromCity: string, toCity: string): string {
  const cleanLr = (lrNumber || "LR-Bilty").trim().replace(/[^a-zA-Z0-9-_]+/g, "-");
  const cleanRoute = `${fromCity || "Origin"}-to-${toCity || "Dest"}`
    .trim()
    .replace(/[^a-zA-Z0-9-_]+/g, "-");
  return `${cleanLr}_${cleanRoute}`.replace(/-+/g, "-");
}

export async function downloadLrAsPng(element: HTMLElement, filenameBase: string): Promise<void> {
  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }
  const { toPng } = await import("html-to-image");
  const dataUrl = await toPng(element, {
    pixelRatio: 2.5,
    backgroundColor: "#ffffff",
    cacheBust: true,
  });

  const link = document.createElement("a");
  link.download = `${filenameBase}.png`;
  link.href = dataUrl;
  link.click();
}

export async function downloadLrAsPdf(elements: HTMLElement[], filenameBase: string): Promise<void> {
  if (elements.length === 0) return;

  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }

  const [{ toPng }, { jsPDF }] = await Promise.all([
    import("html-to-image"),
    import("jspdf"),
  ]);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const marginMm = 8;
  const maxWidthMm = pageWidthMm - marginMm * 2;
  const maxHeightMm = pageHeightMm - marginMm * 2;

  for (let i = 0; i < elements.length; i += 1) {
    if (i > 0) pdf.addPage("a4", "portrait");

    const dataUrl = await toPng(elements[i], {
      pixelRatio: 2.2,
      backgroundColor: "#ffffff",
      cacheBust: true,
    });

    const { width, height } = await loadImageDimensions(dataUrl);
    const ratio = Math.min(maxWidthMm / width, maxHeightMm / height);
    const renderW = width * ratio;
    const renderH = height * ratio;
    const offsetX = (pageWidthMm - renderW) / 2;

    pdf.addImage(dataUrl, "PNG", offsetX, marginMm, renderW, renderH, undefined, "FAST");
  }

  pdf.save(`${filenameBase}.pdf`);
}
