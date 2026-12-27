import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Anchor,
  ArrowRight,
  Building2,
  Factory,
  HelpCircle,
  MapPinned,
  Route,
  Search,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { HeroEmailButton } from "@/components/HeroEmailButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { LaneQuoteForm } from "@/components/logistics/LaneQuoteForm";
import {
  corridorQuote,
  corridorUrl,
  corridors,
  corridorsHubCopy,
  gbpServiceCities,
  gbpServiceStates,
  ownedFleetStates,
  ownTruckRoutesMatrix,
  tranzfortNetworkRoutes,
} from "@/lib/corridors-data";
import {
  corridorsHubFaqs,
  indianPortsDirectory,
  maharashtraDivisions,
  nationalIndustrialHubs,
} from "@/lib/corridors-directory-data";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import {
  breadcrumbSchema,
  corridorsHubCollectionSchema,
  faqPageSchema,
  logisticsServiceSchema,
  organizationSchema,
} from "@/lib/schema";
import heroServices from "@/assets/hero-services.webp";

type DirectoryTab = "ports" | "maharashtra" | "hubs" | "corridors";
type CorridorFilter = "all" | "ports" | "steel" | "mining" | "maharashtra" | "national";

const CorridorsHub = () => {
  const copy = corridorsHubCopy;
  const [activeTab, setActiveTab] = useState<DirectoryTab>("ports");
  const [corridorFilter, setCorridorFilter] = useState<CorridorFilter>("all");
  const [query, setQuery] = useState("");
  const [quoteOrigin, setQuoteOrigin] = useState("");
  const [quoteDest, setQuoteDest] = useState("");

  const filteredCorridorLeaves = useMemo(() => {
    if (corridorFilter === "all") return corridors;
    return corridors.filter((c) => {
      if (c.category) return c.category === corridorFilter;
      if (corridorFilter === "ports") {
        return /port|jnpt|mundra|haldia/i.test(c.slug);
      }
      if (corridorFilter === "steel") {
        return /bellary|raipur|hazira/i.test(c.slug);
      }
      if (corridorFilter === "maharashtra") {
        return /pune-nagpur/i.test(c.slug);
      }
      if (corridorFilter === "national") {
        return /delhi-ncr|kolkata|south-india/i.test(c.slug);
      }
      return false;
    });
  }, [corridorFilter]);

  const q = query.trim().toLowerCase();

  const filteredPorts = useMemo(() => {
    if (!q) return indianPortsDirectory;
    return indianPortsDirectory.filter((p) =>
      `${p.name} ${p.state} ${p.coast} ${p.cargo} ${p.inlandLinks} ${p.trucks}`.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredMaharashtra = useMemo(() => {
    if (!q) return maharashtraDivisions;
    return maharashtraDivisions.filter((m) =>
      `${m.division} ${m.majorHubs} ${m.midcsAndBelts} ${m.primaryCargo} ${m.corridors}`
        .toLowerCase()
        .includes(q)
    );
  }, [q]);

  const filteredHubs = useMemo(() => {
    if (!q) return nationalIndustrialHubs;
    return nationalIndustrialHubs.filter((h) =>
      `${h.name} ${h.state} ${h.tier} ${h.zone} ${h.cluster} ${h.cargo} ${h.highways}`
        .toLowerCase()
        .includes(q)
    );
  }, [q]);

  const filteredOwnRoutes = useMemo(() => {
    if (!q) return ownTruckRoutesMatrix;
    return ownTruckRoutesMatrix.filter((r) =>
      `${r.route} ${r.stops} ${r.cargo}`.toLowerCase().includes(q)
    );
  }, [q]);

  const handlePrefillQuote = (origin: string, destination = "") => {
    setQuoteOrigin(origin);
    setQuoteDest(destination);
    const el = document.getElementById("lane-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.corridors.title}
        description={pageSeo.corridors.description}
        canonical={paths.logistics.corridors}
        schema={[
          organizationSchema,
          logisticsServiceSchema,
          corridorsHubCollectionSchema(),
          faqPageSchema(corridorsHubFaqs.map((f) => ({ question: f.q, answer: f.a }))),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Logistics", path: paths.logistics.hub },
            { name: "Routes & Corridors", path: paths.logistics.corridors },
          ]),
        ]}
      />

      <PageHero
        badge={copy.badge}
        title={copy.h1}
        description="Pan-India FTL, container, and heavy freight across all 14 major Indian port clusters, all 6 Maharashtra divisions (36 districts & MIDCs), Tier-1 national hubs, and Tier-2/3 industrial belts. Owned fleet first across 7 core states, plus 0% commission TranZfort capacity nationwide."
        imageSrc={heroServices}
        imageAlt={copy.imageAlt}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button
            size="lg"
            variant="accent"
            onClick={() => handlePrefillQuote("")}
          >
            Get a Lane Quote
          </Button>
          <HeroEmailButton
            label={corridorQuote.label}
            subject={corridorQuote.subject}
            body={corridorQuote.body}
          />
          <WhatsAppButton label="Chat on WhatsApp" placement="corridors-hub-hero" />
        </CTAGroup>
      </PageHero>

      {/* National Tech vs 7-State Owned Fleet Positioning Strip */}
      <section className="border-b border-border bg-navy py-8 text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                Pan-India Coverage · 14 Ports · All 6 MH Divisions
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold">
                ZAFTYS TMS ($0 Solo · $79/mo Team) &amp; TranZfort (0% Commission)
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                Built for shippers, fleets, and brokers across every state and transport nagar in India, with offline NAN-C AI and 20 free loads/day on TranZfort.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild variant="accent" size="sm">
                  <Link to={paths.technology.tms}>Explore ZAFTYS TMS</Link>
                </Button>
                <Button asChild variant="on-dark-outline" size="sm">
                  <Link to={paths.network.tranzfort}>Explore TranZfort (0%)</Link>
                </Button>
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-cyan">
                Asset-Backed 3PL &amp; Contract Logistics
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold">
                Own Trucks Across 7 Core States + All-India Port Containers
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                Direct owned-fleet coverage across{" "}
                <strong className="text-white">{ownedFleetStates.join(", ")}</strong>, plus container movements from{" "}
                <strong className="text-white">Mundra, JNPT, Hazira, and Haldia</strong> to all over India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pan-India Ports, Entire Maharashtra & Hubs Directory */}
      <section
        id="national-directory"
        aria-labelledby="national-directory-heading"
        className="border-b border-border bg-white py-14 md:py-16"
      >
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              Interactive Pan-India Freight Directory
            </p>
            <h2
              id="national-directory-heading"
              className="font-heading text-2xl font-bold text-navy md:text-3xl"
            >
              All Major Indian Ports, Entire Maharashtra &amp; Industrial Hubs
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground">
              Search any port, city, MIDC, or state below and request an instant quote pre-filled for your exact lane.
            </p>
          </div>

          {/* Search & Tabs */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Freight directory views">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "ports"}
                onClick={() => setActiveTab("ports")}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "ports"
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-surface text-navy hover:border-primary/40"
                }`}
              >
                <Anchor size={13} /> All Indian Ports ({filteredPorts.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "maharashtra"}
                onClick={() => setActiveTab("maharashtra")}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "maharashtra"
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-surface text-navy hover:border-primary/40"
                }`}
              >
                <Building2 size={13} /> Entire Maharashtra ({filteredMaharashtra.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "hubs"}
                onClick={() => setActiveTab("hubs")}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "hubs"
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-surface text-navy hover:border-primary/40"
                }`}
              >
                <Factory size={13} /> Big &amp; Medium Hubs ({filteredHubs.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "corridors"}
                onClick={() => setActiveTab("corridors")}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === "corridors"
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-surface text-navy hover:border-primary/40"
                }`}
              >
                <Truck size={13} /> Own-Truck Corridors ({filteredOwnRoutes.length})
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city, port, MIDC, state..."
                aria-label="Search ports, Maharashtra MIDCs, and industrial hubs"
                className="h-10 pl-9 text-sm"
              />
            </div>
          </div>

          {/* Tab Panel: Ports */}
          {activeTab === "ports" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredPorts.map((port) => (
                <article
                  key={port.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface/70 p-5 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                        {port.coast} · {port.state}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          port.model === "Owned Fleet First" ? "text-emerald-700" : "text-slate-600"
                        }`}
                      >
                        {port.model === "Owned Fleet First" ? "Owned Fleet" : "3PL / TranZfort"}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-heading text-base font-bold text-navy">{port.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Inland Links:</strong> {port.inlandLinks}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Cargo:</strong> {port.cargo}
                    </p>
                    <p className="mt-1 text-xs font-medium text-navy/80">
                      <strong>Trailers:</strong> {port.trucks}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <button
                      type="button"
                      onClick={() => handlePrefillQuote(port.name)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                    >
                      Quote this port <ArrowRight size={12} />
                    </button>
                    {port.corridorSlug ? (
                      <Link
                        to={corridorUrl(port.corridorSlug)}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Corridor guide
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab Panel: Entire Maharashtra (6 Divisions) */}
          {activeTab === "maharashtra" && (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredMaharashtra.map((div) => (
                <article
                  key={div.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface/70 p-6 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                        Maharashtra Division
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Owned Fleet State
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-heading text-lg font-bold text-navy">{div.division}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Districts &amp; Cities:</strong> {div.majorHubs}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Key MIDCs &amp; Belts:</strong> {div.midcsAndBelts}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Primary Cargo:</strong> {div.primaryCargo}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-navy/80">
                      <strong>Typical Trucks:</strong> {div.trucks}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <button
                      type="button"
                      onClick={() => handlePrefillQuote(div.division)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                    >
                      Quote from this region <ArrowRight size={12} />
                    </button>
                    {div.corridorSlug ? (
                      <Link
                        to={corridorUrl(div.corridorSlug)}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        View corridor specs
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab Panel: Big & Medium Industrial Hubs */}
          {activeTab === "hubs" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredHubs.map((hub) => (
                <article
                  key={hub.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface/70 p-5 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          hub.tier === "Tier-1 Big Hub"
                            ? "bg-navy text-white"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {hub.tier} · {hub.zone}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          hub.model === "Owned Fleet First" ? "text-emerald-700" : "text-slate-600"
                        }`}
                      >
                        {hub.model === "Owned Fleet First" ? "Owned Fleet" : "3PL / TranZfort"}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-heading text-base font-bold text-navy">{hub.name}</h3>
                    <p className="text-[11px] font-semibold text-muted-foreground">{hub.state}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Industrial Belts / ICDs:</strong> {hub.cluster}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">Cargo:</strong> {hub.cargo}
                    </p>
                    <p className="mt-1 text-xs font-medium text-navy/80">
                      <strong>Highways:</strong> {hub.highways}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-border/70 pt-3">
                    <button
                      type="button"
                      onClick={() => handlePrefillQuote(hub.name)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                    >
                      Quote from {hub.name.split(",")[0]} <ArrowRight size={12} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab Panel: Own-Truck Up/Down Corridors */}
          {activeTab === "corridors" && (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredOwnRoutes.map((item, idx) => (
                <Link
                  key={item.route}
                  to={corridorUrl(item.slug)}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:border-primary/45 hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-primary to-accent"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                        <Truck size={11} /> {item.direction}
                      </span>
                      <span className="font-mono text-xs font-bold text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-navy group-hover:text-primary">
                      {item.route}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-navy/85">In-between cities:</strong> {item.stops}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-navy/80">
                      <strong>Primary Cargo:</strong> {item.cargo}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      Owned Fleet First
                    </span>
                    <span className="inline-flex items-center text-xs font-bold text-primary group-hover:text-accent">
                      Corridor Specs &amp; Quote <ArrowRight size={13} className="ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Empty state for search */}
          {q &&
            ((activeTab === "ports" && filteredPorts.length === 0) ||
              (activeTab === "maharashtra" && filteredMaharashtra.length === 0) ||
              (activeTab === "hubs" && filteredHubs.length === 0) ||
              (activeTab === "corridors" && filteredOwnRoutes.length === 0)) && (
              <div className="mt-6 rounded-xl border border-dashed border-border bg-surface p-8 text-center">
                <p className="text-sm font-semibold text-navy">
                  No direct match for &quot;{query}&quot; in this tab.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Check another tab above or send us your lane directly for an instant pan-India quote.
                </p>
                <Button
                  size="sm"
                  variant="accent"
                  className="mt-4"
                  onClick={() => handlePrefillQuote(query)}
                >
                  Quote {query} Lane
                </Button>
              </div>
            )}
        </div>
      </section>

      {/* Inline Lane Quote Form (Pre-filled from any card click above) */}
      <LaneQuoteForm
        id="lane-quote"
        defaultOrigin={quoteOrigin}
        defaultDestination={quoteDest}
        placement="corridors-hub"
      />

      {/* Tier 2: High-Value National Corridors Covered by 0%-Commission TranZfort Network */}
      <section aria-labelledby="tranzfort-routes-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-accent">
              Tier 2 · Covered by TranZfort Network (0% Commission)
            </p>
            <h2 id="tranzfort-routes-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              High-Value Pan-India Express Highways
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground">
              Need surge trucks outside our 7 owned-fleet states? Post up to 20 loads/day for free (2 to 30 day validity) directly on the 0% commission TranZfort marketplace.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            {tranzfortNetworkRoutes.map((item) => (
              <article
                key={item.route}
                className="flex flex-col justify-between rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/35 hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {item.zone}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      TranZfort · 0% Commission
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-base font-bold text-navy">{item.route}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-navy/85">Hubs:</strong> {item.hubs}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-navy/85">Primary Cargo:</strong> {item.cargo}
                  </p>
                  <p className="mt-1 text-xs font-medium text-navy/80">
                    <strong>Truck Classes:</strong> {item.trucks}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/70 pt-3">
                  <Link
                    to={paths.network.tranzfort}
                    className="inline-flex items-center text-xs font-bold text-primary hover:underline"
                  >
                    Post Free on TranZfort <ArrowRight size={13} className="ml-1" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handlePrefillQuote(item.route)}
                    className="text-xs font-semibold text-muted-foreground hover:text-navy hover:underline"
                  >
                    Or quote managed 3PL
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white md:flex-row">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                0% Commission · 20 Free Loads/Day · 2 to 30 Day Validity
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold">
                Shipping on any Indian corridor today?
              </h3>
              <p className="mt-1 text-xs text-gray-300">
                Eliminate broker commissions: post directly to verified truckers on TranZfort Android.
              </p>
            </div>
            <div className="shrink-0">
              <TranZfortAppCta label="Post a Free Load" placement="corridors-tranzfort-band" showArrow />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Corridor Guides Index (all 10 SEO leaf pages) */}
      <section
        id="corridors"
        aria-labelledby="corridors-index-heading"
        className="border-b border-border bg-white"
      >
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              {copy.indexEyebrow}
            </p>
            <h2
              id="corridors-index-heading"
              className="font-heading text-2xl font-bold text-navy md:text-3xl"
            >
              {corridors.length} Dedicated Pan-India Corridor &amp; Loading Belt Pages
            </h2>
            <p className="mt-3 text-muted-foreground">
              FTL-first and PTL-ready corridor guides covering Indian ports, steel coil belts, iron ore and coal mines, Maharashtra food/grain/fruit mandis, and national highways.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: "all", label: `All (${corridors.length})` },
                  { id: "ports", label: "Ports & EXIM" },
                  { id: "steel", label: "Steel Coils" },
                  { id: "mining", label: "Iron Ore & Coal" },
                  { id: "maharashtra", label: "Maharashtra Agri & MIDCs" },
                  { id: "national", label: "National Trunks" },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setCorridorFilter(pill.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    corridorFilter === pill.id
                      ? "border-navy bg-navy text-white"
                      : "border-border bg-surface text-navy hover:border-primary/40"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
          <ul className="mx-auto grid max-w-5xl list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {filteredCorridorLeaves.map((corridor) => (
              <li key={corridor.slug}>
                <Link
                  to={corridorUrl(corridor.slug)}
                  className="group flex h-full flex-col justify-between border border-border bg-surface p-6 transition-colors hover:border-primary/40"
                >
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
                      {corridor.badge}
                    </p>
                    <h3 className="mb-2 font-heading text-xl font-bold text-navy group-hover:text-primary">
                      {corridor.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{corridor.lead}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View corridor <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cities & States Index */}
      <section aria-labelledby="areas-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              {copy.areasEyebrow}
            </p>
            <h2 id="areas-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              {copy.areasH2}
            </h2>
            <p className="mt-3 text-muted-foreground">{copy.areasLead}</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="border border-border bg-white p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <MapPinned size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Key Cities &amp; Ports</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {gbpServiceCities.map((city) => (
                  <li
                    key={city}
                    className="border border-border bg-surface px-3 py-1.5 text-sm text-navy"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border bg-white p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Route size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Core States</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {gbpServiceStates.map((state) => (
                  <li
                    key={state}
                    className="border border-border bg-surface px-3 py-1.5 text-sm text-navy"
                  >
                    {state}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Plus pan-India industrial corridors via labeled TranZfort network capacity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs (matches FAQPage JSON-LD) */}
      <section aria-labelledby="corridors-faq-heading" className="border-b border-border bg-white">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              <HelpCircle size={14} /> Pan-India Freight FAQs
            </p>
            <h2 id="corridors-faq-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mx-auto max-w-4xl space-y-4">
            {corridorsHubFaqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-border bg-surface p-5 open:bg-white open:shadow-sm"
              >
                <summary className="cursor-pointer list-none font-heading text-base font-bold text-navy marker:content-none">
                  {faq.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="corridors-final-cta" className="final-cta-band">
        <div className="container mx-auto container-padding text-center">
          <h2 id="corridors-final-cta" className="mb-4 text-3xl font-heading font-bold md:text-4xl">
            {copy.ctaH2}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-300">{copy.ctaLead}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <WhatsAppButton label="WhatsApp the desk" placement="corridors-hub-footer" />
            <Button asChild size="lg" variant="on-dark-outline">
              <Link to={paths.contact}>Contact form</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorridorsHub;
