import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { paths } from "@/lib/site-paths";
import { cn } from "@/lib/utils";

type LeakItem = {
  id: string;
  handle: string;
  title: string;
  status: string;
  summary: string;
  bullets: readonly string[];
  imageSrc: string;
  imageAlt: string;
  caption: string;
  ctaLabel: string;
  ctaTo: string;
};

const LEAK_ITEMS: readonly LeakItem[] = [
  {
    id: "print-studio",
    handle: "@ops",
    title: "OCR Extraction & 3-Copy Print Studio",
    status: "Live",
    summary:
      "Extracts fields from messy LRs, Biltys, and Bills of Lading into structured schemas and prints 3-copy trade docs across 7 paper sizes.",
    bullets: [
      "Null Escape Hatch flags blurry LR or slip scans instead of guessing",
      "Supports A4, A5, 80mm thermal & dot-matrix 3-copy LR / Bilty",
      "Delivery Order credit-lock checks before final EXIM PDF release",
    ],
    imageSrc: "/images/tms/2026-print-studio.webp",
    imageAlt: "ZAFTYS OS Print Studio for LR, Bilty, and EXIM documents",
    caption: "ZAFTYS OS · Print Studio & Document OCR",
    ctaLabel: "Open Print Studio",
    ctaTo: paths.documents,
  },
  {
    id: "confirm-undo",
    handle: "@finance",
    title: "Human Confirm Cards & 24-Hour Undo",
    status: "Live",
    summary:
      "Every consequential update (ledger postings, rate overrides, or overflow pushes) pauses at a structured Confirm Card with 24-hour rollback.",
    bullets: [
      "Shows exact financial or operational impact before committing",
      "24-hour Undo snapshot reverses the last AI-assisted mutation cleanly",
      "< 1 second DB Kill-Switch lets workspace admins halt AI writes",
    ],
    imageSrc: "/images/tms/2026-nan-c-approve.webp",
    imageAlt: "NAN-C human Confirm Card approval and undo workflow",
    caption: "NAN-C · Human Confirm Card & 24h Undo",
    ctaLabel: "See Governance Controls",
    ctaTo: `${paths.nanC}#governance`,
  },
  {
    id: "fleet-compliance",
    handle: "@ops",
    title: "30-Day Fleet & Driver Compliance",
    status: "Live",
    summary:
      "Surfaces expiring truck RC, fitness, insurance, permits, and driver licenses 30 days ahead so trips never stall at highway checkposts.",
    bullets: [
      "Deterministic date checks across all owned and partner vehicles",
      "Links directly to preventive maintenance work orders & tyre logs",
      "Blocks non-compliant vehicle assignment at dispatch pre-flight",
    ],
    imageSrc: "/images/tms/2026-fleet-compliance.webp",
    imageAlt: "ZAFTYS OS 30-day fleet and driver compliance tracker",
    caption: "ZAFTYS OS · Fleet & Compliance Desk",
    ctaLabel: "Explore Fleet & YMS",
    ctaTo: paths.technology.fleetManagement,
  },
  {
    id: "shipper-tracking",
    handle: "@cx",
    title: "Shipper ETA & Zero-Login Portals",
    status: "Live",
    summary:
      "Shares live trip milestones, GPS pings, and digital e-POD links directly with consignees and CHAs without exposing internal rate cards.",
    bullets: [
      "7 zero-login public tracking & document portals",
      "Strict tenant isolation ensures zero rate-card or margin leakage",
      "Instant WhatsApp status summary drafted for operator sign-off",
    ],
    imageSrc: "/images/tms/2026-live-map.webp",
    imageAlt: "ZAFTYS OS live GPS map and shipper tracking view",
    caption: "ZAFTYS OS · Live Shipper Visibility",
    ctaLabel: "Explore Tracking & Visibility",
    ctaTo: paths.technology.tracking,
  },
  {
    id: "command-center",
    handle: "@tower",
    title: "Multi-Branch Command & EN/HI Edge",
    status: "Live",
    summary:
      "Unifies branch exception queues on desktop while NAN-C Edge runs inside TranZfort on 4 GB+ Android phones with Hindi/English voice prompts.",
    bullets: [
      "Multi-branch operational visibility across Domestic & EXIM desks",
      "NAN-C Edge (< 1 GB RAM) supports offline-first Android trip prompts",
      "Connects TallyPrime XML, GPS webhooks & BYOC carrier APIs",
    ],
    imageSrc: "/images/tms/2026-command-center.webp",
    imageAlt: "ZAFTYS OS multi-branch command center",
    caption: "ZAFTYS OS · Multi-Branch Command Center",
    ctaLabel: "Explore TranZfort (0%)",
    ctaTo: paths.network.tranzfort,
  },
];

/**
 * Auto-expanding 5-item accordion stage ("Stop operational revenue leaks from indent to final ledger.")
 * Styled in Brand Navy + Brand Orange Light Theme with pure CSS grid disclosure (0fr -> 1fr).
 */
export function NanCLeakStage() {
  const [activeId, setActiveId] = useState(LEAK_ITEMS[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIdx = Math.max(0, LEAK_ITEMS.findIndex((item) => item.id === activeId));
  const active = LEAK_ITEMS[activeIdx] ?? LEAK_ITEMS[0];
  const fullText = `${active.summary} ${active.bullets.join(" ")}`;
  const [charCount, setCharCount] = useState<number>(fullText.length);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(fullText.length);
      return;
    }
    setCharCount(0);
  }, [activeId, fullText.length]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(fullText.length);
      return;
    }

    if (charCount < fullText.length) {
      const tick = window.setTimeout(() => {
        setCharCount((c) => Math.min(fullText.length, c + 5));
      }, 16);
      return () => window.clearTimeout(tick);
    }

    const advance = window.setTimeout(() => {
      const nextIdx = (activeIdx + 1) % LEAK_ITEMS.length;
      setActiveId(LEAK_ITEMS[nextIdx].id);
    }, 2400);
    return () => window.clearTimeout(advance);
  }, [charCount, fullText.length, isPaused, activeIdx]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? (idx + 1) % LEAK_ITEMS.length : (idx - 1 + LEAK_ITEMS.length) % LEAK_ITEMS.length;
      setIsPaused(true);
      setActiveId(LEAK_ITEMS[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <section className="section-padding bg-white" aria-labelledby="nanc-leaks-heading">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            ZAFTYS OS + NAN-C Co-Workers
          </p>
          <h2 id="nanc-leaks-heading" className="mt-1 font-heading text-2xl font-bold text-navy md:text-4xl">
            Stop operational revenue leaks from indent to final ledger.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Each NAN-C Co-Worker plugs directly into live operational workflows inside ZAFTYS OS with deterministic code checks and human sign-off.
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
          onMouseEnter={() => setIsPaused(true)}
        >
          {/* Left: Auto-Expanding Accordion Card (6 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Workflow {activeIdx + 1} of {LEAK_ITEMS.length} · {active.handle}
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-navy hover:border-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {isPaused ? <Play size={11} /> : <Pause size={11} />}
                <span>{isPaused ? "Resume" : "Auto"}</span>
              </button>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {LEAK_ITEMS.map((item, idx) => {
                const isOpen = item.id === activeId;
                const itemSummary = isOpen ? item.summary.slice(0, charCount) : "";
                let offset = item.summary.length + 1;

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "border-l-4 transition-colors",
                      isOpen ? "border-l-accent bg-surface/70 pl-4 pr-3" : "border-l-transparent pl-4 pr-3",
                    )}
                  >
                    <button
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setIsPaused(true);
                        setActiveId(item.id);
                      }}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="flex w-full items-center justify-between gap-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-accent">{item.handle}</span>
                        <span className={cn("font-heading text-base font-bold", isOpen ? "text-navy" : "text-navy/75")}>
                          {item.title}
                        </span>
                      </span>
                      <Badge className="shrink-0 bg-emerald-700 text-white hover:bg-emerald-700">
                        {item.status}
                      </Badge>
                    </button>

                    <div className="css-disclosure" data-open={isOpen ? "true" : "false"}>
                      <div>
                        <div className="pb-5">
                          <div className="relative text-sm leading-relaxed text-navy/85">
                            <span aria-hidden="true" className="invisible block select-none">
                              {item.summary}
                            </span>
                            <span className="absolute inset-0 block">{itemSummary}</span>
                          </div>

                          <ul className="mt-3 space-y-2">
                            {item.bullets.map((b) => {
                              const visible = isOpen
                                ? b.slice(0, Math.max(0, charCount - offset))
                                : "";
                              offset += b.length + 1;
                              return (
                                <li key={b} className="flex items-start gap-2 text-xs text-navy/80">
                                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-700" />
                                  <span className="relative flex-1">
                                    <span aria-hidden="true" className="invisible block select-none">
                                      {b}
                                    </span>
                                    <span className="absolute inset-0 block">{visible}</span>
                                  </span>
                                </li>
                              );
                            })}
                          </ul>

                          <div className="mt-4">
                            <Button asChild variant="outline-brand" size="sm" className="font-semibold">
                              <Link to={item.ctaTo}>
                                {item.ctaLabel} <ArrowRight size={13} className="ml-1.5" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Switching Product Screen (6 cols, equal height) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-navy shadow-lg lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-xs text-white/85">{active.caption}</span>
              <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">{active.status}</Badge>
            </div>
            <div className="flex flex-1 items-center bg-[#0b1322]">
              <img
                key={active.imageSrc}
                src={active.imageSrc}
                alt={active.imageAlt}
                width={1280}
                height={720}
                className="block h-full w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-navy px-4 py-3.5 text-xs text-white/85">
              <span>
                <strong className="font-mono text-accent-light">{active.handle}</strong> · {active.title}
              </span>
              <Link
                to={active.ctaTo}
                className="inline-flex items-center gap-1 font-semibold text-accent-light hover:text-white"
              >
                {active.ctaLabel} <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
