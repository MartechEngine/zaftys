import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route, useLocation, Navigate, useParams } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import NotFound from "./pages/NotFound";
import { WhatsAppFab } from "./components/WhatsAppButton";
import { initAnalytics, trackPageview } from "./lib/analytics";
import { captureUtmFromLocation } from "./lib/utm";
import { logVisit } from "./lib/visit-log";
import { paths, legacyNetworkPath, reportPath, reportReadPath, freeToolPath } from "./lib/site-paths";
import { isFreeToolSlug } from "./lib/free-tools-catalog";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Technology = lazy(() => import("./pages/Technology"));
const Network = lazy(() => import("./pages/Network"));
const DriverJobsPage = lazy(() => import("./pages/network/DriverJobsPage"));
const Industries = lazy(() => import("./pages/Industries"));
const IndustryDetail = lazy(() => import("./pages/IndustryDetail"));
const Fleet = lazy(() => import("./pages/Fleet"));
const Careers = lazy(() => import("./pages/Careers"));
const Partner = lazy(() => import("./pages/Partner"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Resources = lazy(() => import("./pages/Resources"));
const FreeTools = lazy(() => import("./pages/FreeTools"));

const CbmDimWeightCalculator = lazy(() => import("./pages/tools/CbmDimWeightCalculator"));
const ContainerPalletLoadCalculator = lazy(() => import("./pages/tools/ContainerPalletLoadCalculator"));
const FreightClassDensityCalculator = lazy(() => import("./pages/tools/FreightClassDensityCalculator"));
const LandedCostLclFclCalculator = lazy(() => import("./pages/tools/LandedCostLclFclCalculator"));
const CommercialInvoiceGenerator = lazy(() => import("./pages/tools/CommercialInvoiceGenerator"));
const PackingListGenerator = lazy(() => import("./pages/tools/PackingListGenerator"));
const LoadComparisonCalculator = lazy(() => import("./pages/tools/LoadComparisonCalculator"));
const DetentionLayoverCalculator = lazy(() => import("./pages/tools/DetentionLayoverCalculator"));
const FuelSurchargeCalculator = lazy(() => import("./pages/tools/FuelSurchargeCalculator"));
const RateConfirmationGenerator = lazy(() => import("./pages/tools/RateConfirmationGenerator"));
const BrokerCarrierVerification = lazy(() => import("./pages/tools/BrokerCarrierVerification"));
const PodInvoiceChecklist = lazy(() => import("./pages/tools/PodInvoiceChecklist"));
const DispatchFeeCalculator = lazy(() => import("./pages/tools/DispatchFeeCalculator"));
const DriverPaySettlementCalculator = lazy(() => import("./pages/tools/DriverPaySettlementCalculator"));
const FreightFactoringCalculator = lazy(() => import("./pages/tools/FreightFactoringCalculator"));
const WeeklyDispatchPlanner = lazy(() => import("./pages/tools/WeeklyDispatchPlanner"));
const MarketReports = lazy(() => import("./pages/MarketReports"));
const MarketReport = lazy(() => import("./pages/MarketReport"));
const ReportPdfReader = lazy(() => import("./pages/ReportPdfReader"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Cookies = lazy(() => import("./pages/Cookies"));
const LegalNotice = lazy(() => import("./pages/LegalNotice"));
const Login = lazy(() => import("./pages/Login"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Documents = lazy(() => import("./pages/Documents"));
const EximTms = lazy(() => import("./pages/EximTms"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
const NanC = lazy(() => import("./pages/NanC"));
const UseCases = lazy(() => import("./pages/UseCases"));
const LrBiltyGenerator = lazy(() => import("./pages/resources/LrBiltyGenerator"));
const Container32ftCalculator = lazy(() => import("./pages/resources/Container32ftCalculator"));
const AxleLoadGvwCalculator = lazy(() => import("./pages/resources/AxleLoadGvwCalculator"));
const DieselEscalationCalculator = lazy(() => import("./pages/resources/DieselEscalationCalculator"));
const FreightRateCalculator = lazy(() => import("./pages/resources/FreightRateCalculator"));
const EwayBillValidityCalculator = lazy(() => import("./pages/resources/EwayBillValidityCalculator"));
const OdcPermitMatcher = lazy(() => import("./pages/resources/OdcPermitMatcher"));
const TripProfitCalculator = lazy(() => import("./pages/resources/TripProfitCalculator"));

const LogisticsHub = lazy(() => import("./pages/logistics/LogisticsHub"));
const ThreePlTransportation = lazy(() =>
  import("./pages/logistics/LogisticsSolutions").then((m) => ({ default: m.ThreePlTransportation })),
);
const ContractLogistics = lazy(() =>
  import("./pages/logistics/LogisticsSolutions").then((m) => ({ default: m.ContractLogistics })),
);
const DedicatedFleet = lazy(() =>
  import("./pages/logistics/LogisticsSolutions").then((m) => ({ default: m.DedicatedFleet })),
);
const IndustrialFreight = lazy(() =>
  import("./pages/logistics/LogisticsSolutions").then((m) => ({ default: m.IndustrialFreight })),
);
const ContainerTransportation = lazy(() =>
  import("./pages/logistics/LogisticsSolutions").then((m) => ({ default: m.ContainerTransportation })),
);
const CorridorsHub = lazy(() => import("./pages/logistics/CorridorsHub"));
const CorridorLeaf = lazy(() => import("./pages/logistics/CorridorLeaf"));

const NetworkHub = lazy(() => import("./pages/network/NetworkHub"));
const TransporterNetwork = lazy(() => import("./pages/network/TransporterNetworkPage"));
const TruckCapacity = lazy(() => import("./pages/network/TruckCapacityPage"));


const FleetManagement = lazy(() => import("./pages/technology/FleetManagementPage"));
const TrackingVisibility = lazy(() => import("./pages/technology/TrackingVisibilityPage"));
const LogisticsApis = lazy(() => import("./pages/technology/LogisticsApisPage"));


const IntelligenceHub = lazy(() => import("./pages/intelligence/IntelligenceHub"));
const ZaftysAnalytics = lazy(() => import("./pages/intelligence/AnalyticsPage"));
const FreightRateIntelligence = lazy(() => import("./pages/intelligence/FreightRatesPage"));
const MarketIntelligence = lazy(() => import("./pages/intelligence/MarketIntelligencePage"));
const PageFallback = () => (
  <div className="min-h-[40vh] flex items-center justify-center" role="status" aria-label="Loading page">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

function ResourcesSlugRedirect() {
  const { slug } = useParams<{ slug: string }>();
  if (slug === "reports") {
    return <Navigate to={paths.reports} replace />;
  }
  // Legacy tool URLs under /resources/* → /free-tools/*
  if (isFreeToolSlug(slug)) {
    return <Navigate to={freeToolPath(slug!)} replace />;
  }
  return <Navigate to={slug ? `/blog/${slug}` : paths.blog} replace />;
}

function LegacyGlobalToolRedirect() {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `${paths.freeTools}/${slug}` : paths.freeTools} replace />;
}

function LegacyReportRedirect({ read = false }: { read?: boolean }) {
  const { slug } = useParams<{ slug: string }>();
  const target = slug === "global-logistics-market-2026-2033"
    ? "global-logistics-market-2027-2036"
    : slug;
  if (!target) return <Navigate to={paths.reports} replace />;
  return <Navigate to={read ? reportReadPath(target) : reportPath(target)} replace />;
}

const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  useEffect(() => {
    captureUtmFromLocation();
    initAnalytics();
    // Strip query params on free-tool routes so user-entered rates/cargo never leak to analytics or visit logs.
    const isToolRoute = pathname.startsWith("/free-tools") || pathname.startsWith("/tools");
    const page = isToolRoute ? pathname : `${pathname}${search}`;
    trackPageview(page, document.title);
    logVisit(page);
  }, [pathname, search]);

  return null;
};

const AppShell = () => {
  const { pathname } = useLocation();
  const isAuthPage = pathname === paths.login || pathname === paths.loginActivate;

  return (
    <>
      <ScrollToTop />
      {!isAuthPage && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
      )}
      {!isAuthPage && (
        <div className="print:hidden">
          <Navigation />
        </div>
      )}
      <main id="main-content">
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Logistics */}
        <Route path={paths.logistics.hub} element={<LazyPage><LogisticsHub /></LazyPage>} />
        <Route path={paths.logistics.threePl} element={<LazyPage><ThreePlTransportation /></LazyPage>} />
        <Route path={paths.logistics.contract} element={<LazyPage><ContractLogistics /></LazyPage>} />
        <Route path={paths.logistics.dedicated} element={<LazyPage><DedicatedFleet /></LazyPage>} />
        <Route path={paths.logistics.industrial} element={<LazyPage><IndustrialFreight /></LazyPage>} />
        <Route path={paths.logistics.container} element={<LazyPage><ContainerTransportation /></LazyPage>} />
        <Route path={paths.logistics.corridors} element={<LazyPage><CorridorsHub /></LazyPage>} />
        <Route
          path="/logistics/corridors/surat-nagpur-chandrapur"
          element={<Navigate to="/logistics/corridors/surat-hazira-nagpur-chandrapur" replace />}
        />
        <Route
          path="/logistics/corridors/pune-round-trip"
          element={<Navigate to="/logistics/corridors/pune-nagpur-chandrapur" replace />}
        />
        <Route path="/corridors" element={<Navigate to={paths.logistics.corridors} replace />} />
        <Route
          path="/corridors/surat-nagpur-chandrapur"
          element={<Navigate to="/logistics/corridors/surat-hazira-nagpur-chandrapur" replace />}
        />
        <Route
          path="/corridors/pune-round-trip"
          element={<Navigate to="/logistics/corridors/pune-nagpur-chandrapur" replace />}
        />
        <Route path={`${paths.logistics.corridors}/:slug`} element={<LazyPage><CorridorLeaf /></LazyPage>} />
        {/* Network */}
        <Route path={paths.network.hub} element={<LazyPage><NetworkHub /></LazyPage>} />
        <Route path={paths.network.tranzfort} element={<LazyPage><Network /></LazyPage>} />
        <Route path={paths.network.driverJobs} element={<LazyPage><DriverJobsPage /></LazyPage>} />
        <Route path="/driver-jobs" element={<Navigate to={paths.network.driverJobs} replace />} />
        <Route path={paths.network.transporterNetwork} element={<LazyPage><TransporterNetwork /></LazyPage>} />
        <Route path={paths.network.truckCapacity} element={<LazyPage><TruckCapacity /></LazyPage>} />

        {/* Platform / ZAFTYS TMS */}
        <Route path={paths.technology.tms} element={<LazyPage><Technology /></LazyPage>} />
        <Route path={paths.technology.fleetManagement} element={<LazyPage><FleetManagement /></LazyPage>} />
        <Route path={paths.technology.tracking} element={<LazyPage><TrackingVisibility /></LazyPage>} />
        <Route path={paths.technology.apis} element={<LazyPage><LogisticsApis /></LazyPage>} />
        <Route path={paths.documents} element={<LazyPage><Documents /></LazyPage>} />
        <Route path={paths.eximTms} element={<LazyPage><EximTms /></LazyPage>} />
        <Route path={paths.nanC} element={<LazyPage><NanC /></LazyPage>} />
        <Route path="/nancy-ai" element={<Navigate to={paths.nanC} replace />} />
        <Route path={paths.pricing} element={<LazyPage><Pricing /></LazyPage>} />
        <Route path={paths.useCases} element={<LazyPage><UseCases /></LazyPage>} />
        <Route path={`${paths.useCases}/:slug`} element={<LazyPage><UseCases /></LazyPage>} />
        <Route path={paths.alternatives.tmsIndia} element={<LazyPage><ComparePage /></LazyPage>} />
        <Route path={paths.compare.vsSuperProcure} element={<LazyPage><ComparePage /></LazyPage>} />
        <Route path={paths.compare.vsShipsy} element={<LazyPage><ComparePage /></LazyPage>} />
        <Route path={paths.compare.vsTally} element={<LazyPage><ComparePage /></LazyPage>} />
        <Route path={paths.compare.tranzfortVsBlackbuck} element={<LazyPage><ComparePage /></LazyPage>} />

        {/* Intelligence */}
        <Route path={paths.intelligence.hub} element={<LazyPage><IntelligenceHub /></LazyPage>} />
        <Route path={paths.intelligence.analytics} element={<LazyPage><ZaftysAnalytics /></LazyPage>} />
        <Route path={paths.intelligence.freightRates} element={<LazyPage><FreightRateIntelligence /></LazyPage>} />
        <Route path={paths.intelligence.marketIntelligence} element={<LazyPage><MarketIntelligence /></LazyPage>} />
        <Route path="/intelligence/ai" element={<Navigate to={paths.nanC} replace />} />

        {/* Legacy redirects */}
        <Route path="/tms" element={<Navigate to={paths.technology.tms} replace />} />
        <Route path="/services" element={<Navigate to={paths.logistics.hub} replace />} />
        <Route path={legacyNetworkPath} element={<Navigate to={paths.network.tranzfort} replace />} />
        <Route path="/platform" element={<Navigate to={paths.technology.tms} replace />} />
        <Route path="/technology" element={<Navigate to={paths.technology.tms} replace />} />
        <Route path="/technology/zaftys-tms" element={<Navigate to={paths.technology.tms} replace />} />
        <Route path="/technology/fleet-management" element={<Navigate to={paths.technology.fleetManagement} replace />} />
        <Route path="/technology/tracking" element={<Navigate to={paths.technology.tracking} replace />} />
        <Route path="/technology/apis" element={<Navigate to={paths.technology.apis} replace />} />

        {/* Existing pages */}
        <Route path={paths.about} element={<LazyPage><About /></LazyPage>} />
        <Route path={paths.fleet} element={<LazyPage><Fleet /></LazyPage>} />
        <Route path={paths.industries} element={<LazyPage><Industries /></LazyPage>} />
        <Route path="/industries/mining" element={<Navigate to="/industries/coal-mining" replace />} />
        <Route path="/industries/retail" element={<Navigate to="/industries/fmcg" replace />} />
        <Route path="/industries/retail-distribution" element={<Navigate to="/industries/fmcg" replace />} />
        <Route path="/industries/:slug" element={<LazyPage><IndustryDetail /></LazyPage>} />
        <Route path={paths.partner} element={<LazyPage><Partner /></LazyPage>} />
        <Route path={paths.contact} element={<LazyPage><Contact /></LazyPage>} />
        <Route path={paths.careers} element={<LazyPage><Careers /></LazyPage>} />
        <Route path={paths.blog} element={<LazyPage><Blog /></LazyPage>} />
        <Route path="/blog/:slug" element={<LazyPage><BlogPost /></LazyPage>} />
        <Route path={paths.resources} element={<LazyPage><Resources /></LazyPage>} />
        <Route path={paths.freeTools} element={<LazyPage><FreeTools /></LazyPage>} />
        <Route path="/tools" element={<Navigate to={paths.freeTools} replace />} />
        <Route path="/tools/:slug" element={<LegacyGlobalToolRedirect />} />
        <Route
          path={paths.globalToolsMap.cbmDimWeightCalculator}
          element={<LazyPage><CbmDimWeightCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.containerPalletLoadCalculator}
          element={<LazyPage><ContainerPalletLoadCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.freightClassDensityCalculator}
          element={<LazyPage><FreightClassDensityCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.landedCostLclFclCalculator}
          element={<LazyPage><LandedCostLclFclCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.commercialInvoiceGenerator}
          element={<LazyPage><CommercialInvoiceGenerator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.packingListGenerator}
          element={<LazyPage><PackingListGenerator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.loadComparisonCalculator}
          element={<LazyPage><LoadComparisonCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.detentionLayoverCalculator}
          element={<LazyPage><DetentionLayoverCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.fuelSurchargeCalculator}
          element={<LazyPage><FuelSurchargeCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.rateConfirmationGenerator}
          element={<LazyPage><RateConfirmationGenerator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.brokerCarrierVerification}
          element={<LazyPage><BrokerCarrierVerification /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.podInvoiceChecklist}
          element={<LazyPage><PodInvoiceChecklist /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.dispatchFeeCalculator}
          element={<LazyPage><DispatchFeeCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.driverPaySettlementCalculator}
          element={<LazyPage><DriverPaySettlementCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.freightFactoringCalculator}
          element={<LazyPage><FreightFactoringCalculator /></LazyPage>}
        />
        <Route
          path={paths.globalToolsMap.weeklyDispatchPlanner}
          element={<LazyPage><WeeklyDispatchPlanner /></LazyPage>}
        />
        {/* Zone B Free No-Login Tools under /free-tools/* */}
        <Route path={paths.tools.lrBiltyGenerator} element={<LazyPage><LrBiltyGenerator /></LazyPage>} />
        <Route path={paths.tools.container32ftCalculator} element={<LazyPage><Container32ftCalculator /></LazyPage>} />
        <Route path={paths.tools.axleLoadCalculator} element={<LazyPage><AxleLoadGvwCalculator /></LazyPage>} />
        <Route path={paths.tools.dieselEscalationCalculator} element={<LazyPage><DieselEscalationCalculator /></LazyPage>} />
        <Route path={paths.tools.freightRateCalculator} element={<LazyPage><FreightRateCalculator /></LazyPage>} />
        <Route path={paths.tools.ewayBillValidityCalculator} element={<LazyPage><EwayBillValidityCalculator /></LazyPage>} />
        <Route path={paths.tools.odcPermitMatcher} element={<LazyPage><OdcPermitMatcher /></LazyPage>} />
        <Route
          path="/free-tools/gta-gst-rcm-calculator"
          element={<Navigate to="/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide" replace />}
        />
        <Route
          path="/resources/gta-gst-rcm-calculator"
          element={<Navigate to="/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide" replace />}
        />
        <Route path={paths.tools.tripProfitCalculator} element={<LazyPage><TripProfitCalculator /></LazyPage>} />
        <Route path={paths.reports} element={<LazyPage><MarketReports /></LazyPage>} />
        <Route
          path="/reports/global-logistics-market-2026-2033/read"
          element={<Navigate to={reportReadPath("global-logistics-market-2027-2036")} replace />}
        />
        <Route
          path="/reports/global-logistics-market-2026-2033"
          element={<Navigate to={reportPath("global-logistics-market-2027-2036")} replace />}
        />
        <Route path="/reports/:slug/read" element={<LazyPage><ReportPdfReader /></LazyPage>} />
        <Route path="/reports/:slug" element={<LazyPage><MarketReport /></LazyPage>} />
        <Route path="/resources/reports" element={<Navigate to={paths.reports} replace />} />
        <Route path="/resources/reports/:slug/read" element={<LegacyReportRedirect read />} />
        <Route path="/resources/reports/:slug" element={<LegacyReportRedirect />} />
        <Route path="/resources/:slug" element={<ResourcesSlugRedirect />} />
        <Route path="/privacy" element={<LazyPage><Privacy /></LazyPage>} />
        <Route path="/terms" element={<LazyPage><Terms /></LazyPage>} />
        <Route path="/cookies" element={<LazyPage><Cookies /></LazyPage>} />
        <Route path="/legal-notice" element={<LazyPage><LegalNotice /></LazyPage>} />
        <Route path={paths.login} element={<LazyPage><Login /></LazyPage>} />
        <Route path={paths.loginActivate} element={<Navigate to={paths.login} replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>
      {!isAuthPage && (
        <div className="print:hidden">
          <Footer />
          <WhatsAppFab />
        </div>
      )}
    </>
  );
};

const App = () => (
  <HelmetProvider>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </TooltipProvider>
  </HelmetProvider>
);

export default App;
