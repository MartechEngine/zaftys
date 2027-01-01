import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Pause, Play, Route, Truck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MonochromeSelect } from "@/components/ui/monochrome-select";
import { MarketingEyebrow, MarketingTile } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { homeOperatingModel } from "@/lib/constants";
import { paths } from "@/lib/site-paths";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export type FreightQuotePrefill = {
  origin?: string;
  destination?: string;
  bodyType?: string;
  mode?: "spot" | "contract";
};

const QUICK_BODY_OPTIONS = [
  "20ft / 40ft Port Container",
  "32ft Container (SXL / MXL)",
  "40ft Flatbed / Trailer (Steel / Coils)",
  "Open Body / High-Side (10W - 18W)",
  "Tipper / Bulker (Mining / Cement)",
  "LCV (Regional / Feeder)",
] as const;

const GUARANTEES = [
  "Rate-Locked Indent",
  "5-Rule Gate Verified",
  "Zero-Login GPS Link",
] as const;

const pillarIcons: Record<(typeof homeOperatingModel)[number]["id"], LucideIcon> = {
  fleet: Truck,
  contract: Route,
  network: Users,
};

export function HomeOperatingModelSection({
  onOpenFreightQuote,
}: {
  onOpenFreightQuote?: (prefill?: FreightQuotePrefill) => void;
}) {
  const { operatingModel } = homeCopy;
  const verticals = operatingModel.verticals;

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const tabRailRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [quickOrigin, setQuickOrigin] = useState("");
  const [quickDest, setQuickDest] = useState("");
  const [quickBody, setQuickBody] = useState<string>(QUICK_BODY_OPTIONS[0]);

  useEffect(() => {
    const rail = tabRailRef.current;
    const btn = tabBtnRefs.current[activeIndex];
    if (!rail || !btn) return;
    if (rail.scrollWidth <= rail.clientWidth) return;
    const targetLeft = btn.offsetLeft - (rail.clientWidth - btn.clientWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior:
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
    });
  }, [activeIndex]);

  const active = verticals[activeIndex];

  useEffect(() => {
    if (!autoPlay || isPausedByHover) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % verticals.length;
        setQuickBody(verticals[next].defaultBodyType);
        return next;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPlay, isPausedByHover, verticals]);

  function handleSelectVertical(idx: number) {
    setActiveIndex(idx);
    setQuickBody(verticals[idx].defaultBodyType);
    setAutoPlay(false);
  }

  function handleQuickSubmit(e: FormEvent) {
    e.preventDefault();
    onOpenFreightQuote?.({
      origin: quickOrigin.trim() || active.defaultOrigin,
      destination: quickDest.trim() || active.defaultDestination,
      bodyType: quickBody,
      mode: "spot",
    });
  }

  return (
    <section
      id="operating-model"
      aria-labelledby="operating-model-heading"
      className="section-band-wide bg-surface"
    >
      <div className="section-band-inner-wide">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <MarketingEyebrow>{operatingModel.eyebrow}</MarketingEyebrow>
          <h2
            id="operating-model-heading"
            className="font-heading text-3xl font-bold text-navy md:text-4xl md:leading-tight"
          >
            {operatingModel.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {operatingModel.lead}
          </p>
        </div>

        {/* 5-Vertical Corridor & Equipment Switcher */}
        <div
          className="mb-10 rounded-xl border border-border bg-white p-5 shadow-sm sm:p-7"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onFocusCapture={() => setIsPausedByHover(true)}
          onBlurCapture={() => setIsPausedByHover(false)}
        >
          <div className="mb-6 rounded-xl border border-border bg-surface p-2 sm:p-1.5">
            {/* Mobile-only compact header: progress indicator + Auto/Pause toggle */}
            <div className="mb-2 flex items-center justify-between px-1 md:hidden">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Corridor {activeIndex + 1} / {verticals.length}
              </span>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? "Pause corridor auto-rotation" : "Resume corridor auto-rotation"}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-navy/80 transition-colors hover:border-primary/40 hover:text-navy"
              >
                {autoPlay ? <Pause size={11} /> : <Play size={11} />}
                {autoPlay ? "Auto" : "Paused"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div
                ref={tabRailRef}
                role="tablist"
                aria-label="Freight corridor verticals"
                className="flex flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:justify-center md:overflow-visible md:pb-0"
              >
                {verticals.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        tabBtnRefs.current[idx] = el;
                      }}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => handleSelectVertical(idx)}
                      className={cn(
                        "min-h-[38px] shrink-0 snap-center whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:min-h-0",
                        selected
                          ? "bg-accent text-white shadow-sm"
                          : "bg-white/70 text-navy/80 hover:bg-white hover:text-navy md:bg-transparent",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? "Pause corridor auto-rotation" : "Resume corridor auto-rotation"}
                className="hidden shrink-0 items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-navy/80 transition-colors hover:border-primary/40 hover:text-navy md:inline-flex"
              >
                {autoPlay ? <Pause size={11} /> : <Play size={11} />}
                {autoPlay ? "Auto" : "Paused"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
                  <Truck size={15} className="text-accent" />
                  {active.label}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {active.sampleLane}
                </span>
              </div>

              <dl className="divide-y divide-border border-y border-border">
                {active.specs.map((row) => (
                  <div key={row.key} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-bold text-navy sm:col-span-4">{row.key}</dt>
                    <dd className="text-xs leading-relaxed text-muted-foreground sm:col-span-8">
                      {row.val}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="accent"
                  className="font-semibold"
                  onClick={() =>
                    onOpenFreightQuote?.({
                      origin: active.defaultOrigin,
                      destination: active.defaultDestination,
                      bodyType: active.defaultBodyType,
                      mode: "spot",
                    })
                  }
                >
                  Book {active.label} <ArrowRight className="ml-1.5" size={15} />
                </Button>
                <Button asChild variant="outline-brand" className="font-semibold">
                  <Link to={paths.logistics.corridors}>
                    Explore 40 Corridors <ArrowRight className="ml-1.5" size={15} />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-navy shadow-md lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  key={active.image}
                  src={active.image}
                  alt={active.imageAlt}
                  width={1280}
                  height={720}
                  className="block h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
                    Active Corridor · {active.sampleLane}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-navy sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {GUARANTEES.map((g) => (
                  <div key={g} className="flex items-center gap-2 px-3.5 py-2.5 text-[11px] font-medium text-white">
                    <CheckCircle2 size={13} className="shrink-0 text-emerald-400" />
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inline Quick-Quote Bar */}
          <form
            onSubmit={handleQuickSubmit}
            aria-label="Quick freight quote bar"
            className="mt-7 rounded-xl border border-border bg-surface p-4"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
              <div className="md:col-span-3">
                <label
                  htmlFor="quick-origin"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-navy"
                >
                  Origin City / Port
                </label>
                <Input
                  id="quick-origin"
                  value={quickOrigin}
                  onChange={(e) => setQuickOrigin(e.target.value)}
                  placeholder={active.defaultOrigin}
                  className="bg-white"
                />
              </div>
              <div className="md:col-span-3">
                <label
                  htmlFor="quick-dest"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-navy"
                >
                  Destination City / ICD
                </label>
                <Input
                  id="quick-dest"
                  value={quickDest}
                  onChange={(e) => setQuickDest(e.target.value)}
                  placeholder={active.defaultDestination}
                  className="bg-white"
                />
              </div>
              <div className="md:col-span-3">
                <label
                  htmlFor="quick-body"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-navy"
                >
                  Truck / Container Type
                </label>
                <MonochromeSelect
                  id="quick-body"
                  value={quickBody}
                  options={QUICK_BODY_OPTIONS}
                  onChange={setQuickBody}
                />
              </div>
              <div className="md:col-span-3">
                <Button type="submit" variant="accent" className="h-10 w-full font-semibold">
                  Get Truck &amp; Quote <ArrowRight className="ml-1.5" size={14} />
                </Button>
              </div>
            </div>
          </form>
        </div>

        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {operatingModel.flowLabel}
        </p>

        <ol className="mb-10 grid list-none grid-cols-1 gap-4 p-0 m-0 md:grid-cols-3">
          {homeOperatingModel.map((item) => {
            const Icon = pillarIcons[item.id];
            return (
              <li key={item.id} className="flex">
                <Link to={item.link} className="group flex flex-1 flex-col">
                  <MarketingTile className="h-full transition-colors group-hover:border-primary/40">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-heading text-xs font-bold tracking-[0.2em] text-accent">
                        {item.step}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-white text-primary">
                        <Icon size={22} />
                      </div>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                    <span className="mt-6 inline-flex items-center text-sm font-semibold text-primary">
                      Learn more
                      <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </MarketingTile>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto max-w-3xl rounded-xl border border-border bg-white px-6 py-5 text-center">
          <p className="mb-1 text-sm text-muted-foreground">{operatingModel.supporting}</p>
          <p className="text-sm font-medium text-navy">{operatingModel.tagline}</p>
        </div>
      </div>
    </section>
  );
}
