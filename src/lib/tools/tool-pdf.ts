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
  currencyNote?: boolean;
  sections: readonly ToolPdfSection[];
  notes?: readonly string[];
};

export function sanitizePdfFilename(raw: string, fallback = "zaftys-summary"): string {
  return (
    (raw || fallback)
      .replace(/\.pdf$/i, "")
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") || fallback
  );
}

/**
 * Formats signed currency cleanly as `-$50.00` or `-₹1,111` (never `$-50` or `₹-1,111`).
 */
export function formatSignedCurrency(
  amount: number,
  symbol: string,
  options?: { decimals?: number; showPlus?: boolean; locale?: string },
): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const decimals = options?.decimals ?? 2;
  const locale = options?.locale ?? (symbol.trim() === "₹" ? "en-IN" : "en-US");
  const sign = safe < -1e-9 ? "-" : options?.showPlus && safe > 1e-9 ? "+" : "";
  const abs = Math.abs(safe);
  const formatted = abs.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}${symbol}${formatted}`;
}

/**
 * Returns true if any character in `input` would be stripped by `sanitizePdfText`
 * (non-Latin scripts or extended Latin outside WinAnsi/Latin-1).
 */
export function hasUnsupportedPdfChars(input: string): boolean {
  if (!input) return false;
  const normalized = input
    .replace(/₹\/([A-Za-z]+)/g, "Rs./$1")
    .replace(/₹\s?/g, "Rs. ")
    .replace(/€\/([A-Za-z]+)/g, "EUR/$1")
    .replace(/€\s?/g, "EUR ")
    .replace(/[\u202F\u00A0]/g, " ")
    .replace(/[\u0394\u2212\u2192\u2194\u2248\u2014\u2013\u2022\u2265\u2264\u2018\u2019\u201C\u201D]/g, "");
  return /[^\r\n\x20-\x7E\xA0-\xFF]/.test(normalized);
}

/**
 * jsPDF built-in Helvetica uses WinAnsiEncoding and garbles Unicode symbols like ₹, €, −, →, Δ, \u202F.
 * Sanitizes common operational symbols, preserves line breaks (`\n`), and strips unsupported
 * non-Latin codepoints so jsPDF never falls back to broken UTF-16BE mojibake or `¬` for Euro.
 */
export function sanitizePdfText(input: string): string {
  return (input ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/₹\/([A-Za-z]+)/g, "Rs./$1")
    .replace(/₹\s?/g, "Rs. ")
    .replace(/€\/([A-Za-z]+)/g, "EUR/$1")
    .replace(/€\s?/g, "EUR ")
    .replace(/[\u202F\u00A0]/g, " ")
    .replace(/\u0394/g, "Delta ")
    .replace(/\u2212/g, "-")
    .replace(/\u2194/g, "<->")
    .replace(/\u2192/g, "->")
    .replace(/\u2248/g, "~")
    .replace(/\u2014/g, "--")
    .replace(/\u2013/g, "-")
    .replace(/\u2022/g, "*")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    // Keep newlines, printable ASCII, and WinAnsi Latin-1 supplement (U+00A0-U+00FF)
    .replace(/[^\n\x20-\x7E\xA0-\xFF]/g, "");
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

  // Header band (dynamic height for wrapped title/subtitle, zero badge/timestamp collision)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  const titleLines = doc.splitTextToSize(sanitizePdfText(payload.title), contentWidth).slice(0, 2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  const subLines = doc.splitTextToSize(sanitizePdfText(payload.subtitle), contentWidth).slice(0, 2);

  const headerHeight = 16 + titleLines.length * 5.2 + subLines.length * 4.2;
  doc.setFillColor(13, 30, 58); // ZAFTYS navy
  doc.rect(0, 0, pageWidth, headerHeight, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(titleLines, margin, 10.5);

  const subY = 10.5 + titleLines.length * 5.2;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  doc.setTextColor(203, 213, 225);
  doc.text(subLines, margin, subY);

  const metaY = headerHeight - 3.5;
  if (payload.badge) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(251, 191, 36);
    const badgeLines = doc.splitTextToSize(sanitizePdfText(payload.badge), contentWidth - 54);
    doc.text(badgeLines[0] ?? "", margin, metaY);
  }

  const stamp =
    tz === "UTC"
      ? `${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`
      : `${getIstDateIso()} ${getIstTimeHm()} IST`;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${stamp}`, pageWidth - margin, metaY, { align: "right" });

  y = headerHeight + 7;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 274) {
      doc.addPage();
      y = 16;
    }
  };

  for (const section of payload.sections) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    const headingLines = doc.splitTextToSize(
      sanitizePdfText(section.heading).toUpperCase(),
      contentWidth - 5,
    );
    const headingH = Math.max(7, headingLines.length * 4.4 + 2.6);
    ensureSpace(headingH + 10);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, headingH, "F");
    doc.setTextColor(15, 23, 42);
    doc.text(headingLines, margin + 2.5, y + 4.8);
    y += headingH + 2;

    for (const [label, value] of section.rows) {
      const cleanLabel = sanitizePdfText(label || "-");
      const cleanValue = sanitizePdfText(value || "-");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      const labelLines = doc.splitTextToSize(cleanLabel, contentWidth * 0.38);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      const valLines = doc.splitTextToSize(cleanValue, contentWidth * 0.56);
      const linesCount = Math.max(labelLines.length, valLines.length);
      const rowHeight = Math.max(6.2, linesCount * 4.4 + 2);
      ensureSpace(rowHeight + 1);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);
      doc.text(labelLines, margin + 2, y + 4);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(15, 23, 42);
      doc.text(valLines, margin + contentWidth * 0.42, y + 4);

      doc.setDrawColor(226, 232, 240);
      doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);
      y += rowHeight + 0.5;
    }
    y += 4;
  }

  const allNotes = [
    ...(payload.notes ?? []),
    ...(payload.currencyNote
      ? ["Currency display symbol only (no live FX rate conversion applied)."]
      : []),
  ];

  if (allNotes.length > 0) {
    ensureSpace(18);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(payload.notesHeading ?? "NOTES & REFERENCES"), margin, y + 3);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    for (const note of allNotes) {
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

  const baseFile = sanitizePdfFilename(payload.filename || "zaftys-summary.pdf", "zaftys-summary");
  doc.save(`${baseFile}.pdf`);
}
