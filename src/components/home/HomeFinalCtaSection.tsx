import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTAGroup } from "@/components/CTAGroup";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MarketingFinalCta } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { externalLinks } from "@/lib/constants";
import { paths } from "@/lib/site-paths";

/** Navy final CTA: accent → TranZfort → WhatsApp → on-dark-outline */
export function HomeFinalCtaSection() {
  const { finalCta } = homeCopy;

  return (
    <MarketingFinalCta id="final-cta" aria-labelledby="final-cta-heading">
      <h2 id="final-cta-heading" className="font-heading text-3xl font-bold md:text-4xl">
        {finalCta.h2}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">{finalCta.lead}</p>
      <CTAGroup className="mt-8">
        <Button asChild size="lg" variant="accent">
          <a href={externalLinks.app} target="_blank" rel="noopener noreferrer">
            Start Free TMS (1 User)
          </a>
        </Button>
        <TranZfortAppCta
          label="Post a Free Load"
          placement="home-final-cta"
          variant="on-dark-outline"
        />
        <WhatsAppButton label="Request Freight Quote" placement="footer-cta" intent="quote" />
        <Button asChild size="lg" variant="on-dark-outline">
          <Link to={paths.pricing}>
            See Free &amp; Team Pricing
          </Link>
        </Button>
      </CTAGroup>
    </MarketingFinalCta>
  );
}
