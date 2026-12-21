import type { ReactNode } from "react";
import { Globe2 } from "lucide-react";
import {
  ToolPageLayout,
  type ToolFaqItem,
  type ToolGuideSection,
} from "@/components/resources/ToolPageLayout";
import {
  globalToolSwitcherLabels,
  liveGlobalTools,
} from "@/lib/global-tools-catalog";
import { paths } from "@/lib/site-paths";

export type GlobalUnitSystem = "metric" | "imperial";
export type GlobalCurrency = "USD" | "CAD" | "EUR" | "GBP" | "INR";

type GlobalToolShellProps = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  unitSystem: GlobalUnitSystem;
  onUnitSystemChange: (next: GlobalUnitSystem) => void;
  showUnitSystem?: boolean;
  unitLabels?: { metric: string; imperial: string };
  currency?: GlobalCurrency;
  onCurrencyChange?: (next: GlobalCurrency) => void;
  showCurrency?: boolean;
  nextStepText?: string;
  nextStepCtaLabel?: string;
  nextStepTo?: string;
  guideSections: readonly ToolGuideSection[];
  faqs: readonly ToolFaqItem[];
  relatedLinks: readonly { label: string; to: string; kind: "Tool" | "Guide" | "Platform" }[];
  children: ReactNode;
};

const currencies: readonly GlobalCurrency[] = ["USD", "CAD", "EUR", "GBP", "INR"];

/**
 * Shared Zone B shell for international EXIM & US/EU tools under /tools/*.
 * Adds global Metric/Imperial + Currency controls on top of ToolPageLayout.
 */
export function GlobalToolShell({
  slug,
  name,
  seoTitle,
  seoDescription,
  h1,
  subtitle,
  unitSystem,
  onUnitSystemChange,
  showUnitSystem = true,
  unitLabels = { metric: "Metric (cm / kg)", imperial: "Imperial (in / lbs)" },
  currency = "USD",
  onCurrencyChange,
  showCurrency = false,
  nextStepText = `Explore all ${liveGlobalTools.length} browser-local EXIM & dispatch calculators and zero-watermark document generators.`,
  nextStepCtaLabel = "All Global Tools",
  nextStepTo = paths.freeTools,
  guideSections,
  faqs,
  relatedLinks,
  children,
}: GlobalToolShellProps) {
  const toolbarExtra = (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface/80 px-3.5 py-2.5 text-xs">
      <div className="flex items-center gap-2 text-slate-600">
        <Globe2 size={14} className="text-sky-700" />
        <span className="font-semibold text-navy">Global Standards Mode</span>
        <span className="hidden sm:inline text-slate-500">· Zero login · Browser-local math</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {showUnitSystem ? (
          <div
            role="group"
            aria-label="Measurement unit system"
            className="inline-flex rounded-lg border border-border bg-white p-0.5"
          >
            <button
              type="button"
              aria-pressed={unitSystem === "metric"}
              onClick={() => onUnitSystemChange("metric")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                unitSystem === "metric"
                  ? "bg-navy text-white"
                  : "text-slate-600 hover:text-navy"
              }`}
            >
              {unitLabels.metric}
            </button>
            <button
              type="button"
              aria-pressed={unitSystem === "imperial"}
              onClick={() => onUnitSystemChange("imperial")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                unitSystem === "imperial"
                  ? "bg-navy text-white"
                  : "text-slate-600 hover:text-navy"
              }`}
            >
              {unitLabels.imperial}
            </button>
          </div>
        ) : null}

        {showCurrency && onCurrencyChange ? (
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Display currency (symbol only, no FX conversion)"
              className="inline-flex rounded-lg border border-border bg-white p-0.5"
            >
              {currencies.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => onCurrencyChange(code)}
                  className={`rounded-md px-2 py-1 font-semibold transition-colors ${
                    currency === code
                      ? "bg-sky-700 text-white"
                      : "text-slate-600 hover:text-navy"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-500">Symbol only (no FX conversion)</span>
          </div>
        ) : null}
      </div>
    </div>
  );

  return (
    <ToolPageLayout
      slug={slug}
      name={name}
      seoTitle={seoTitle}
      seoDescription={seoDescription}
      h1={h1}
      subtitle={subtitle}
      conversionText={nextStepText}
      conversionCtaLabel={nextStepCtaLabel}
      conversionCtaTo={nextStepTo}
      guideSections={guideSections}
      faqs={faqs}
      relatedLinks={relatedLinks}
      hubPath={paths.freeTools}
      hubLabel="Free Tools"
      catalog={liveGlobalTools}
      switcherLabels={globalToolSwitcherLabels}
      locale="en_US"
      toolbarExtra={toolbarExtra}
    >
      {children}
    </ToolPageLayout>
  );
}
