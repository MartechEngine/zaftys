import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Scenario = {
  id: string;
  handle: string;
  label: string;
  buyerTask: string;
  input: string;
  nancStep: string;
  osCheck: string;
  output: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
};

const SCENARIOS: readonly Scenario[] = [
  {
    id: "weighbridge-audit",
    handle: "@finance",
    label: "1. Weighbridge & Rate Audit",
    buyerTask: "Prevent weight-shortage disputes and silent rate edits before billing.",
    input: "Weighbridge Ticket · 28.65 MT net vs. 28.50 MT frozen dispatch snapshot",
    nancStep: "NAN-C (@finance) extracts vehicle, tare, and net weight for human review.",
    osCheck: "ZAFTYS OS deterministic check: +0.52% variance (within +/-2.0% limit).",
    output: "Ready for human Confirm Card · 24h Undo enabled · Clean GST ledger entry.",
    imageSrc: "/images/tms/2026-billing-gst.webp",
    imageAlt: "ZAFTYS OS freight billing and rate audit screen",
    caption: "ZAFTYS OS · Weighbridge & Rate-Lock Audit",
  },
  {
    id: "exim-demurrage",
    handle: "@tower",
    label: "2. EXIM Demurrage Watchdog",
    buyerTask: "Catch port Last Free Day cutoffs before escalating daily demurrage hits.",
    input: "Carrier Arrival Notice · Container CSQU3054383 · 5 Free Days",
    nancStep: "NAN-C (@tower) links inbound notice to shipment console and discharge date.",
    osCheck: "ZAFTYS OS validates ISO 6346 check digit and computes LFD free-day slab.",
    output: "Pre-alert queued for CHA & customer review before daily demurrage begins.",
    imageSrc: "/images/exim/exim-containers-dd.webp",
    imageAlt: "ZAFTYS OS EXIM Containers and Demurrage & Detention Watchdogs screen",
    caption: "ZAFTYS OS · Container D&D Watchdog",
  },
  {
    id: "dispatch-preflight",
    handle: "@ops",
    label: "3. Compliant Dispatch & 0% Overflow",
    buyerTask: "Block expired-document trucks at pre-flight or push overflow at 0% commission.",
    input: "Plant Indent · Hazira to Nagpur · 28 MT Steel Coils · 40ft Trailer",
    nancStep: "NAN-C (@ops) ranks corridor trailers and excludes 1 unit with expiring permit.",
    osCheck: "ZAFTYS OS 5-Rule Gate verifies RC, fitness, DL, e-Way Bill & margin floor.",
    output: "Assignment Confirm Card ready (or 1-push TranZfort overflow at 0.00%).",
    imageSrc: "/images/tms/2026-dispatch-board.webp",
    imageAlt: "ZAFTYS OS Dispatch Board with pre-flight compliance checks",
    caption: "ZAFTYS OS · Dispatch & 5-Rule Gate",
  },
];

/**
 * Interactive 3-Scenario Walkthrough Stage for /nan-c (Sample 2 Light Brand Theme).
 * Features unified pill track, Auto/Pause, zero-reflow progressive live write-up, and framed product screen.
 */
export function NanCWalkthroughStage() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIdx = Math.max(0, SCENARIOS.findIndex((s) => s.id === activeId));
  const active = SCENARIOS[activeIdx] ?? SCENARIOS[0];

  const totalChars =
    active.input.length +
    active.nancStep.length +
    active.osCheck.length +
    active.output.length;

  const [charCount, setCharCount] = useState<number>(totalChars);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(totalChars);
      return;
    }
    setCharCount(0);
  }, [activeId, totalChars]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(totalChars);
      return;
    }

    if (charCount < totalChars) {
      const tick = window.setTimeout(() => {
        setCharCount((c) => Math.min(totalChars, c + 4));
      }, 18);
      return () => window.clearTimeout(tick);
    }

    const advance = window.setTimeout(() => {
      const nextIdx = (activeIdx + 1) % SCENARIOS.length;
      setActiveId(SCENARIOS[nextIdx].id);
    }, 2600);
    return () => window.clearTimeout(advance);
  }, [charCount, totalChars, isPaused, activeIdx]);

  const inputVisible = active.input.slice(0, charCount);
  const nancVisible = active.nancStep.slice(0, Math.max(0, charCount - active.input.length));
  const osVisible = active.osCheck.slice(
    0,
    Math.max(0, charCount - active.input.length - active.nancStep.length),
  );
  const outputVisible = active.output.slice(
    0,
    Math.max(0, charCount - active.input.length - active.nancStep.length - active.osCheck.length),
  );

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = e.key === "ArrowRight" ? (idx + 1) % SCENARIOS.length : (idx - 1 + SCENARIOS.length) % SCENARIOS.length;
      setIsPaused(true);
      setActiveId(SCENARIOS[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <section id="walkthrough" className="section-padding bg-surface" aria-labelledby="nanc-walkthrough-heading">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Ask -&gt; Review -&gt; Approve
            </span>
            <Badge variant="outline" className="border-amber-600/30 bg-amber-50 text-amber-800">
              Illustrative Walkthrough · Sample Data
            </Badge>
          </div>
          <h2 id="nanc-walkthrough-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
            See NAN-C + ZAFTYS OS work together on real freight tasks
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
            Neural Agentic Network for Cargo (NAN-C) runs as 4 role-based Co-Workers (@finance, @ops, @tower, @cx): it extracts messy documents, verifies deterministic math, and pauses at a human Confirm Card.
          </p>
        </div>

        {/* Unified Segmented Pill Track */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <div
            role="tablist"
            aria-label="NAN-C operational walkthrough scenarios"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-border bg-white p-1.5 shadow-sm"
          >
            {SCENARIOS.map((item, idx) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    setIsPaused(true);
                    setActiveId(item.id);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    selected
                      ? "bg-accent text-white shadow-sm"
                      : "text-navy/75 hover:bg-surface hover:text-navy",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume walkthrough rotation" : "Pause walkthrough rotation"}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-navy/80 shadow-sm hover:border-navy/30 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? "Resume" : "Auto"}</span>
          </button>
        </div>

        {/* Dual-Pane Console: Trace Left + Real Screen Right */}
        <div
          className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-white p-6 shadow-sm lg:grid-cols-12 lg:items-center lg:p-8"
          onMouseEnter={() => setIsPaused(true)}
        >
          <div className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-navy px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  {active.handle}
                </span>
                <span className="text-xs font-bold text-navy">{active.label}</span>
              </div>
              <Badge variant="outline" className="border-amber-600/30 bg-amber-50 text-amber-800">
                Sample Trace
              </Badge>
            </div>

            <p className="text-sm font-semibold text-navy">{active.buyerTask}</p>

            <dl className="divide-y divide-border border-y border-border">
              <div className="py-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  1 · Operational Input
                </dt>
                <dd className="relative mt-1 text-sm text-navy">
                  <span aria-hidden="true" className="invisible block select-none">
                    {active.input}
                  </span>
                  <span className="absolute inset-0 block">{inputVisible}</span>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  2 · NAN-C Structuring
                </dt>
                <dd className="relative mt-1 text-sm text-navy/85">
                  <span aria-hidden="true" className="invisible block select-none">
                    {active.nancStep}
                  </span>
                  <span className="absolute inset-0 block">{nancVisible}</span>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  3 · Deterministic Code (NO_LLM_MATH)
                </dt>
                <dd className="relative mt-1 text-sm text-navy/85">
                  <span aria-hidden="true" className="invisible block select-none">
                    {active.osCheck}
                  </span>
                  <span className="absolute inset-0 block">{osVisible}</span>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  4 · Human Confirm Card
                </dt>
                <dd className="relative mt-1 text-sm font-semibold text-navy">
                  <span aria-hidden="true" className="invisible block select-none">
                    {active.output}
                  </span>
                  <span className="absolute inset-0 block">{outputVisible}</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-navy shadow-md lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-[11px] text-white/80">{active.caption}</span>
              <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">Live UI</Badge>
            </div>
            <img
              key={active.imageSrc}
              src={active.imageSrc}
              alt={active.imageAlt}
              width={1280}
              height={720}
              className="block h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
