import { getIstDateIso, getIstTimeHm } from "./ist-date";

export type ToolPdfSection = {
  heading: string;
  rows: readonly [string, string][];
};

export type ToolPdfPayload = {
  filename: string;
  title: string;
  subtitle: string;
  badge?: string;
  timezone?: "IST" | "UTC";
  notesHeading?: string;
  footerUrl?: string;
  sections: readonly ToolPdfSection[];
  notes?: readonly string[];
};

/**
 * jsPDF built-in Helvetica uses WinAnsiEncoding and garbles Unicode symbols like ₹, −, →.
 */
export function sanitizePdfText(input: string): string {
  return (input ?? "")
    .replace(/₹\s?/g, "Rs. ")
    .replace(/\u2212/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/\u2014/g, "--")
    .replace(/\u2013/g, "-")
    .replace(/\u2022/g, "*");
}

/**
 * Generates a clean, zero-login client-side A4 PDF summary using lazy-loaded jsPDF.
 */
export async function downloadToolSummaryPdf(payload: ToolPdfPayload): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const tz = payload.timezone ?? "IST";
  const footerBase = payload.footerUrl ?? "zaftys.com/free-tools";
  let y = 14;

  // Header band
  doc.setFillColor(13, 30, 58); // ZAFTYS navy
  doc.rect(0, 0, pageWidth, 30, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(sanitizePdfText(payload.title), contentWidth);
  doc.text(titleLines[0] ?? "", margin, 11.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(203, 213, 225);
  const subLines = doc.splitTextToSize(sanitizePdfText(payload.subtitle), contentWidth);
  doc.text(subLines[0] ?? "", margin, 18);

  if (payload.badge) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(251, 191, 36);
    doc.text(sanitizePdfText(payload.badge), margin, 24.5);
  }

  const stamp =
    tz === "UTC"
      ? `${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`
      : `${getIstDateIso()} ${getIstTimeHm()} IST`;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${stamp}`, pageWidth - margin, 24.5, { align: "right" });

  y = 37;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 274) {
      doc.addPage();
      y = 16;
    }
  };

  for (const section of payload.sections) {
    ensureSpace(16);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(section.heading).toUpperCase(), margin + 2.5, y + 4.8);
    y += 9;

    for (const [label, value] of section.rows) {
      const cleanLabel = sanitizePdfText(label || "-");
      const cleanValue = sanitizePdfText(value || "-");
      const labelLines = doc.splitTextToSize(cleanLabel, contentWidth * 0.38);
      const valLines = doc.splitTextToSize(cleanValue, contentWidth * 0.56);
      const linesCount = Math.max(labelLines.length, valLines.length);
      const rowHeight = Math.max(6.2, linesCount * 4.4 + 2);
      ensureSpace(rowHeight + 1);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);
      doc.text(labelLines, margin + 2, y + 4);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42);
      doc.text(valLines, margin + contentWidth * 0.42, y + 4);

      doc.setDrawColor(226, 232, 240);
      doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);
      y += rowHeight + 0.5;
    }
    y += 4;
  }

  if (payload.notes && payload.notes.length > 0) {
    ensureSpace(18);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(payload.notesHeading ?? "NOTES & REFERENCES"), margin, y + 3);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    for (const note of payload.notes) {
      const lines = doc.splitTextToSize(`* ${sanitizePdfText(note)}`, contentWidth);
      ensureSpace(lines.length * 4 + 2);
      doc.text(lines, margin, y);
      y += lines.length * 4 + 1.5;
    }
  }

  // Stamp footer + page numbers on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated locally via ZAFTYS Free Logistics Tools (${footerBase}) · Indicative operational output.`,
      margin,
      288,
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, 288, { align: "right" });
  }

  const safeName = payload.filename.endsWith(".pdf") ? payload.filename : `${payload.filename}.pdf`;
  doc.save(safeName);
}
