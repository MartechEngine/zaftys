import { useState } from "react";
import SEO from "@/components/SEO";
import {
  HomeFinalCtaSection,
  HomeHeroSection,
  HomeIndustriesSection,
  HomeInsightsSection,
  HomeNetworkSection,
  HomeOperatingModelSection,
  HomePlatformSection,
} from "@/components/home";
import type { FreightQuotePrefill } from "@/components/home/HomeOperatingModelSection";
import { FreightQuoteDrawer } from "@/components/marketing/FreightQuoteDesk";
import { pageSeo } from "@/lib/page-seo";
import { logisticsServiceSchema, organizationSchema, websiteSchema, localBusinessSchema } from "@/lib/schema";

/**
 * Homepage section order - locked to positioning.
 *
 * 1. hero            WHAT + PROOF   Heavy freight promise
 * 2. operating-model HOW            Operator identity (fleet + contract + network)
 * 3. platform        PLATFORM       ZAFTYS TMS
 * 4. network         NETWORK        TranZfort + labeled capacity
 * 5. industries      WHO            Verticals
 * 6. insights        KNOW           Intelligence tertiary
 * 7. final-cta       ACT            Request Transportation
 */
const Home = () => {
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<FreightQuotePrefill>({});
  const schema = [organizationSchema, websiteSchema, localBusinessSchema, logisticsServiceSchema];

  function openFreightQuote(prefill?: FreightQuotePrefill) {
    setQuotePrefill(prefill ?? {});
    setQuoteDrawerOpen(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SEO
        title={pageSeo.home.title}
        description={pageSeo.home.description}
        canonical="/"
        schema={schema}
      />

      <HomeHeroSection onOpenFreightQuote={() => openFreightQuote()} />
      <HomeOperatingModelSection onOpenFreightQuote={openFreightQuote} />
      <HomePlatformSection />
      <HomeNetworkSection />
      <HomeIndustriesSection />
      <HomeInsightsSection />
      <HomeFinalCtaSection onOpenFreightQuote={() => openFreightQuote()} />

      <FreightQuoteDrawer
        open={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        defaultOrigin={quotePrefill.origin}
        defaultDestination={quotePrefill.destination}
        defaultBodyType={quotePrefill.bodyType}
        defaultMode={quotePrefill.mode}
      />
    </div>
  );
};

export default Home;
