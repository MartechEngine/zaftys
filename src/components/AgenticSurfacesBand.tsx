import { Link } from "react-router-dom";
import { ArrowRight, Check, Cloud, Monitor, Smartphone, Sparkles } from "lucide-react";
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
      "Built-in Local Small-LLM NAN-C runs on 4–12 GB RAM phones & office hardware at $0 burn",
    ],
    ctaLabel: "Request Desktop Installer",
    ctaHref: `${paths.contact}?intent=demo&surface=desktop`,
    external: false,
  },
  {
    icon: Smartphone,
    badge: "0% Commission · Android App",
    title: "TranZfort Android Marketplace",
    subtitle: "Live One-Push Overflow from ZAFTYS TMS",
    points: [
      "0% commission: post up to 20 loads/day with 2–30 day validity at $0 forever",
      "One-Push Overflow from ZAFTYS TMS + in-app chat with embedded load cards",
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
          <Badge variant="outline" className="mb-3 border-navy/25 bg-white text-navy">
            <Sparkles size={12} className="mr-1.5" /> Agentic Transport OS · $0 Solo (Dom &amp; EXIM) &amp; Team from $79/mo
          </Badge>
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
              className="flex flex-col border border-border bg-white shadow-sm transition-all hover:border-navy/30 hover:shadow-md"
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
