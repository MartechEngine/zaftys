import { Button } from "@/components/ui/button";
import { CheckCircle2, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import { LazyTmsScreensCarousel } from "@/components/LazyTmsScreensCarousel";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MarketingEyebrow } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { externalLinks, WHATSAPP_TMS_FREE_VERIFY_MESSAGE } from "@/lib/constants";
import { paths } from "@/lib/site-paths";

export function HomePlatformSection() {
  const { platform } = homeCopy;

  return (
    <section id="platform" aria-labelledby="platform-heading">
      <div className="section-band bg-white">
        <div className="section-band-inner max-w-3xl text-center">
          <MarketingEyebrow>{platform.eyebrow}</MarketingEyebrow>
          <h2 id="platform-heading" className="font-heading text-3xl font-bold text-navy md:text-4xl">
            {platform.h2}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">{platform.lead}</p>
        </div>
      </div>

      <div className="section-band-wide bg-surface" aria-labelledby="platform-tms-heading">
        <div className="section-band-inner-wide">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <div className="w-full order-2 lg:order-1 lg:w-1/2">
              <LazyTmsScreensCarousel surface="muted" />
            </div>
            <div className="order-1 lg:order-2 lg:w-1/2">
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                  {platform.tms.badge}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
                />
              </div>
              <h3
                id="platform-tms-heading"
                className="font-heading text-2xl font-bold leading-tight text-navy md:text-3xl"
              >
                {platform.tms.h3}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                {platform.tms.lead}
              </p>
              <ul className="mt-5 space-y-2.5">
                {platform.tms.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <CTAGroup className="mt-6 justify-start">
                <Button asChild variant="accent">
                  <a
                    href={`${externalLinks.app}/request-access`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <KeyRound className="mr-1.5" size={15} /> Request $0 TMS Access
                  </a>
                </Button>
                <Button asChild variant="outline-brand">
                  <Link to={paths.pricing}>Compare Dom &amp; EXIM Pricing</Link>
                </Button>
                <WhatsAppButton
                  label="WhatsApp Desk"
                  message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
                  placement="home-platform-tms"
                  intent="tms_free_verify"
                  size="default"
                />
              </CTAGroup>
              <p className="mt-3 text-xs text-muted-foreground">
                Workspace requests are reviewed within 1 business day to prevent spam. Verified TranZfort Suppliers sign in directly at app.zaftys.com.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
