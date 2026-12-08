import { Link } from "react-router-dom";
import { ArrowRight, MapPinned, Route, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { HeroEmailButton } from "@/components/HeroEmailButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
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
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import {
  breadcrumbSchema,
  corridorsHubCollectionSchema,
  logisticsServiceSchema,
  organizationSchema,
} from "@/lib/schema";
import heroServices from "@/assets/hero-services.webp";

const CorridorsHub = () => {
  const copy = corridorsHubCopy;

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
        description={copy.lead}
        imageSrc={heroServices}
        imageAlt={copy.imageAlt}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <HeroEmailButton
            label={corridorQuote.label}
            subject={corridorQuote.subject}
            body={corridorQuote.body}
          />
          <WhatsAppButton label="Chat on WhatsApp" placement="corridors-hub-hero" />
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.logistics.hub}>
              All logistics
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      {/* National Tech vs 7-State Owned Fleet Positioning Strip */}
      <section className="border-b border-border bg-navy py-8 text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                Pan-India National Tech
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold">
                ZAFTYS TMS (₹2,999/mo) &amp; TranZfort (0% Commission) — All Over India
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                Built for transport offices, fleets, brokers, and shippers across every state and transport nagar in India — with offline NAN-C and 20 free loads/day on TranZfort.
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
                <strong className="text-white">{ownedFleetStates.join(", ")}</strong> — plus up/down container movements from{" "}
                <strong className="text-white">Mundra Port</strong> and{" "}
                <strong className="text-white">JNPT</strong> to all over India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Own-Truck Up/Down Routes Matrix */}
      <section aria-labelledby="own-routes-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              Tier 1 · Where ZAFTYS Deploys Own Trucks
            </p>
            <h2 id="own-routes-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Owned-Fleet Up &amp; Down Corridors (All In-Between Cities Covered)
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground">
              Direct company-operated trucks across Maharashtra, Gujarat, Andhra Pradesh, Telangana, Karnataka, MP, and Chhattisgarh — plus all-India EXIM containers from Mundra &amp; JNPT.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
            {ownTruckRoutesMatrix.map((item, idx) => (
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
        </div>
      </section>

      {/* Tier 2: High-Value National Corridors Covered by 0%-Commission TranZfort Network */}
      <section aria-labelledby="tranzfort-routes-heading" className="border-b border-border bg-white">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-accent">
              Tier 2 · Covered by TranZfort Network (0% Commission)
            </p>
            <h2 id="tranzfort-routes-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              High-Value Pan-India Corridors on TranZfort
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground">
              Need trucks outside our 7 owned-fleet states or surge capacity on national industrial highways? Post up to 20 loads/day for free (2–30 day validity) directly on the 0%-commission TranZfort marketplace.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            {tranzfortNetworkRoutes.map((item) => (
              <article
                key={item.route}
                className="flex flex-col justify-between rounded-xl border border-border bg-slate-50/80 p-5 transition-all hover:border-primary/35 hover:bg-white hover:shadow-sm"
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
                  <Link
                    to={`${paths.contact}?intent=quote`}
                    className="text-xs font-semibold text-muted-foreground hover:text-navy hover:underline"
                  >
                    Or quote managed 3PL →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white md:flex-row">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                0% Commission · 20 Free Loads/Day · 2–30 Day Validity
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold">
                Shipping on any Indian corridor today?
              </h3>
              <p className="mt-1 text-xs text-gray-300">
                Stop losing 10–24% to hidden broker margins — post directly to verified truckers on TranZfort Android.
              </p>
            </div>
            <div className="shrink-0">
              <TranZfortAppCta label="Post a Free Load" placement="corridors-tranzfort-band" showArrow />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="areas-heading"
        className="border-b border-border bg-white"
      >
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
            <div className="border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <MapPinned size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Cities & districts</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {gbpServiceCities.map((city) => (
                  <li
                    key={city}
                    className="border border-border bg-white px-3 py-1.5 text-sm text-navy"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Route size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">States</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {gbpServiceStates.map((state) => (
                  <li
                    key={state}
                    className="border border-border bg-white px-3 py-1.5 text-sm text-navy"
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

      <section
        aria-labelledby="honesty-heading"
        className="border-b border-border bg-surface"
      >
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              {copy.honestyEyebrow}
            </p>
            <h2 id="honesty-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              {copy.honestyH2}
            </h2>
            <p className="mt-3 text-muted-foreground">{copy.honestyLead}</p>
          </div>
          <ul className="mx-auto grid max-w-5xl list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
            {copy.honestyPoints.map((point) => (
              <li key={point.title} className="border border-border bg-white p-6">
                <div className="mb-3 text-primary">
                  <Truck size={22} />
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold text-navy">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
              {copy.indexH2}
            </h2>
            <p className="mt-3 text-muted-foreground">{copy.indexLead}</p>
          </div>
          <ul className="mx-auto grid max-w-5xl list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {corridors.map((corridor) => (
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

      <section aria-labelledby="corridors-final-cta" className="final-cta-band">
        <div className="container mx-auto container-padding text-center">
          <h2 id="corridors-final-cta" className="mb-4 text-3xl font-heading font-bold md:text-4xl">
            {copy.ctaH2}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-300">{copy.ctaLead}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <WhatsAppButton label="WhatsApp the desk" placement="corridors-hub-footer" />
            <Button asChild size="lg" variant="on-dark-outline">
              <Link to={paths.contact}>
                Contact form
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorridorsHub;
