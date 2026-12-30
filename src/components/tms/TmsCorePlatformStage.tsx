import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { paths } from "@/lib/site-paths";

type CoreModule = {
  id: string;
  route: string;
  label: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  screenshot: string;
  screenshotAlt: string;
  ctaLabel: string;
  ctaTo: string;
};

const CORE_MODULES: readonly CoreModule[] = [
  {
    id: "dispatch",
    route: "/dispatch",
    label: "Dispatch & Gate",
    title: "Dispatch & 5-Rule Pre-Flight Gate",
    summary:
      "Every trip runs through automated compliance checks for vehicle RC, fitness, insurance, driver DL, margin floor, and e-Way Bill validity before truck placement.",
    highlights: [
      "Table, Kanban & live map views for high-volume desks",
      "QR yard gate pass & 4-digit Guard PIN kiosk (/gate)",
      "1-push unassigned Super Load overflow to TranZfort (0%)",
    ],
    screenshot: "/images/tms/2026-dispatch-board.webp",
    screenshotAlt: "ZAFTYS TMS dispatch board with 5-Rule compliance gate",
    ctaLabel: "Open Pricing",
    ctaTo: paths.pricing,
  },
  {
    id: "billing",
    route: "/billing",
    label: "Billing & Tally",
    title: "Rate Lock & 3-Way Billing Audit",
    summary:
      "Freezes agreed trip rates on assignment and reconciles weighbridge slips, driver advances, and carrier bills before GST invoicing and TallyPrime export.",
    highlights: [
      "Deterministic GTA GST, TDS 194C & balance-total checks",
      "Dual-ledger Party AR vs. Truck Owner AP separation",
      "Direct TallyPrime XML voucher export (zero double entry)",
    ],
    screenshot: "/images/tms/2026-billing-gst.webp",
    screenshotAlt: "ZAFTYS TMS rate-locked freight billing and GST ledger",
    ctaLabel: "Explore Connectors",
    ctaTo: paths.technology.apis,
  },
  {
    id: "exim",
    route: "/exim",
    label: "EXIM & D&D",
    title: "Multimodal EXIM & Demurrage Clocks",
    summary:
      "Unifies domestic road first/last mile with Ocean, Air, and Rail legs, MBL/HBL consoles, ISO 6346 container checks, and Last Free Day watchdogs.",
    highlights: [
      "BYOC DCSA v3.0 Ocean & IATA ONE Record Air ($0 markup)",
      "Incoterms 2020 cost splits & multi-currency landed cost",
      "Delivery Order credit-lock checks before release",
    ],
    screenshot: "/images/exim/exim-overview.webp",
    screenshotAlt: "ZAFTYS OS multimodal EXIM overview dashboard",
    ctaLabel: "Explore EXIM TMS",
    ctaTo: paths.eximTms,
  },
  {
    id: "print",
    route: "/documents",
    label: "Print Studio",
    title: "Print Studio & Trade Documents",
    summary:
      "Generates and prints 3-copy LR, Bilty, Broker Slip, Memo, Challan, and EXIM PDFs across 7 paper sizes including A4, A5, 80mm thermal, and dot-matrix.",
    highlights: [
      "Offline-resilient desktop printing for Transport Nagar desks",
      "Branded PDF templates with GST, TDS & QR verification",
      "Optional local NAN-C OCR with Null Escape Hatch",
    ],
    screenshot: "/images/tms/2026-print-studio.webp",
    screenshotAlt: "ZAFTYS OS Print Studio for LR, Bilty, and EXIM documents",
    ctaLabel: "Open Print Studio",
    ctaTo: paths.documents,
  },
  {
    id: "fleet",
    route: "/fleet",
    label: "Fleet & YMS",
    title: "Fleet, Tyre CPK & YMS Gate",
    summary:
      "Tracks owned vs. attached vehicles, 30-day RC/fitness/DL expiries, preventive maintenance work orders, tyre cost-per-km, and dock dwell timers.",
    highlights: [
      "Passive vehicle directory is unlimited (only live GPS counts)",
      "Preventive maintenance logs & fuel/mileage variance",
      "Driver Hiring desk (/network/jobs) with 1-click onboarding",
    ],
    screenshot: "/images/tms/2026-fleet-hub.webp",
    screenshotAlt: "ZAFTYS OS fleet management, compliance, and tyre tracking hub",
    ctaLabel: "Explore Fleet Module",
    ctaTo: paths.technology.fleetManagement,
  },
  {
    id: "portals",
    route: "/tracking",
    label: "7 Public Portals",
    title: "7 Zero-Login Partner Portals",
    summary:
      "Share scoped, expiring links directly with shippers, drivers, gate guards, CHAs, and carriers, with zero app install or account creation needed.",
    highlights: [
      "Public shipper tracking & digital e-POD viewer",
      "Driver trip link, Guard PIN kiosk (/gate) & CHA checklist",
      "Strict tenant isolation with zero rate-card leakage",
    ],
    screenshot: "/images/tms/2026-live-map.webp",
    screenshotAlt: "ZAFTYS OS live GPS map and zero-login shipper tracking portal",
    ctaLabel: "Explore Tracking",
    ctaTo: paths.technology.tracking,
  },
];

/**
 * Interactive 6-Tab Core Platform Explorer matching /exim-tms layout & structure.
 * Centered header, horizontal auto-cycling tabs with Auto/Pause, and live full-width screen.
 */
export function TmsCorePlatformStage() {
  const [activeId, setActiveId] = useState(CORE_MODULES[0].id);
  const [tabsPaused, setTabsPaused] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIdx = Math.max(0, CORE_MODULES.findIndex((m) => m.id === activeId));
  const activeTab = CORE_MODULES[activeIdx] ?? CORE_MODULES[0];

  useEffect(() => {
    if (tabsPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveId(CORE_MODULES[(activeIdx + 1) % CORE_MODULES.length].id);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeIdx, tabsPaused]);

  useEffect(() => {
    const el = tabRefs.current[activeId];
    const parent = el?.parentElement;
    if (el && parent && parent.scrollWidth > parent.clientWidth) {
      const targetLeft = el.offsetLeft - parent.clientWidth / 2 + el.clientWidth / 2;
      parent.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeId]);

  return (
    <section id="core-platform" className="border-y border-border bg-surface py-12 md:py-16" aria-labelledby="tms-core-heading">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            6-Module Transport OS in ZAFTYS TMS
          </p>
          <h2 id="tms-core-heading" className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
            Every Workflow From Indent to Final Ledger on One Spine
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Dispatch domestic road FTL/PTL, reconcile GST billing, track multimodal EXIM containers, print 3-copy LRs, manage fleet compliance, and share 7 zero-login tracking links inside one platform.
          </p>
        </div>

        {/* Interactive 6-Tab Module Explorer (matches /exim-tms) */}
        <div
          className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
          onMouseEnter={() => setTabsPaused(true)}
        >
          <div className="flex items-center justify-between gap-2 border-b border-border bg-slate-50 px-2 py-2">
            <div
              role="tablist"
              aria-label="ZAFTYS TMS core modules"
              className="flex flex-1 gap-1 overflow-x-auto"
            >
              {CORE_MODULES.map((tab) => {
                const selected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setTabsPaused(true);
                      setActiveId(tab.id);
                    }}
                    className={
                      selected
                        ? "shrink-0 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
                        : "shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold text-navy/75 transition-colors hover:bg-white hover:text-navy"
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setTabsPaused((p) => !p)}
              aria-label={tabsPaused ? "Resume TMS tab rotation" : "Pause TMS tab rotation"}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-2 text-[11px] font-semibold text-navy/80 hover:border-navy/30 hover:text-navy"
            >
              {tabsPaused ? <Play size={11} /> : <Pause size={11} />}
              <span className="hidden sm:inline">{tabsPaused ? "Resume" : "Auto"}</span>
            </button>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
            <div>
              <p className="font-mono text-xs font-semibold text-primary">
                app.zaftys.com{activeTab.route}
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-bold text-navy md:text-2xl">
                {activeTab.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {activeTab.summary}
              </p>
              <div className="mt-5">
                <Button asChild variant="outline-brand" size="sm" className="font-semibold">
                  <Link to={activeTab.ctaTo}>
                    {activeTab.ctaLabel} <ArrowRight className="ml-1.5" size={14} />
                  </Link>
                </Button>
              </div>
            </div>
            <ul className="space-y-3 rounded-xl border border-border bg-surface/70 p-5 text-sm text-navy/90">
              {activeTab.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border bg-slate-50/70 p-4 md:p-6">
            <IntelligenceProductShot
              src={activeTab.screenshot}
              alt={activeTab.screenshotAlt}
              caption={`app.zaftys.com${activeTab.route} · Live screen`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
