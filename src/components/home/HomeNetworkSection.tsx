import { ArrowRight, KeyRound, Smartphone, Truck, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LazyTranZfortScreensCarousel } from "@/components/LazyTranZfortScreensCarousel";
import { CTAGroup } from "@/components/CTAGroup";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { MarketingEyebrow } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { externalLinks } from "@/lib/constants";
import { paths } from "@/lib/site-paths";

const roleIcons = {
  suppliers: Truck,
  hiring: UserCheck,
  drivers: Smartphone,
} as const;

export function HomeNetworkSection() {
  const { network } = homeCopy;

  return (
    <section id="network" aria-labelledby="network-heading">
      <div className="section-band bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <MarketingEyebrow>{network.eyebrow}</MarketingEyebrow>
            <h2 id="network-heading" className="font-heading text-3xl font-bold text-navy md:text-4xl">
              {network.h2}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
              {network.lead}
            </p>
          </div>

          {/* 3 Role Cards: Suppliers, Fleet Owners (Hire Drivers), Commercial Drivers (Jobs) */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {network.roleCards.map((card) => {
              const Icon = roleIcons[card.id];
              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-sm"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-accent">
                        <Icon size={20} />
                      </div>
                      <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        $0 / mo · 0%
                      </span>
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {card.role}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.ctaType === "tms" ? (
                      <>
                        <Button asChild variant="accent" size="sm" className="w-full font-semibold">
                          <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                            <KeyRound size={14} className="mr-1.5" /> {card.ctaLabel}
                          </a>
                        </Button>
                        <Link
                          to={paths.network.driverJobs}
                          className="w-full pt-1 text-center text-xs font-semibold text-primary hover:underline"
                        >
                          See Driver Jobs &amp; Hiring Page →
                        </Link>
                      </>
                    ) : (
                      <Button asChild variant="outline-brand" size="sm" className="w-full font-semibold">
                        <a href={externalLinks.tranzfortPlayStore} target="_blank" rel="noopener noreferrer">
                          {card.ctaLabel} <ArrowRight size={14} className="ml-1.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="section-band-wide bg-navy text-white" aria-labelledby="network-tranzfort-heading">
        <div className="section-band-inner-wide">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <div className="lg:w-1/2">
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                  {network.tranzfort.badge}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
                />
              </div>
              <h3
                id="network-tranzfort-heading"
                className="font-heading text-2xl font-bold leading-tight md:text-3xl"
              >
                {network.tranzfort.h3}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                {network.tranzfort.lead}
              </p>
              <CTAGroup className="mt-6 justify-start">
                <TranZfortAppCta label="Download TranZfort (Google Play)" placement="home" showArrow />
                <Button asChild variant="accent">
                  <Link to={paths.network.driverJobs}>
                    Driver Jobs &amp; Hiring <ArrowRight className="ml-1.5" size={15} />
                  </Link>
                </Button>
                <Button asChild variant="on-dark-outline">
                  <Link to={paths.network.tranzfort}>Explore TranZfort (0%)</Link>
                </Button>
              </CTAGroup>
              <p className="mt-3 text-xs text-gray-300">
                0% commission and $0 monthly charges for Suppliers, Truckers, and Drivers. Driver Hiring is live inside ZAFTYS TMS (/network/jobs); TranZfort mobile driver discovery rolls out in v2.2.
              </p>
            </div>
            <div className="w-full lg:w-1/2">
              <LazyTranZfortScreensCarousel surface="navy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
