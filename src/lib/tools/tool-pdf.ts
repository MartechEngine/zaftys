import { getIstDateIso } from "./ist-date";

export type ToolPdfSection = {
  heading: string;
  rows: readonly [string, string][];
};

export type ToolPdfPayload = {
  filename: string;
  title: string;
  subtitle: string;
  badge?: string;
  sections: readonly ToolPdfSection[];
  notes?: readonly string[];
};

/**
 * Generates a clean, zero-login client-side A4 PDF summary using lazy-loaded jsPDF.
 */
export async function downloadToolSummaryPdf(payload: ToolPdfPayload): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  // Header band
  doc.setFillColor(13, 30, 58); // ZAFTYS navy
  doc.rect(0, 0, pageWidth, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(payload.title, margin, 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text(payload.subtitle, margin, 18.5);

  if (payload.badge) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(251, 191, 36);
    doc.text(payload.badge, margin, 24);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${getIstDateIso()} (IST)`, pageWidth - margin, 24, { align: "right" });

  y = 36;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 276) {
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
    doc.text(section.heading.toUpperCase(), margin + 2.5, y + 4.8);
    y += 9;

    for (const [label, value] of section.rows) {
      const valLines = doc.splitTextToSize(value || "—", contentWidth * 0.56);
      const rowHeight = Math.max(6.2, valLines.length * 4.4 + 2);
      ensureSpace(rowHeight + 1);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(label, margin + 2, y + 4);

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
    doc.text("NOTES & STATUTORY REFERENCES", margin, y + 3);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    for (const note of payload.notes) {
      const lines = doc.splitTextToSize(`• ${note}`, contentWidth);
      ensureSpace(lines.length * 4 + 2);
      doc.text(lines, margin, y);
      y += lines.length * 4 + 1.5;
    }
  }

  // Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    "Generated locally via ZAFTYS Free Logistics Tools (zaftys.com/free-tools) · Indicative operational output.",
    margin,
    288,
  );

  const safeName = payload.filename.endsWith(".pdf") ? payload.filename : `${payload.filename}.pdf`;
  doc.save(safeName);
}
