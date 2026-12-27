/** Blog exhibits for Basics and Deep-researched templates. */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { BlogExhibit } from "@/lib/blog-data";
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import { splitMarkdownLinks } from "@/lib/markdown-links";
import { cn } from "@/lib/utils";

function InlineRichText({ text }: { text: string }) {
  return (
    <>
      {splitMarkdownLinks(text).map((part, idx) => {
        if (part.kind === "link" && part.href) {
          const isInternal = part.href.startsWith("/");
          return isInternal ? (
            <Link key={`${idx}-${part.href}`} to={part.href} className="font-semibold text-primary underline underline-offset-2 hover:text-accent">
              {part.value}
            </Link>
          ) : (
            <a key={`${idx}-${part.href}`} href={part.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2 hover:text-accent">
              {part.value}
            </a>
          );
        }
        return <span key={idx}>{part.value}</span>;
      })}
    </>
  );
}

const DeepExhibitContext = createContext(false);

export function DeepResearchExhibitProvider({ children }: { children: ReactNode }) {
  return <DeepExhibitContext.Provider value={true}>{children}</DeepExhibitContext.Provider>;
}

function exhibitGridClass(count: number): string {
  if (count <= 1) return "grid gap-3";
  if (count === 2) return "grid gap-3 md:grid-cols-2";
  if (count === 3) return "grid gap-3 md:grid-cols-3";
  if (count === 4) return "grid gap-3 sm:grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "grid gap-3 sm:grid-cols-2 lg:grid-cols-5";
  return "grid gap-3 sm:grid-cols-2 lg:grid-cols-3";
}

function FigureChrome({
  caption,
  source,
  children,
}: {
  caption?: string;
  source?: string;
  children: ReactNode;
}) {
  const deep = useContext(DeepExhibitContext);
  return (
    <figure
      className={cn(
        "my-8 min-w-0 max-w-full rounded-xl border p-4 md:p-6",
        deep ? "deep-figure border-navy/15" : "border-border bg-[#F8FAFC]",
      )}
    >
      {caption ? (
        <figcaption
          className={cn(
            "font-heading text-sm font-bold normal-case tracking-normal",
            deep ? "deep-figure-caption" : "mb-4 text-navy",
          )}
        >
          {caption}
        </figcaption>
      ) : null}
      {children}
      {source ? (
        <p className="mt-4 text-xs leading-relaxed text-navy/70">
          <InlineRichText text={source} />
        </p>
      ) : null}
    </figure>
  );
}

function Donut({ slices, caption }: { slices: readonly { label: string; value: number; color?: string }[]; caption: string }) {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0) || 1;
  const cx = 140;
  const radius = 96;
  const stroke = 42;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const palette = [zaftysViz.navy, zaftysViz.primary, zaftysViz.primaryBright, zaftysViz.teal, zaftysViz.warm];
  const lead = [...slices].sort((a, b) => b.value - a.value)[0];
  const tiedLead = Boolean(lead && slices.filter((slice) => slice.value === lead.value).length > 1);

  return (
    <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-12">
      <svg viewBox="0 0 280 280" className="h-auto w-full max-w-[17.5rem] shrink-0 sm:max-w-[20rem] md:h-80 md:w-80 md:max-w-none lg:h-96 lg:w-96" role="img" aria-label={caption}>
        <circle cx={cx} cy={cx} r={radius} fill="none" stroke="#E8EEF7" strokeWidth={stroke} />
        <g transform={`rotate(-90 ${cx} ${cx})`}>
          {slices.map((slice, index) => {
            const length = (slice.value / total) * circumference;
            const node = (
              <circle
                key={slice.label}
                cx={cx}
                cy={cx}
                r={radius}
                fill="none"
                stroke={slice.color ?? palette[index % palette.length]}
                strokeWidth={stroke}
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-offset}
              />
            );
            offset += length;
            return node;
          })}
        </g>
        <circle cx={cx} cy={cx} r={radius - stroke / 2 - 8} fill="white" />
        {!tiedLead && lead ? (
          <>
            <text
              x={cx}
              y={cx - 8}
              textAnchor="middle"
              fill={zaftysViz.navy}
              fontSize="42"
              fontWeight="700"
              fontFamily="inherit"
            >
              {lead.value}%
            </text>
            <text
              x={cx}
              y={cx + 22}
              textAnchor="middle"
              fill={zaftysViz.primary}
              fontSize="13"
              fontWeight="600"
              fontFamily="inherit"
            >
              {lead.label.length > 22 ? `${lead.label.slice(0, 20)}...` : lead.label}
            </text>
          </>
        ) : null}
      </svg>
      <ul className="w-full max-w-md space-y-3 text-base">
        {slices.map((slice, index) => (
          <li key={slice.label} className="flex items-start gap-3 text-navy/90">
            <span
              className="mt-1.5 h-4 w-4 shrink-0 rounded-sm"
              style={{ background: slice.color ?? palette[index % palette.length] }}
            />
            <span>
              <span className="font-semibold text-navy">{slice.label}</span>
              <span className="text-navy/70"> · {slice.value}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const scorecardGroups: Record<string, { label: string; weight: string; color: string }> = {
  Tracking: { label: "Tracking", weight: "25%", color: zaftysViz.navy },
  Yard: { label: "In-plant yard", weight: "25%", color: zaftysViz.primary },
  Sourcing: { label: "Fleet sourcing", weight: "20%", color: zaftysViz.primaryBright },
  Finance: { label: "Finance and ERP", weight: "20%", color: zaftysViz.teal },
  Vendor: { label: "Vendor capability", weight: "10%", color: zaftysViz.warm },
  Gate: { label: "Gate and masters", weight: "25%", color: zaftysViz.navy },
  Weighbridge: { label: "Weighbridge", weight: "25%", color: zaftysViz.primary },
  Bay: { label: "Bay distribution", weight: "25%", color: zaftysViz.primaryBright },
  Docs: { label: "Documents", weight: "15%", color: zaftysViz.teal },
  Governance: { label: "Transporter governance", weight: "10%", color: zaftysViz.warm },
  Contract: { label: "Contract sourcing", weight: "25%", color: zaftysViz.navy },
  Spot: { label: "Spot sourcing", weight: "25%", color: zaftysViz.primary },
  Visibility: { label: "Transit visibility", weight: "20%", color: zaftysViz.primaryBright },
  Backhaul: { label: "Backhaul", weight: "20%", color: zaftysViz.teal },
  Settlement: { label: "Settlement", weight: "10%", color: zaftysViz.warm },
  Slots: { label: "Yard and loading bays", weight: "20%", color: zaftysViz.primaryBright },
  Documentation: { label: "Documents and e-POD", weight: "20%", color: zaftysViz.teal },
  Analytics: { label: "Vendor analytics", weight: "10%", color: zaftysViz.warm },
  EPOD: { label: "Digital ePOD", weight: "25%", color: zaftysViz.navy },
  Eway: { label: "e-Way Bill compliance", weight: "25%", color: zaftysViz.primary },
  Invoice: { label: "Invoice audit", weight: "20%", color: zaftysViz.primaryBright },
  Detention: { label: "Detention control", weight: "20%", color: zaftysViz.teal },
  ERP: { label: "ERP and reporting", weight: "10%", color: zaftysViz.warm },
  Chassis: { label: "Chassis and payload", weight: "25%", color: zaftysViz.navy },
  Digital: { label: "Digital stack", weight: "25%", color: zaftysViz.primary },
  FleetBackhaul: { label: "Fleet and backhaul", weight: "20%", color: zaftysViz.primaryBright },
  YardPort: { label: "Yard and port gate", weight: "20%", color: zaftysViz.teal },
  FinanceSettle: { label: "Settlement and ERP", weight: "10%", color: zaftysViz.warm },
  "Lane strategy": { label: "Lane strategy", weight: "25%", color: zaftysViz.navy },
  "Commercial control": { label: "Commercial control", weight: "25%", color: zaftysViz.primary },
  "Carrier & cargo": { label: "Carrier & cargo", weight: "25%", color: zaftysViz.teal },
  "Digital & KPI": { label: "Digital & KPI", weight: "25%", color: zaftysViz.warm },
};

function ScorePips({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  label?: string;
}) {
  return (
    <div className="flex shrink-0 gap-1" role="radiogroup" aria-label={label ?? "Score 1 to 5"}>
      {[1, 2, 3, 4, 5].map((n) => {
        const selected = value === n;
        return (
          <button
            key={n}
            type="button"
            aria-checked={selected}
            role="radio"
            onClick={() => onChange(value === n ? 0 : n)}
            className={`flex h-8 w-8 items-center justify-center rounded-md border text-[11px] font-semibold transition-colors ${
              selected
                ? "border-navy bg-navy text-white"
                : "border-navy/25 bg-white text-navy/55 hover:border-navy/45 hover:text-navy"
            }`}
          >
            {n}
          </button>
        );
      })}
    </div>
  );
}

function ScorecardTable({
  rows,
}: {
  rows: readonly (readonly string[])[];
}) {
  const [scores, setScores] = useState<Record<string, number>>({});
  const groups: { key: string; items: { num: string; ask: string }[] }[] = [];
  for (const row of rows) {
    const [num, group, ask] = row;
    const last = groups[groups.length - 1];
    if (!last || last.key !== group) groups.push({ key: group, items: [{ num, ask }] });
    else last.items.push({ num, ask });
  }

  const totalItems = rows.length;
  const maxScore = totalItems * 5;
  const answeredCount = Object.values(scores).filter((v) => v > 0).length;
  const totalScore = Object.values(scores).reduce((sum, v) => sum + v, 0);
  const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const band =
    answeredCount === 0
      ? "Select scores below to calculate your internal diagnostic total."
      : pct >= 80
        ? "Strong discipline (80-100): Core controls hold. Focus on lane-level TCOS, utilisation, and monthly variance reviews."
        : pct >= 50
          ? "Partial control (50-79): Standardise KPI denominators, pre-dispatch verification, and timed non-placement escalation."
          : "High exposure (0-49): Start with one shipment ledger, document validity checks before loading, and freight-bill reconciliation.";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-navy/10 bg-white px-4 py-3 text-xs leading-relaxed text-navy/80">
        <span>
          Tap a score: <span className="font-semibold text-navy">1</span> weak ·{" "}
          <span className="font-semibold text-navy">5</span> proven live.{" "}
        </span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-navy/15 sm:block" />
        <span>
          Skip the line = <span className="font-semibold text-navy">0</span> (tap again to clear).
        </span>
      </div>
      {groups.map((group) => {
        const meta = scorecardGroups[group.key] ?? {
          label: group.key,
          weight: "",
          color: zaftysViz.navy,
        };
        return (
          <div key={group.key} className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm">
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-white"
              style={{ background: meta.color }}
            >
              <p className="font-heading text-sm font-bold normal-case tracking-normal">{meta.label}</p>
              <p className="text-[11px] font-semibold tracking-wide text-white/80">
                {meta.weight ? (
                  <>
                    Weight {meta.weight}
                    <span className="mx-2 opacity-50">·</span>
                  </>
                ) : null}
                Lines {group.items[0]?.num}-{group.items[group.items.length - 1]?.num}
              </p>
            </div>
            <ol>
              {group.items.map((item, index) => (
                <li
                  key={item.num}
                  className={`flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                    index < group.items.length - 1 ? "border-b border-navy/10" : ""
                  } ${index % 2 === 1 ? "bg-[#F8FAFC]" : ""}`}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                      style={{ background: meta.color }}
                    >
                      {item.num}
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-navy">{item.ask}</p>
                  </div>
                  <div className="pl-10 sm:pl-0">
                    <ScorePips
                      value={scores[item.num] ?? 0}
                      label={`Score for question ${item.num}`}
                      onChange={(n) => setScores((prev) => ({ ...prev, [item.num]: n }))}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
      <div
        aria-live="polite"
        className="flex flex-col gap-3 rounded-xl border border-navy/15 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-heading text-base font-bold text-navy">
              Diagnostic score: {totalScore} / {maxScore}
            </p>
            <span className="text-xs font-medium text-navy/65">
              ({answeredCount} of {totalItems} scored)
            </span>
          </div>
          <p className="text-xs leading-relaxed text-navy/80">{band}</p>
          <p className="text-[11px] leading-relaxed text-navy/60">
            Educational self-assessment only - not a formal procurement audit or guaranteed financial outcome. High volume alone does not justify a dedicated fleet without testing predictability, utilisation, service scope, and fixed-cost exposure.
          </p>
        </div>
        {answeredCount > 0 ? (
          <button
            type="button"
            onClick={() => setScores({})}
            className="shrink-0 self-start rounded-lg border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy/40 hover:bg-[#F8FAFC] sm:self-center"
          >
            Reset scores
          </button>
        ) : null}
      </div>
    </div>
  );
}

function CompareTable({
  headers,
  rows,
}: {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  const [, leftHead, rightHead] = headers;
  return (
    <div className="space-y-3">
      <div className="hidden grid-cols-[8rem_1fr_1fr] gap-3 px-1 text-[10px] font-heading font-bold tracking-widest text-navy/45 sm:grid">
        <span />
        <span>{leftHead}</span>
        <span>{rightHead}</span>
      </div>
      {rows.map((row) => {
        const [label, left, right] = row;
        return (
          <div key={label} className="grid gap-3 rounded-xl border border-navy/10 bg-white p-4 sm:grid-cols-[8rem_1fr_1fr] sm:items-stretch">
            <p className="font-heading text-xs font-bold normal-case tracking-normal text-[#1E4D8C] sm:pt-1">{label}</p>
            <div className="rounded-lg bg-[#F1F5F9] p-3 text-sm leading-relaxed text-navy/90">
              <p className="mb-1 text-[10px] font-heading font-bold tracking-widest text-navy/55 sm:hidden">{leftHead}</p>
              {left}
            </div>
            <div className="rounded-lg border border-[#0D9488]/30 bg-[#F0FDFA] p-3 text-sm leading-relaxed text-navy">
              <p className="mb-1 text-[10px] font-heading font-bold tracking-widest text-[#0D9488] sm:hidden">{rightHead}</p>
              {right}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ZoomableExhibitImage({
  src,
  alt,
  caption,
  imgClassName,
}: {
  src: string;
  alt: string;
  caption?: string;
  imgClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setZoomed(false);
          setOpen(true);
        }}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-navy/10 bg-[#F1F5F9] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7F8A]"
        aria-label={`Expand image: ${caption ?? alt}`}
      >
        <img
          src={src}
          alt={alt}
          width={1200}
          height={675}
          className={imgClassName}
          loading="lazy"
          decoding="async"
        />
        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          Tap to zoom
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption ?? alt}
          className="fixed inset-0 z-50 flex flex-col bg-navy/95 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="mb-3 flex flex-wrap items-center justify-between gap-2 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="max-w-2xl truncate text-xs font-semibold text-white/90 sm:text-sm">
              {caption ?? alt}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                {zoomed ? "Fit screen" : "Zoom 2x"}
              </button>
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                Open full
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-white/90"
                aria-label="Close image viewer"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>
          </div>
          <div
            className="flex-1 overflow-auto rounded-lg bg-white/5 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src}
              alt={alt}
              className={cn(
                "mx-auto rounded-md bg-white transition-all",
                zoomed ? "h-auto w-[180%] max-w-none sm:w-[140%]" : "max-h-[82vh] w-auto max-w-full object-contain",
              )}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

function CopyableCalloutItem({
  title,
  body,
  copyText,
  copyLabel,
}: {
  title: string;
  body: string;
  copyText: string;
  copyLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = copyText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="rounded-xl border border-navy/20 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-heading text-sm font-bold normal-case tracking-normal text-navy">
          {title}
        </h3>
        <button
          type="button"
          onClick={handleCopy}
          className={cn(
            "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
            copied
              ? "border-emerald-500/60 bg-emerald-600 text-white"
              : "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800",
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "✓ Copied to Clipboard!" : (copyLabel ?? "Copy Template")}</span>
        </button>
      </div>
      <div className="relative rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
        {body}
      </div>
    </div>
  );
}

export function BlogExhibitBlock({ exhibit }: { exhibit: BlogExhibit }) {
  if (exhibit.kind === "donut") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <Donut slices={exhibit.slices} caption={exhibit.caption} />
      </FigureChrome>
    );
  }

  if (exhibit.kind === "table") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        {exhibit.variant === "scorecard" ? (
          <ScorecardTable rows={exhibit.rows} />
        ) : exhibit.variant === "compare" ? (
          <CompareTable headers={exhibit.headers} rows={exhibit.rows} />
        ) : (
          <div className="min-w-0 overflow-x-auto">
            <table className="exhibit-data-table w-full border-collapse text-left text-sm md:min-w-[36rem]">
              <thead>
                <tr className="border-b border-navy/15 bg-white">
                  {exhibit.headers.map((header) => (
                    <th key={header} className="px-3 py-2 font-heading text-xs font-bold normal-case tracking-normal text-navy">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exhibit.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-white/70" : "bg-[#EEF3F8]"}>
                    {row.map((cell, cellIndex) => (
                      <td
                        key={`${rowIndex}-${cellIndex}`}
                        data-label={exhibit.headers[cellIndex]}
                        className={`px-3 py-2.5 align-top leading-relaxed text-navy/90 ${
                          cellIndex === row.length - 1 && exhibit.headers[cellIndex] === "Score"
                            ? "w-16 border-l border-dashed border-navy/20"
                            : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </FigureChrome>
    );
  }

  if (exhibit.kind === "tiles") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <div className={exhibitGridClass(exhibit.items.length)}>
          {exhibit.items.map((item, index) => (
            <div key={item.title} className="rounded-lg border border-navy/10 bg-white p-4">
              <p className="text-[10px] font-heading font-bold tracking-widest text-[#0D9488]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-heading text-sm font-bold normal-case tracking-normal text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/90">{item.body}</p>
            </div>
          ))}
        </div>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "steps") {
    const many = exhibit.items.length >= 5;
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        {many ? (
          <ol className="relative space-y-0 pl-2">
            {exhibit.items.map((item, index) => (
              <li key={item.title} className="relative flex gap-4 pb-6 last:pb-0">
                {index < exhibit.items.length - 1 ? (
                  <span
                    className="absolute left-[1.15rem] top-10 bottom-0 w-px bg-navy/15"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-[1] flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-heading font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1 rounded-xl border border-navy/10 bg-white px-4 py-3.5 shadow-sm">
                  <h3 className="font-heading text-base font-bold normal-case tracking-normal text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy/90">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ol className={exhibitGridClass(exhibit.items.length).replace("gap-3", "gap-4")}>
            {exhibit.items.map((item, index) => (
              <li key={item.title} className="rounded-xl border border-navy/10 bg-white p-5 shadow-sm">
                <span className="font-heading text-xs font-bold text-[#1E4D8C]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-heading text-base font-bold normal-case tracking-normal text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/90">
                  <InlineRichText text={item.body} />
                </p>
              </li>
            ))}
          </ol>
        )}
      </FigureChrome>
    );
  }

  if (exhibit.kind === "bars") {
    const max = Math.max(...exhibit.items.map((item) => item.value), 1);
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ul className="space-y-3" aria-label={exhibit.caption}>
          {exhibit.items.map((item) => (
            <li key={item.label}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                <span className="min-w-0 break-words font-medium text-navy">{item.label}</span>
                <span className="shrink-0 font-heading text-sm font-bold text-navy">
                  {item.value} {exhibit.unit}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-navy/10">
                <div
                  className="h-full rounded-full bg-[#1E4D8C]"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "stacked") {
    const total = exhibit.items.reduce((sum, item) => sum + item.value, 0) || 1;
    const palette = [zaftysViz.navy, zaftysViz.primaryBright, zaftysViz.teal, zaftysViz.warm];
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <div className="flex min-h-10 overflow-hidden rounded-full sm:min-h-12">
          {exhibit.items.map((item, index) => (
            <div
              key={item.label}
              className="flex items-center justify-center text-[11px] font-bold text-white"
              style={{
                width: `${(item.value / total) * 100}%`,
                background: item.color ?? palette[index % palette.length],
              }}
            >
              <span className="hidden px-0.5 sm:inline">{item.value}%</span>
            </div>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-4 text-sm">
          {exhibit.items.map((item, index) => (
            <li key={item.label} className="flex items-center gap-2 text-navy/90">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ background: item.color ?? palette[index % palette.length] }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "ranges") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ul className="space-y-4">
          {exhibit.items.map((item) => (
            <li key={item.label} className="rounded-xl border border-navy/10 bg-white p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-sm font-bold normal-case tracking-normal text-navy">{item.label}</h3>
                {item.low != null && item.high != null ? (
                  <p className="font-heading text-lg font-bold text-[#0D9488]">
                    {item.low}-{item.high}
                    {item.suffix ? ` ${item.suffix}` : ""}
                  </p>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy/90">{item.detail}</p>
              {item.low != null && item.high != null ? (
                <div className="relative mt-3 h-2 rounded-full bg-navy/10">
                  <div
                    className="absolute inset-y-0 rounded-full bg-[#0D9488]/70"
                    style={{ left: `${item.low}%`, width: `${Math.max(item.high - item.low, 4)}%` }}
                  />
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "callout") {
    const toneBorder: Record<string, string> = {
      navy: "border-navy/20 bg-white",
      teal: "border-[#0D9488]/35 bg-[#F0FDFA]",
      warm: "border-[#D97706]/35 bg-[#FFFBEB]",
    };
    const toneTitle: Record<string, string> = {
      navy: "text-navy",
      teal: "text-[#0D9488]",
      warm: "text-[#B45309]",
    };
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <div className={exhibitGridClass(exhibit.items.length).replace("gap-3", "gap-4")}>
          {exhibit.items.map((item) => {
            if (item.copyText) {
              return (
                <CopyableCalloutItem
                  key={item.title}
                  title={item.title}
                  body={item.body}
                  copyText={item.copyText}
                  copyLabel={item.copyLabel}
                />
              );
            }
            const tone = item.tone ?? "navy";
            return (
              <div key={item.title} className={`rounded-xl border p-5 ${toneBorder[tone]}`}>
                <h3 className={`font-heading text-sm font-bold normal-case tracking-normal ${toneTitle[tone]}`}>
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/90">
                  <InlineRichText text={item.body} />
                </p>
              </div>
            );
          })}
        </div>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "flow") {
    const showConnectors = exhibit.items.length === 3 || exhibit.items.length === 4;
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ol className={exhibitGridClass(exhibit.items.length)}>
          {exhibit.items.map((item, index) => (
            <li key={item.title} className="relative rounded-xl border border-navy/10 bg-white p-5 shadow-sm">
              <p className="text-[10px] font-heading font-bold tracking-widest text-[#0D9488]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-heading text-sm font-bold normal-case tracking-normal text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/90">{item.body}</p>
              {showConnectors && index < exhibit.items.length - 1 ? (
                <span
                  className="pointer-events-none absolute -right-2 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-navy/20 lg:block"
                  aria-hidden="true"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "image") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ZoomableExhibitImage
          src={exhibit.src}
          alt={exhibit.alt}
          caption={exhibit.caption}
          imgClassName="mx-auto h-auto max-h-[min(70vh,36rem)] w-full object-contain"
        />
      </FigureChrome>
    );
  }

  if (exhibit.kind === "imageGrid") {
    const cols = exhibit.columns ?? 2;
    const mobileCols = exhibit.mobileColumns ?? 2;
    const gridClass =
      mobileCols === 1
        ? cols === 3
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2"
        : cols === 3
          ? "grid-cols-2 md:grid-cols-3"
          : "grid-cols-2";
    const imgSizeClass =
      mobileCols === 1
        ? "mx-auto h-auto w-full object-contain sm:max-h-[min(56vh,28rem)]"
        : "mx-auto h-auto max-h-[min(38vh,18rem)] w-full object-contain sm:max-h-[min(42vh,20rem)]";
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ul className={cn("grid gap-3 sm:gap-4", gridClass)}>
          {exhibit.items.map((item) => (
            <li key={item.src} className="min-w-0">
              <ZoomableExhibitImage
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                imgClassName={imgSizeClass}
              />
              {item.caption ? (
                <p className="mt-1.5 text-[11px] leading-snug text-navy/75 sm:text-xs">{item.caption}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </FigureChrome>
    );
  }

  if (exhibit.kind === "timeline") {
    return (
      <FigureChrome caption={exhibit.caption} source={exhibit.source}>
        <ol className={exhibitGridClass(exhibit.items.length)}>
          {exhibit.items.map((item) => (
            <li key={item.phase} className="rounded-lg border border-navy/10 bg-white p-4">
              <p className="text-[10px] font-heading font-bold tracking-widest text-[#0D9488]">{item.phase}</p>
              <h3 className="mt-1 font-heading text-sm font-bold normal-case tracking-normal text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/90">{item.body}</p>
            </li>
          ))}
        </ol>
      </FigureChrome>
    );
  }

  return null;
}
