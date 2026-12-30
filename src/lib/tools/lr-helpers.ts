/**
 * Pure client-side helpers for the Free Online LR / Bilty PDF Generator.
 * Indian numbering system words, GSTIN & e-Way Bill validators, and GST tax split logic.
 */

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o ? `${TENS[t]} ${ONES[o]}` : TENS[t];
}

function threeDigits(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h && rem) return `${ONES[h]} Hundred ${twoDigits(rem)}`;
  if (h) return `${ONES[h]} Hundred`;
  return twoDigits(rem);
}

/** Indian grouping for any non-negative integer, including 1000+ crore. */
function indianIntegerWords(n: number): string {
  if (n <= 0) return "";
  if (n < 1000) return threeDigits(n);

  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  const parts: string[] = [];
  if (crore) parts.push(`${indianIntegerWords(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return parts.join(" ");
}

/** Converts a rupee amount into Indian numbering system words (Lakhs / Crores). */
export function numberToIndianWords(amount: number): string {
  const rounded = Math.round(Math.max(0, Number.isFinite(amount) ? amount : 0));
  if (rounded === 0) return "Rupees Zero Only";
  return `Rupees ${indianIntegerWords(rounded)} Only`;
}

const VALID_GST_STATE_CODES = new Set([
  "01", "02", "03", "04", "05", "06", "07", "08", "09", "10",
  "11", "12", "13", "14", "15", "16", "17", "18", "19", "20",
  "21", "22", "23", "24", "25", "26", "27", "28", "29", "30",
  "31", "32", "33", "34", "35", "36", "37", "38", "97", "99",
]);

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function isValidGstin(gstin: string): boolean {
  const clean = gstin.trim().toUpperCase();
  if (!clean) return true; // Optional field
  if (!GSTIN_REGEX.test(clean)) return false;
  return VALID_GST_STATE_CODES.has(clean.slice(0, 2));
}

export function extractGstinStateCode(gstin: string): string | null {
  const clean = gstin.trim().toUpperCase();
  if (/^[0-9]{2}/.test(clean)) {
    const code = clean.slice(0, 2);
    return VALID_GST_STATE_CODES.has(code) ? code : null;
  }
  return null;
}

/** Formats an ISO date string (YYYY-MM-DD) into Indian DD-MM-YYYY format for printed LRs. */
export function formatIndianDate(iso: string): string {
  const trimmed = iso.trim();
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return trimmed;
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function isValidEwayBill(ewb: string): boolean {
  const clean = ewb.trim();
  if (!clean) return true; // Optional field
  return /^[0-9]{12}$/.test(clean);
}

/** Increments the trailing numeric portion of an LR number (e.g., LR-2026-0104 -> LR-2026-0105). */
export function incrementLrNumber(lrNo: string): string {
  const trimmed = lrNo.trim();
  const match = trimmed.match(/^(.*?)(\d+)$/);
  if (!match) {
    const base = (trimmed || "LR-2026").replace(/-+$/, "");
    return `${base}-001`;
  }
  const prefix = match[1];
  const digits = match[2];
  const next = (BigInt(digits) + 1n).toString().padStart(digits.length, "0");
  return `${prefix}${next}`;
}

export type LrGstMode = "rcm_5" | "fcm_5" | "fcm_18" | "exempt";

export function getLrGstMeta(params: {
  mode: LrGstMode;
  subtotal: number;
  supplyType: "intra" | "inter";
  gstPayableBy: "Consignor" | "Consignee" | "GTA";
  hideAmounts?: boolean;
}) {
  const subtotal = Math.max(0, params.subtotal);
  if (params.mode === "exempt") {
    return {
      ratePct: 0,
      gstAmount: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      grandTotal: subtotal,
      declaration:
        "Exempt / Unregistered GTA service under HSN/SAC 996511 (Notification No. 12/2017-CT(R) or non-specified recipient).",
    };
  }

  if (params.mode === "rcm_5") {
    const rcmTax = subtotal * 0.05;
    const taxFragment = params.hideAmounts
      ? ""
      : ` (₹${Math.round(rcmTax).toLocaleString("en-IN")})`;
    return {
      ratePct: 5,
      gstAmount: 0, // Not added on LR face under RCM
      rcmIndicativeTax: rcmTax,
      cgst: 0,
      sgst: 0,
      igst: 0,
      grandTotal: subtotal,
      declaration: `GST @ 5%${taxFragment} is payable by ${params.gstPayableBy} (verify recipient GSTIN on invoice) under Reverse Charge Mechanism (RCM) pursuant to Notification No. 13/2017-CT(R). SAC: 996511. No ITC availed by GTA.`,
    };
  }

  const ratePct = params.mode === "fcm_18" ? 18 : 5;
  const gstAmount = (subtotal * ratePct) / 100;
  const cgst = params.supplyType === "intra" ? gstAmount / 2 : 0;
  const sgst = params.supplyType === "intra" ? gstAmount / 2 : 0;
  const igst = params.supplyType === "inter" ? gstAmount : 0;

  return {
    ratePct,
    gstAmount,
    cgst,
    sgst,
    igst,
    grandTotal: subtotal + gstAmount,
    declaration:
      params.mode === "fcm_18"
        ? "Annexure III: I/We have taken registration under the CGST Act, 2017 and have exercised the option to pay tax on GTA services @ 18% under Forward Charge (with ITC) for the relevant financial year (Annexure V filed). SAC: 996511."
        : "Annexure III: I/We have taken registration under the CGST Act, 2017 and have exercised the option to pay tax on GTA services @ 5% under Forward Charge (without ITC) for the relevant financial year (Annexure V filed). SAC: 996511.",
  };
}
