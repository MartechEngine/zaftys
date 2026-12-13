import { Card, CardContent } from "@/components/ui/card";
import {
  Network,
  Smartphone,
  Mic,
  Shield,
  Route,
  Users,
  CheckCircle2,
  X,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { CTAGroup } from "@/components/CTAGroup";
import { networkHighlights, WHATSAPP_POST_LOAD_MESSAGE } from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import heroNetwork from "@/assets/hero-network.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { PageHero } from "@/components/PageHero";
import { pageHeroCopy } from "@/lib/page-hero-copy";
import { LazyTranZfortScreensCarousel } from "@/components/LazyTranZfortScreensCarousel";
import { paths } from "@/lib/site-paths";
import {
  breadcrumbSchema,
  organizationSchema,
  tranzfortSoftwareApplicationSchema,
} from "@/lib/schema";

const highlightMeta: Record<
  (typeof networkHighlights)[number]["title"],
  { icon: LucideIcon; link: string | null }
> = {
  "20 free loads/day (2–30 day validity)": { icon: Route, link: "#how-it-works" },
  "0% commission, zero hidden margins": { icon: Users, link: "#compare" },
  "In-app chat + embedded load cards": { icon: Smartphone, link: "#explore-app" },
  "Hindi & English voice (TTS)": { icon: Mic, link: "#explore-app" },
  "Verified truckers & LR/POD uploads": { icon: Shield, link: "/partner" },
  "Live One-Push from ZAFTYS TMS": { icon: Network, link: "#how-it-works" },
};

const pulseItems = [
  { label: "0% Commission", sublabel: "Zero hidden margins" },
  { label: "20 Loads / Day", sublabel: "Free daily quota" },
  { label: "2–30 Day Validity", sublabel: "Flexible load window" },
  { label: "Hindi & English TTS", sublabel: "Mid-range Android ready" },
];

const flowSteps = [
  { title: "Post up to 20 loads/day free (2–30 day validity)", desc: "Share origin, destination, and vehicle class, or push open loads straight from ZAFTYS TMS in one click." },
  { title: "Chat with embedded load cards", desc: "Review route estimates, negotiate rates inside in-app chat, and inspect trucker KYC/RC docs with zero hidden brokerage cuts." },
  { title: "Approve bookings directly", desc: "One-click booking approval with zero forced memberships and 0% commission." },
  { title: "Track stages & upload LR/POD", desc: "Upload LR and POD photos inside the app, with GST billing when trips run through ZAFTYS." },
];

const networkBenefits = [
  { title: "20 free loads/day (2–30 day validity)", desc: "Post up to 20 loads every day with 2 to 30-day validity. No listing fees, no search fees, and no forced memberships." },
  { title: "Free marketplace access", desc: "A free marketplace for suppliers and truckers: connect directly with counterparties and agree freight rates and payment conditions between yourselves." },
  { title: "In-app chat + load card preview", desc: "Route, weight, and rate details stay pinned inside chat, no scattered WhatsApp screenshots." },
  { title: "Verified truckers & LR/POD uploads", desc: "RC, KYC document review, booking approvals, and LR/POD photo proofs inside the app." },
  { title: "Live One-Push from ZAFTYS TMS", desc: "Don't do data entry twice. Push open TMS loads straight to the free TranZfort marketplace in one click." },
  { title: "Built for mid-range Android + Hindi/English TTS", desc: "Lightweight highway UI with full Hindi and English text-to-speech support on everyday Android phones." },
];

const audienceCards = [
  {
    title: "For shippers",
    accent: "text-[#0E8C84]",
    bullets: [
      "Post a load once. See suggested trucks.",
      "Keep one commercial relationship when ZAFTYS is on the contract.",
      "Visibility through ZAFTYS TMS on trips we run.",
    ],
  },
  {
    title: "For truck owners",
    accent: "text-accent",
    bullets: [
      "Find commercial loads on corridors you already run.",
      "Onboarding checks RC and papers.",
      "Payments for ZAFTYS trips come through ZAFTYS.",
    ],
  },
];

function HighlightCard({
  item,
  Icon,
  link,
}: {
  item: (typeof networkHighlights)[number];
  Icon: LucideIcon;
  link: string | null;
}) {
  const isRoute = link?.startsWith("/");
  const card = (
    <Card className="h-full border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md">
      <CardContent className="p-6">
        <div className="mb-4 flex h-11 w-11 items-center justify-center border border-border bg-surface text-primary shadow-sm">
          <Icon size={22} />
        </div>
        <h3 className="text-base font-heading font-bold text-navy mb-2">{item.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
        {link && (
          <p className="text-xs text-accent font-semibold mt-4">{isRoute ? "Learn more →" : "See demo →"}</p>
        )}
      </CardContent>
    </Card>
  );

  if (!link) {
    return <div className="h-full">{card}</div>;
  }

  const className =
    "block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

  if (isRoute) {
    return (
      <Link to={link} className={className}>
        {card}
      </Link>
    );
  }

  return (
    <a href={link} className={className}>
      {card}
    </a>
  );
}

const NetworkPage = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.network.title}
        description={pageSeo.network.description}
        canonical={paths.network.tranzfort}
        image="/images/og/tranzfort.png"
        schema={[
          organizationSchema,
          tranzfortSoftwareApplicationSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Network", path: paths.network.hub },
            { name: "TranZfort", path: paths.network.tranzfort },
          ]),
        ]}
      />

      <PageHero
        badge={pageHeroCopy.network.badge}
        title={pageHeroCopy.network.h1}
        description={pageHeroCopy.network.lead}
        imageSrc={heroNetwork}
        imageAlt={pageHeroAlts.network}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <TranZfortAppCta label="Download TranZfort & Post for Free" placement="hero" showArrow />
          <WhatsAppButton
            label="Post a load"
            message={WHATSAPP_POST_LOAD_MESSAGE}
            placement="hero"
            intent="post_load"
          />
        </CTAGroup>
      </PageHero>

      {/* Trust pulse */}
      <section className="section-band bg-white">
        <div className="section-band-inner max-w-5xl">
          <div className="grid grid-cols-2 gap-6 border border-border bg-surface px-6 py-8 shadow-sm md:grid-cols-4 md:gap-8 md:px-10">
            {pulseItems.map((item) => (
              <div key={item.label} className="text-center">
                <div className="mb-1 font-heading text-base font-bold text-navy md:text-lg">{item.label}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground md:text-xs">
                  {item.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="explore-app" className="section-padding bg-white scroll-mt-28 pt-10 md:pt-12">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-navy">
              Post 20 Loads a Day Free. 2 to 30-Day Validity.
            </h2>
            <p className="text-muted-foreground">
              Built for mid-range Android phones. In-app chat, load card preview, booking approvals, and LR/POD uploads with full Hindi/English text-to-speech support.
            </p>
            <div className="mt-6 flex justify-center">
              <TranZfortAppCta label="Download TranZfort Free" placement="explore-app" variant="outline-brand" />
            </div>
          </div>
          <LazyTranZfortScreensCarousel surface="light" />
        </div>
      </section>

      <section id="how-it-works" className="section-padding bg-surface scroll-mt-28">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-navy">How TranZfort works</h2>
            <p className="text-muted-foreground">
              Post a load or find a truck. Matching is AI-powered. You still confirm the booking.
            </p>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden border border-border bg-white">
            <div className="p-6 md:p-8">
              <ol className="relative space-y-0">
                {flowSteps.map((step, index) => (
                  <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {index < flowSteps.length - 1 && (
                      <span
                        className="absolute left-[11px] top-7 bottom-0 w-px bg-border"
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[11px] font-bold text-accent ring-4 ring-white">
                      {index + 1}
                    </span>
                    <div className="pt-0.5 min-w-0">
                      <h3 className="text-sm font-heading font-bold text-navy">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mt-0.5">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-navy">
              0% Commission. No Listing Fees. No Forced Memberships.
            </h2>
            <p className="text-muted-foreground">
              TranZfort is a free freight marketplace for suppliers and truckers. Post loads, discover transport opportunities, connect with counterparties and coordinate bookings. Suppliers and truckers agree freight rates and payment conditions directly; ZAFTYS does not guarantee loads, bookings, payment or truck availability.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {networkBenefits.map((item) => (
              <Card key={item.title} className="border border-border/60 shadow-sm bg-surface h-full">
                <CardContent className="p-5">
                  <h3 className="font-heading font-bold text-navy mb-2 text-sm">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Audience  -  shipper + trucker only */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-navy">Built for both sides of the load</h2>
            <p className="text-muted-foreground">
              Shippers post. Truckers book.{" "}
              <a href="#explore-app" className="text-accent font-semibold hover:underline">
                See the app screens
              </a>
              . Existing ZAFTYS transport customers use the same app when they need a truck we do not have today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {audienceCards.map((card) => (
              <Card key={card.title} className="border border-border h-full bg-white">
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="text-lg font-heading font-bold text-navy mb-4">{card.title}</h3>
                  <ul className="space-y-3 flex-1">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className={`${card.accent} mt-0.5 shrink-0`} size={16} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why TranZfort */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-navy">Why TranZfort</h2>
            <p className="text-muted-foreground">
              Hindi and English on the road. Built for highway work, not city-only apps.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {networkHighlights.map((item) => {
              const meta = highlightMeta[item.title];
              return (
                <HighlightCard
                  key={item.title}
                  item={item}
                  Icon={meta.icon}
                  link={meta.link}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="section-padding bg-navy text-white scroll-mt-28">
        <div className="container mx-auto container-padding max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold mb-3">Calling five brokers vs TranZfort</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Separate rates and WhatsApp groups, or one marketplace next to our fleet and TMS.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-full border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="font-heading font-bold text-lg mb-5 flex items-center gap-2">
                <X className="text-red-400 shrink-0" size={20} /> Calling five brokers
              </h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex gap-2"><span className="text-red-400/80">·</span> Separate rates and separate WhatsApp groups</li>
                <li className="flex gap-2"><span className="text-red-400/80">·</span> You manage multiple transporters yourself</li>
                <li className="flex gap-2"><span className="text-red-400/80">·</span> No shared tracking or one GST invoice</li>
              </ul>
            </div>
            <div className="p-6 md:p-8 rounded-xl bg-accent/10 border border-accent/30 h-full">
              <h3 className="font-heading font-bold text-lg mb-5 flex items-center gap-2">
                <CheckCircle2 className="text-accent shrink-0" size={20} /> TranZfort plus ZAFTYS
              </h3>
              <ul className="space-y-3 text-gray-200 text-sm">
                <li className="flex gap-2"><span className="text-accent">·</span> 0% commission: post up to 20 loads/day free with 2 to 30-day validity</li>
                <li className="flex gap-2"><span className="text-accent">·</span> Own fleet if we have the truck</li>
                <li className="flex gap-2"><span className="text-accent">·</span> TMS on the trip we run</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="final-cta-band text-center">
        <div className="container mx-auto container-padding max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Post a load or find a truck</h2>
          <p className="text-lg text-gray-200 mb-8">
            Download TranZfort, or WhatsApp a load. Fleet owners can also{" "}
            <Link to="/partner" className="underline hover:text-white font-semibold">
              become a partner
            </Link>
            .
          </p>
          <CTAGroup>
            <TranZfortAppCta placement="cta" showArrow />
            <WhatsAppButton
              label="Post a load"
              message={WHATSAPP_POST_LOAD_MESSAGE}
              placement="cta"
              intent="post_load"
            />
          </CTAGroup>
          <p className="mt-8 text-sm text-gray-300">
            Also explore{" "}
            <Link to="/logistics" className="underline hover:text-white">logistics services</Link>
            {", "}
            <Link to="/zaftys-tms" className="underline hover:text-white">ZAFTYS TMS</Link>
            {", and "}
            <Link to="/contact" className="underline hover:text-white">contact ZAFTYS</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default NetworkPage;
