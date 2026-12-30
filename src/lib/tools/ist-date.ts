/**
 * Deterministic IST (Asia/Kolkata, UTC+05:30) date/time helpers for client-side tools.
 * Avoids UTC off-by-one bugs between 00:00-05:30 IST and non-IST browser timezones.
 */

const IST_TIMEZONE = "Asia/Kolkata";

export function getIstDateIso(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value ?? "2026";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${y}-${m}-${d}`;
}

export function getIstTimeHm(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: IST_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
  const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
  return `${hh === "24" ? "00" : hh}:${mm}`;
}

export function isValidCalendarDateIso(dateIso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return false;
  const [y, m, d] = dateIso.split("-").map(Number);
  if (y < 1970 || y > 2100) return false;
  const check = new Date(Date.UTC(y, m - 1, d));
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  );
}

export function parseIstDateTime(dateIso: string, timeHm = "00:00"): Date {
  const safeDate = isValidCalendarDateIso(dateIso) ? dateIso : getIstDateIso();
  const safeTime = /^\d{2}:\d{2}$/.test(timeHm) ? timeHm : "00:00";
  const parsed = new Date(`${safeDate}T${safeTime}:00+05:30`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function formatIstDateTime(date: Date): string {
  const d = date.toLocaleDateString("en-IN", {
    timeZone: IST_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const t = date
    .toLocaleTimeString("en-IN", {
      timeZone: IST_TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .toUpperCase();
  return `${d}, ${t} IST`;
}
