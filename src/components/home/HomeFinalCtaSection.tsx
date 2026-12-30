import { Button } from "@/components/ui/button";
import { KeyRound, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { CTAGroup } from "@/components/CTAGroup";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { MarketingFinalCta } from "@/components/marketing/MarketingChrome";
import { homeCopy } from "@/lib/home-copy";
import { externalLinks } from "@/lib/constants";
import { paths } from "@/lib/site-paths";

/** Navy final CTA: Book Freight -> Request TMS Access -> TranZfort -> Pricing */
export function HomeFinalCtaSection({
  onOpenFreightQuote,
}: {
  onOpenFreightQuote?: () => void;
}) {
  const { finalCta } = homeCopy;

  return (
    <MarketingFinalCta id="final-cta" aria-labelledby="final-cta-heading">
      <h2 id="final-cta-heading" className="font-heading text-3xl font-bold md:text-4xl">
        {finalCta.h2}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">{finalCta.lead}</p>
      <CTAGroup className="mt-8">
        <Button
          type="button"
          size="lg"
          variant="accent"
          className="font-semibold"
          onClick={() => onOpenFreightQuote?.()}
        >
          <Truck className="mr-2" size={18} /> Book Freight
        </Button>
        <Button asChild size="lg" variant="on-dark-outline">
          <a
            href={`${externalLinks.app}/request-access`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <KeyRound className="mr-2" size={18} /> Request $0 TMS Access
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
