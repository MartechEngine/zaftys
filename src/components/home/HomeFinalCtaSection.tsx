import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTAGroup } from "@/components/CTAGroup";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MarketingFinalCta } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { WHATSAPP_TMS_FREE_VERIFY_MESSAGE, mailtoCompany } from "@/lib/constants";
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
        <WhatsAppButton
          label="WhatsApp for $0 AI TMS"
          message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
          placement="home-final-cta"
          intent="tms_free_verify"
        />
        <Button asChild size="lg" variant="accent">
          <a
            href={mailtoCompany(
              "Verify & Activate ZAFTYS AI TMS",
              "Hi ZAFTYS Team,\n\nPlease verify and activate my ZAFTYS AI TMS account.\n\nTrack (Domestic / International EXIM):\nPlan (Solo $0 / Team / Enterprise):\nCompany:\n",
            )}
          >
            Email to Activate
          </a>
        </Button>
        <TranZfortAppCta
          label="Download TranZfort (Play Store)"
          placement="home-final-cta"
          variant="on-dark-outline"
        />
        <Button asChild size="lg" variant="on-dark-outline">
          <Link to={paths.pricing}>
            View Dom &amp; EXIM Pricing
          </Link>
        </Button>
      </CTAGroup>
    </MarketingFinalCta>
  );
}
