import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SpotlightDarkCard } from "@/components/ui/spotlight-card";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Mic,
  Network,
  Route,
  Shield,
  Smartphone,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { CTAGroup } from "@/components/CTAGroup";
import { externalLinks, WHATSAPP_POST_LOAD_MESSAGE } from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import heroNetwork from "@/assets/hero-network.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { PageHero } from "@/components/PageHero";
import { LazyTranZfortScreensCarousel } from "@/components/LazyTranZfortScreensCarousel";
import { paths } from "@/lib/site-paths";
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  tranzfortSoftwareApplicationSchema,
} from "@/lib/schema";

const kpiTiles = [
  { label: "0.00% Commission", sublabel: "Locked at database level" },
  { label: "20 Free Loads / Day", sublabel: "2 to 30-day validity" },
  { label: "Free Driver Hiring", sublabel: "No truck or RC needed" },
  { label: "4 GB+ Android Ready", sublabel: "Hindi & English TTS" },
] as const;

const hiringSteps = [
  {
    step: "01",
    title: "Verified fleet posts (< 45s)",
    desc: "Post vehicle class, salary, route scope & perks from ZAFTYS TMS (/network/jobs, live today) or TranZfort App (rolling out in v2.2).",
  },
  {
    step: "02",
    title: "Driver applies in 1 tap",
    desc: "No truck or RC verification required. Drivers fill a 10-second Driver Card once and apply free, with optional private DL photo.",
  },
  {
    step: "03",
    title: "Screen DL, call & decide",
    desc: "Verified employers filter by availability, HMV & DL expiry pill (5-min private signed link), call directly, and shortlist or hire.",
  },
  {
    step: "04",
    title: "1-click + Add to TMS Fleet",
    desc: "Inside ZAFTYS TMS, click '+ Add to TMS Fleet' on a hired driver to create their fleet record immediately.",
  },
] as const;

const consolidatedPillars = [
  {
    icon: Users,
    title: "0.00% Commission Forever",
    desc: "No listing fees, no brokerage cuts, and no forced memberships. Permanently enforced at the database layer.",
  },
  {
    icon: Route,
    title: "20 Free Loads / Day (2–30d)",
    desc: "Post up to 20 commercial loads daily with flexible 2 to 30-day validity windows so stale posts auto-expire.",
  },
  {
    icon: UserCheck,
    title: "100% Free Driver Hiring",
    desc: "Drivers apply free without owning a truck. Verified suppliers post jobs from ZAFTYS TMS today or the app in v2.2.",
  },
  {
    icon: Smartphone,
    title: "In-App Chat + Load Cards",
    desc: "Route, weight, and rate details stay pinned inside chat, no lost WhatsApp screenshots or misquoted freight.",
  },
  {
    icon: Network,
    title: "1-Push TMS Super Loads",
    desc: "Zero double data entry: push aging or overflow indents straight from ZAFTYS TMS to TranZfort in one click.",
  },
  {
    icon: Shield,
    title: "Verified KYC/RC & Scam Shield",
    desc: "Verified employer posting, zero public employer phone on job feeds, and 1-tap Report Job auto-pause at 3 reports.",
  },
] as const;

const audienceSplits = [
  {
    title: "Shippers & Suppliers",
    accent: "text-primary",
    bullets: [
      "Post 20 loads/day free or trigger 1-push Super Loads from ZAFTYS TMS.",
      "Negotiate directly inside chat with pinned load cards and KYC/RC review.",
      "Post driver vacancies from TMS (/network/jobs) and hire verified drivers.",
    ],
  },
  {
    title: "Fleet Owners & Truckers",
    accent: "text-accent",
    bullets: [
      "Find direct commercial return loads (khali gaadi) at 0% commission.",
      "Hire drivers for your own trucks with private DL & availability filtering.",
      "Upload LR/POD proofs in-app and run billing cleanly via ZAFTYS.",
    ],
  },
  {
    title: "Commercial Drivers",
    accent: "text-accent",
    bullets: [
      "100% free signup, no truck or RC verification required to browse jobs.",
      "Build a 10-second Driver Card once and apply in 1 tap (EN/HI + TTS).",
      "Private DL photo shared only with verified employers you apply to.",
    ],
  },
] as const;

const compareRows = [
  {
    dimension: "Broker Commission",
    legacy: "Layered 5–10% cuts per trip",
    tranzfort: "0.00% commission (DB-locked)",
  },
  {
    dimension: "Driver Hiring",
    legacy: "Unverified WhatsApp forwards & agents",
    tranzfort: "Free verified job feed + private DL + 1-click TMS onboarding",
  },
  {
    dimension: "Load Post Freshness",
    legacy: "Stale messages & duplicate calls",
    tranzfort: "20 free loads/day with 2–30 day auto-expiry",
  },
  {
    dimension: "TMS & Fleet Handoff",
    legacy: "Manual re-typing into Excel / bilty books",
    tranzfort: "1-push Super Load overflow & direct '+ Add to TMS Fleet'",
  },
  {
    dimension: "Low-Signal Highways",
    legacy: "Heavy apps stall without strong 4G/5G",
    tranzfort: "Lightweight 4 GB+ Android UI, Hindi/English TTS & NAN-C Edge",
  },
] as const;

const tranzfortFaqs = [
  {
    question: "Is TranZfort really 0% commission with no hidden memberships?",
    answer:
      "Yes. TranZfort charges 0.00% commission on booked loads (locked at the database level) and lets suppliers post up to 20 loads per day free with 2 to 30-day validity. Counterparties agree freight rates and payment terms directly.",
  },
  {
    question: "How does free truck driver hiring work on TranZfort?",
    answer:
      "Commercial drivers sign up 100% free with no truck or RC verification required, create a 10-second Driver Card (mobile, city, experience, truck classes, HMV flag, availability, and optional private Driving Licence photo), and apply in 1 tap. Verified suppliers and fleet owners post vacancies in under 45 seconds from ZAFTYS TMS (live today at app.zaftys.com/network/jobs) or the TranZfort Android app (rolling out in v2.2).",
  },
  {
    question: "Is a driver's Driving Licence photo visible publicly?",
    answer:
      "No. Optional DL photos are stored in a private bucket and can only be viewed by the verified employer you apply to via a 5-minute signed link. Employer phone numbers are also hidden from the public job feed.",
  },
  {
    question: "Which truck classes can drivers apply for?",
    answer:
      "Job listings cover LCV / Pickup, 6W / 10W, 12W / 14W, Trailer / 16W+, Container, and Tanker / Tipper across Local, Regional, and All-India routes, with optional Food/Bhatta and Stay filters plus a 250 km nearby fallback.",
  },
  {
    question: "How does TranZfort connect to ZAFTYS TMS?",
    answer:
      "Verified suppliers link their TranZfort account directly to ZAFTYS TMS to push open indents as Super Loads in one click, manage bids and bookings inside the TMS Action Inbox, and onboard hired drivers to their TMS fleet with one click ('+ Add to TMS Fleet').",
  },
  {
    question: "Does TranZfort support Hindi and affordable Android phones?",
    answer:
      "Yes. TranZfort is built for mid-range 4 GB+ Android smartphones with full English and Hindi labels, text-to-speech (TTS) read-aloud, and lightweight offline-friendly workflows.",
  },
] as const;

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
          faqSchema(tranzfortFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Network", path: paths.network.hub },
            { name: "TranZfort", path: paths.network.tranzfort },
          ]),
        ]}
      />

      {/* Section 1: Hero */}
      <PageHero
        badge="TranZfort Free Truck Load Booking App · 0% Commission · $0 Monthly Charges"
        title="0% Commission Truck Load App & Free Commercial Driver Hiring."
        description="India's free truck load booking and return-load app: post 20 FTL loads/day free (2-30 day validity), book direct return loads with 0% broker commission and $0 monthly fees, or hire commercial truck drivers free."
        imageSrc={heroNetwork}
        imageAlt={pageHeroAlts.network}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <TranZfortAppCta placement="network-hero" variant="accent" />
          <WhatsAppButton
            label="Post a Load"
            message={WHATSAPP_POST_LOAD_MESSAGE}
            placement="network-hero"
            intent="post-load"
          />
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.login}>
              Open Hiring Desk (TMS) <ArrowRight className="ml-2" size={16} />
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      {/* 4-Tile KPI Strip */}
      <section className="border-b border-border bg-white py-6">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {kpiTiles.map((k) => (
              <div key={k.label} className="rounded-xl border border-border bg-surface/60 px-4 py-3 text-center">
                <p className="font-heading text-lg font-bold text-navy">{k.label}</p>
                <p className="text-xs text-muted-foreground">{k.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated Free Driver Hiring Section */}
      <section id="driver-hiring" className="section-padding scroll-mt-24 bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              New · Free Commercial Driver Hiring
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-4xl">
              How does free truck driver hiring work on TranZfort?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy/85">
              Commercial drivers in India sign up 100% free on TranZfort with no truck or RC verification required, create a 10-second Driver Card (city, experience, truck class, HMV status, and optional private Driving Licence photo that only goes to the applied job owner), and apply in one tap. Verified suppliers and fleet owners post vacancies in under 45 seconds from ZAFTYS TMS (live today) or the TranZfort app (rolling out in v2.2), inspect DL expiry via 5-minute private signed links, call directly, and onboard hired drivers to their TMS fleet in one click.
            </p>
            <div className="mt-4">
              <Link
                to={paths.network.driverJobs}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Explore Heavy Truck, Container &amp; Trailer Driver Jobs by Corridor <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-md">
            <video
              src="/media/driver-hiring-banner.mp4"
              poster="/images/banners/driver-hiring-banner-poster.webp"
              width={1280}
              height={720}
              className="block aspect-video h-auto w-full"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="TranZfort free load matching and commercial driver hiring mobile demo"
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card className="border-2 border-accent/35 bg-white shadow-sm">
              <CardContent className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  For Drivers · 100% Free
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                  No truck? Still earn. Apply in 1 tap.
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-navy/85">
                  {[
                    "Zero signup fee, zero commission, no RC or truck ownership required.",
                    "10-second Driver Card: mobile, base city, experience (<1 to 5+ yrs), truck classes & HMV status.",
                    "Optional private DL upload, visible only to the verified employer you apply to (5-min signed link).",
                    "English & Hindi UI, TTS read-aloud on job cards, and 250 km nearby job fallback.",
                    "Verified-only employers + 1-tap Report Job (auto-pauses any listing at 3 reports).",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-navy/20 bg-surface">
              <CardContent className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  For Suppliers &amp; Fleet Owners
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                  Post from ZAFTYS TMS (live) or TranZfort App (v2.2).
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-navy/85">
                  {[
                    "Single inbox across App and TMS desktop (app.zaftys.com/network/jobs is live today).",
                    "Your phone number is never exposed publicly, you choose whom to call.",
                    "Screen by availability (Immediate / 7d / 15d), HMV badge, experience & DL expiry pill.",
                    "Direct Copy/Call, Shortlist, Mark Hired, or Reject with filled-vacancy close prompt.",
                    "1-click '+ Add to TMS Fleet' creates the driver record inside ZAFTYS TMS instantly.",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s) => (
              <div key={s.step} className="rounded-xl border border-border bg-white p-5">
                <span className="font-heading text-xs font-bold tracking-[0.18em] text-accent">
                  {s.step}
                </span>
                <h3 className="mt-1 font-heading text-sm font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="accent" size="lg" className="font-semibold">
              <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                Hire Drivers via TMS ($0 Solo) <ArrowRight className="ml-2" size={16} />
              </a>
            </Button>
            <Button asChild variant="outline-brand" size="lg" className="font-semibold">
              <a href={externalLinks.tranzfortPlayStore} target="_blank" rel="noopener noreferrer">
                Find Driver Jobs on TranZfort (Play Store)
              </a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            0% commission and $0 monthly charges for Suppliers, Truckers, and Drivers. Driver Hiring database and ZAFTYS TMS web desk (app.zaftys.com/network/jobs) are live today. In-app mobile hiring screens are staged for TranZfort Android v2.2.
          </p>
        </div>
      </section>

      {/* Section 3: Meet NAN-C Edge (Mobile) */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent-light">
                NAN-C Edge (Mobile) · Live in TranZfort Android
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold md:text-3xl">
                Lightweight Logistics AI Running Live on 4 GB+ Android Phones
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                NAN-C Edge is live today inside TranZfort on Google Play (v2.1.0+). It is the compact mobile tier of ZAFTYS&apos;s proprietary Neural Agentic Network for Cargo, keeping load posting, rate matching, bid guidance, and Hindi/English voice assistance responsive in low-signal highway corridors with zero subscription fees.
              </p>
              <div className="mt-6">
                <Button asChild variant="on-dark-outline">
                  <Link to={paths.nanC}>
                    Explore 3-Tier NAN-C Architecture <ArrowRight className="ml-2" size={16} />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Cpu, label: "4 GB+ RAM", sub: "Mobile-only NAN-C Edge" },
                { icon: Mic, label: "EN / HI TTS", sub: "Highway voice read-aloud" },
                { icon: FileCheck2, label: "LR / POD", sub: "In-app photo uploads" },
                { icon: Shield, label: "$0 Forever", sub: "Zero token or app fees" },
              ].map((tile) => {
                const Icon = tile.icon;
                return (
                  <SpotlightDarkCard key={tile.label} className="rounded-xl p-4">
                    <div className="relative z-10">
                      <Icon size={18} className="mb-2 text-accent-light" />
                      <p className="font-heading text-sm font-bold">{tile.label}</p>
                      <p className="text-xs text-slate-300">{tile.sub}</p>
                    </div>
                  </SpotlightDarkCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: App Walkthrough Carousel */}
      <section id="explore-app" className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Real App Walkthrough
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              Post, Chat, Match &amp; Book Without Calling Five Brokers
            </h2>
          </div>
          <LazyTranZfortScreensCarousel />
        </div>
      </section>

      {/* Section 5: Consolidated 6-Card Value Grid */}
      <section id="how-it-works" className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Why TranZfort</p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              One Free Network for Loads, Return Trips &amp; Drivers
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {consolidatedPillars.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border border-border bg-surface/40">
                  <CardContent className="p-6">
                    <Icon className="mb-3 text-primary" size={22} />
                    <h3 className="font-heading text-base font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: 3-Sided Audience Split */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Built for Every Side of the Road
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {audienceSplits.map((card) => (
              <Card key={card.title} className="border border-border bg-white">
                <CardContent className="p-6">
                  <h3 className={`font-heading text-lg font-bold ${card.accent}`}>{card.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-navy/85">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Comparison Table */}
      <section id="compare" className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-5xl">
          <h2 className="mb-6 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Calling Five Brokers on WhatsApp vs. TranZfort
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Workflow</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">WhatsApp / Legacy Brokers</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">TranZfort by ZAFTYS</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.dimension} className="border-t border-border bg-white">
                    <td className="px-4 py-3.5 font-semibold text-navy">{row.dimension}</td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      <span className="inline-flex items-start gap-1.5">
                        <X size={15} className="mt-0.5 shrink-0 text-destructive" />
                        {row.legacy}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-navy">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                        {row.tranzfort}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Marketplace disclaimer: TranZfort connects counterparties directly; freight rates and payment conditions on marketplace loads are agreed between the respective parties.
          </p>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">TranZfort &amp; Driver Hiring FAQ</h2>
          <div className="space-y-4">
            {tranzfortFaqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border bg-white p-5">
                <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="bg-navy py-16 text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="font-heading text-3xl font-bold">
            Post a load, find a return trip, or hire drivers free.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 md:text-base">
            Download TranZfort free on Google Play, or manage Super Loads and driver hiring straight inside ZAFTYS TMS.
          </p>
          <CTAGroup className="mt-8">
            <TranZfortAppCta placement="network-footer" variant="accent" />
            <Button asChild size="lg" variant="on-dark-outline">
              <Link to={paths.pricing}>Explore ZAFTYS TMS ($0 Solo)</Link>
            </Button>
          </CTAGroup>
        </div>
      </section>
    </div>
  );
};

export default NetworkPage;
