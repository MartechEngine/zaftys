import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Clock, Container, HelpCircle, MapPin, Radio, Route, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { FreightQuoteDrawer } from "@/components/marketing/FreightQuoteDesk";
import { LaneQuoteForm } from "@/components/logistics/LaneQuoteForm";
import {
  corridorBreadcrumbs,
  corridorQuote,
  corridorUrl,
  corridorWhatsAppMessage,
  getCorridor,
  type CorridorDef,
} from "@/lib/corridors-data";
import { paths } from "@/lib/site-paths";
import { whatsappUrl } from "@/lib/constants";
import {
  breadcrumbSchema,
  corridorServiceSchema,
  faqPageSchema,
  organizationSchema,
} from "@/lib/schema";

function corridorHeroImage(corridor: CorridorDef): string {
  const cat = corridor.category;
  if (cat === "ports") return "/images/corridors/corridor-ports.webp";
  if (cat === "steel") return "/images/corridors/corridor-steel.webp";
  if (cat === "mining") return "/images/corridors/corridor-mining.webp";
  if (cat === "agri") return "/images/corridors/corridor-agri.webp";
  if (cat === "trunks") return "/images/corridors/corridor-trunks.webp";
  const slug = corridor.slug.toLowerCase();
  if (/port|jnpt|mundra|haldia|hazira|dahej|kandla|pipavav|chennai|vizag|paradip/.test(slug)) {
    return "/images/corridors/corridor-ports.webp";
  }
  if (/steel|bellary|raipur|durg|jalna|jamshedpur|bokaro/.test(slug)) {
    return "/images/corridors/corridor-steel.webp";
  }
  if (/coal|ore|mining|cement|chandrapur/.test(slug)) {
    return "/images/corridors/corridor-mining.webp";
  }
  if (/agri|onion|grain|rice|chilli|basmati|nashik|marathwada/.test(slug)) {
    return "/images/corridors/corridor-agri.webp";
  }
  return "/images/corridors/corridor-trunks.webp";
}

function capacityLabel(model: CorridorDef["capacityModel"]): string {
  if (model === "own-first") return "Owned fleet first";
  if (model === "own-and-network") return "Own + labeled network";
  return "Network-heavy (labeled)";
}

function CorridorLeafBody({ corridor }: { corridor: CorridorDef }) {
  const related = corridor.relatedSlugs
    .map((slug) => getCorridor(slug))
    .filter((c): c is CorridorDef => Boolean(c));
  const waHref = whatsappUrl(corridorWhatsAppMessage(corridor));
  const faqs =
    corridor.faqs && corridor.faqs.length > 0
      ? corridor.faqs
      : [
          {
            q: `How does ZAFTYS operate ${corridor.shortName} freight capacity?`,
            a: corridor.capacityNote,
          },
          {
            q: `What is the typical transit time on ${corridor.shortName}?`,
            a: corridor.transit,
          },
          {
            q: `Which truck classes and cargo types run on ${corridor.shortName}?`,
            a: `Common fleet specs include ${corridor.fleet.slice(0, 3).join(", ")}. Typical cargo covers ${corridor.cargo.slice(0, 3).join(", ")}.`,
          },
        ];

  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={corridor.seoTitle}
        description={corridor.seoDescription}
        canonical={corridorUrl(corridor.slug)}
        schema={[
          organizationSchema,
          breadcrumbSchema(corridorBreadcrumbs(corridor)),
          corridorServiceSchema(corridor),
          faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />

      <PageHero
        size="compact"
        badge={corridor.badge}
        title={corridor.h1}
        description={corridor.lead}
        imageSrc={corridorHeroImage(corridor)}
        imageAlt={`${corridor.title} industrial FTL corridor - ZAFTYS`}
        prepend={
          <Link
            to={paths.logistics.corridors}
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
          >
            All routes & corridors
          </Link>
        }
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button type="button" size="lg" variant="accent" onClick={() => setQuoteOpen(true)}>
            Book Freight
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp this lane
            </a>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.contact}>
              Contact
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <FreightQuoteDrawer
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultOrigin={corridor.shortName}
      />

      <section className="border-b border-border bg-white">
        <div className="container mx-auto container-padding py-10 md:py-12">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3">
            <span className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary">
              {capacityLabel(corridor.capacityModel)}
            </span>
            <p className="text-sm text-muted-foreground">{corridor.capacityNote}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="lanes-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto max-w-4xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Lanes</p>
            <h2 id="lanes-heading" className="mb-6 font-heading text-2xl font-bold text-navy md:text-3xl">
              Origins, destinations, and named lanes
            </h2>
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-white p-5">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin size={18} />
                  <h3 className="font-heading font-bold text-navy">Origins / hubs</h3>
                </div>
                <p className="text-muted-foreground">{corridor.origins.join(", ")}</p>
              </div>
              <div className="rounded-xl border border-border bg-white p-5">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin size={18} />
                  <h3 className="font-heading font-bold text-navy">Destinations</h3>
                </div>
                <p className="text-muted-foreground">{corridor.destinations.join(", ")}</p>
              </div>
            </div>
            <ul className="grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
              {corridor.lanes.map((lane) => (
                <li
                  key={lane}
                  className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-navy"
                >
                  {lane}
                </li>
              ))}
            </ul>
            {(corridor.highways || (corridor.loadingPoints && corridor.loadingPoints.length > 0) || corridor.ptlNote) ? (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {corridor.loadingPoints && corridor.loadingPoints.length > 0 ? (
                  <div className="rounded-xl border border-border bg-white p-5">
                    <div className="mb-2 flex items-center gap-2 text-primary">
                      <MapPin size={17} />
                      <h3 className="font-heading text-base font-bold text-navy">Primary loading points</h3>
                    </div>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                      {corridor.loadingPoints.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="flex flex-col gap-4">
                  {corridor.highways ? (
                    <div className="rounded-xl border border-border bg-white p-5">
                      <div className="mb-2 flex items-center gap-2 text-primary">
                        <Route size={17} />
                        <h3 className="font-heading text-base font-bold text-navy">Key highways &amp; feeders</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{corridor.highways}</p>
                    </div>
                  ) : null}
                  {corridor.ptlNote ? (
                    <div className="rounded-xl border border-border bg-white p-5">
                      <div className="mb-2 flex items-center gap-2 text-primary">
                        <Truck size={17} />
                        <h3 className="font-heading text-base font-bold text-navy">FTL &amp; Part-Load (PTL) availability</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{corridor.ptlNote}</p>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="ops-heading" className="border-b border-border bg-white">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Operations</p>
            <h2 id="ops-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Transit, dispatch, cargo, and fleet
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Clock size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Transit timelines</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{corridor.transit}</p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Truck size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Dispatch schedule</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{corridor.dispatch}</p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Container size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Supported cargo</h3>
              </div>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                {corridor.cargo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Truck size={20} />
                <h3 className="font-heading text-lg font-bold text-navy">Fleet specifications</h3>
              </div>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                {corridor.fleet.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="tracking-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-14 md:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <Radio size={20} />
              <p className="text-sm font-semibold uppercase tracking-widest">Visibility</p>
            </div>
            <h2 id="tracking-heading" className="mb-4 font-heading text-2xl font-bold text-navy md:text-3xl">
              Digital dispatch and tracking
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">{corridor.tracking}</p>
            <ul className="mb-8 list-disc space-y-2 pl-5 text-muted-foreground">
              {corridor.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                  Contracted Freight Desk
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-navy">
                  Indent {corridor.shortName} with ZAFTYS
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Owned fleet first, labeled network overflow, GST billing, and live TMS tracking on every trip.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="accent">
                    <a href={waHref} target="_blank" rel="noopener noreferrer">
                      WhatsApp This Lane
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline-brand">
                    <Link to={paths.technology.tms}>ZAFTYS TMS</Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-xl border border-primary/25 bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                  0% Commission Marketplace
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-navy">
                  Need immediate capacity on {corridor.shortName}?
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Post up to 20 loads/day for free (2–30 day validity) on the TranZfort Marketplace and get zero-commission bids today.
                </p>
                <div className="mt-4">
                  <Button asChild size="sm" variant="outline-brand">
                    <Link to={paths.network.tranzfort}>
                      Post Free on TranZfort <ArrowRight className="ml-1.5" size={14} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="related-corridors-heading" className="border-b border-border bg-white">
          <div className="container mx-auto container-padding py-12 md:py-16">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                Related corridors
              </p>
              <h2
                id="related-corridors-heading"
                className="font-heading text-2xl font-bold text-navy md:text-3xl"
              >
                Other lanes on this desk
              </h2>
            </div>
            <ul className="mx-auto grid max-w-4xl list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={corridorUrl(item.slug)}
                    className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-primary/40"
                  >
                    <span className="font-heading font-bold text-navy group-hover:text-primary">
                      {item.shortName}
                    </span>
                    <ArrowRight className="shrink-0 text-muted-foreground group-hover:text-primary" size={16} />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={paths.logistics.corridors}
                  className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-primary/40"
                >
                  <span className="font-heading font-bold text-navy group-hover:text-primary">
                    All routes & corridors
                  </span>
                  <ArrowRight className="shrink-0 text-muted-foreground group-hover:text-primary" size={16} />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section aria-labelledby="corridor-faq-heading" className="border-b border-border bg-surface">
          <div className="container mx-auto container-padding py-12 md:py-16">
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                <HelpCircle size={14} /> Corridor FAQs
              </p>
              <h2 id="corridor-faq-heading" className="font-heading text-2xl font-bold text-navy md:text-3xl">
                Frequently asked questions
              </h2>
            </div>
            <div className="mx-auto max-w-4xl space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-border bg-white p-5 open:shadow-sm"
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
      ) : null}

      <LaneQuoteForm
        id="corridor-lane-quote"
        heading={`Get a Quote for ${corridor.shortName}`}
        subheading="Pre-filled with this corridor's hubs. Send your truck class and tonnage directly on WhatsApp or email."
        defaultOrigin={corridor.origins[0] ?? ""}
        defaultDestination={corridor.destinations[0] ?? ""}
        placement={`corridor-leaf-${corridor.slug}`}
      />

      <section aria-labelledby="corridor-final-cta" className="final-cta-band">
        <div className="container mx-auto container-padding text-center">
          <h2 id="corridor-final-cta" className="mb-4 text-3xl font-heading font-bold md:text-4xl">
            Ready to indent this corridor?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-300">
            Pan-India dispatch desk on WhatsApp or email. We confirm Owned Fleet vs TranZfort Network before allotment.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                WhatsApp quote
              </a>
            </Button>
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
}

export default function CorridorLeaf() {
  const { slug } = useParams<{ slug: string }>();
  const corridor = slug ? getCorridor(slug) : undefined;
  if (!corridor) {
    return <Navigate to={paths.logistics.corridors} replace />;
  }
  return <CorridorLeafBody corridor={corridor} />;
}
