import { Link } from "react-router-dom";
import { ArrowRight, Check, Cloud, Monitor, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { paths } from "@/lib/site-paths";
import { externalLinks } from "@/lib/constants";

const surfaceCards = [
  {
    icon: Cloud,
    badge: "Web Workspace",
    title: "Online Cloud SaaS",
    subtitle: "app.zaftys.com · Zero install",
    points: [
      "Multi-branch dispatch board & role-based permissions",
      "Public shipment tracking links for industrial shippers",
      "Centralized party ledgers, GST & TDS 194C billing",
    ],
    ctaLabel: "Open Portal Login",
    ctaHref: paths.login,
    external: false,
  },
  {
    icon: Monitor,
    badge: "Windows & Mac",
    title: "Downloadable Desktop App",
    subtitle: "Offline-resilient · Local Print & AI",
    points: [
      "Direct A4, thermal & dot-matrix 3-copy LR / Bilty printing",
      "Keeps working during Transport Nagar Wi-Fi drops & syncs cleanly",
      "Local NAN-C AI (4-16 GB GPU Core / 24-32 GB GPU Max) for data sovereignty at $0 per-token cloud API fees",
    ],
    ctaLabel: "Download Windows (.exe)",
    ctaHref: externalLinks.tmsDesktopWin,
    external: true,
  },
  {
    icon: Smartphone,
    badge: "0% Commission · $0 Monthly Fee",
    title: "TranZfort Android Marketplace",
    subtitle: "Free for Suppliers, Truckers & Drivers",
    points: [
      "0% commission and $0 monthly charges: post up to 20 loads/day free (2-30 day validity)",
      "Free Driver Hiring (via ZAFTYS TMS live or TranZfort v2.2): no truck or RC needed",
      "Booking approvals, LR/POD photo proofs, and Hindi/English voice read-aloud (TTS)",
    ],
    ctaLabel: "Get TranZfort on Google Play",
    ctaHref: externalLinks.tranzfortPlayStore,
    external: true,
  },
] as const;

export function AgenticSurfacesBand() {
  return (
    <section id="downloads" className="section-padding border-y border-border bg-surface">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
              Agentic Transport OS · $0 Solo (Dom &amp; EXIM) &amp; Team from $79/mo
            </p>
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
            />
          </div>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy md:text-3xl">
            One Agentic TMS. Cloud SaaS, Desktop App & Mobile.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Most transport software forces every branch onto a browser. ZAFTYS runs natively on Cloud, downloadable Desktop (for local printers &amp; $0 local AI), and Mobile, synced across Domestic and International EXIM ops.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {surfaceCards.map((card) => (
            <Card
              key={card.title}
              className="flex flex-col rounded-xl border border-border bg-white shadow-sm transition-all hover:border-navy/30 hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-navy">
                    <card.icon size={20} />
                  </div>
                  <Badge variant="secondary" className="text-[11px]">
                    {card.badge}
                  </Badge>
                </div>
                <CardTitle className="font-heading text-lg text-navy">{card.title}</CardTitle>
                <p className="text-xs font-medium text-muted-foreground">{card.subtitle}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-5">
                <ul className="space-y-2.5 text-sm text-navy/85">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-navy" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {card.external ? (
                  <Button asChild variant="outline-brand" size="sm" className="w-full font-semibold">
                    <a href={card.ctaHref} target="_blank" rel="noopener noreferrer">
                      {card.ctaLabel} <ArrowRight size={14} className="ml-1.5" />
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline-brand" size="sm" className="w-full font-semibold">
                    <Link to={card.ctaHref}>
                      {card.ctaLabel} <ArrowRight size={14} className="ml-1.5" />
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
