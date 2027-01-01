import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  MessageCircle,
  Monitor,
  Smartphone,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HomeEcosystemDiagram } from "@/components/home/HomeEcosystemDiagram";
import { homeCopy } from "@/lib/home-copy";
import {
  externalLinks,
  homeTrustStrip,
  whatsappUrl,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
} from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { paths } from "@/lib/site-paths";

export function HomeHeroSection({
  onOpenFreightQuote,
}: {
  onOpenFreightQuote?: () => void;
}) {
  const { hero } = homeCopy;

  return (
    <>
      <section
        id="hero"
        aria-label="Hero"
        className="relative flex min-h-[min(560px,100svh)] items-center overflow-hidden bg-[#101418] pb-12 pt-24 sm:pb-16 sm:pt-28 lg:min-h-[680px] lg:pb-16 lg:pt-32 xl:min-h-[720px]"
      >
        {/* Background photography + restrained charcoal-navy enterprise overlays */}
        <div className="absolute inset-0">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/lcp/hero-home-v2-640.webp 640w, /images/lcp/hero-home-v2-960.webp 960w, /images/lcp/hero-home-v2-1280.webp 1280w, /images/lcp/hero-home-v2-1920.webp 1920w"
              sizes="(max-width: 768px) 100vw, 1280px"
            />
            <img
              src="/images/lcp/hero-home-v2-960.jpg"
              alt={hero.heroImageAlt}
              className="h-full w-full object-cover object-[52%_center] lg:object-center"
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
              {...({ fetchpriority: "high" } as Record<string, string>)}
            />
          </picture>
          {/* Left-side readability scrim that keeps the center truck, port cranes, and world map clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080F17]/85 via-[#0B1522]/45 to-[#0B1522]/25" />
          {/* Top/bottom edge vignette to anchor navigation & trust strip cleanly */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080F17]/50 via-transparent to-[#080F17]/75" />
        </div>

        {/* Main Hero Content Container */}
        <div className="container relative z-10 mx-auto container-padding">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-10">
            {/* LEFT COLUMN (~46–50%): Brand message, primary CTAs, secondary links */}
            <div className="text-[#F5F5F2] lg:col-span-5 xl:col-span-6">
              {/* Eyebrow with symmetrical restrained orange side rules */}
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                  {hero.badge}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
                />
              </div>

              {/* Main H1 */}
              <h1 className="mb-4 space-y-1 font-heading text-[1.72rem] font-bold leading-[1.18] tracking-tight text-[#F5F5F2] min-[410px]:text-[1.95rem] sm:mb-5 sm:text-4xl lg:space-y-1.5 lg:text-[2.6rem] lg:leading-[1.2] xl:text-[3.05rem]">
                <span className="block">Move Freight.</span>
                <span className="block">Manage with Agentic AI.</span>
                <span className="block">
                  Access <span className="text-accent">10,000+ Trucks.</span>
                </span>
              </h1>

              {/* Supporting description */}
              <p className="mb-7 max-w-[540px] text-[15px] leading-relaxed text-[#CBD5E1] sm:mb-8 sm:text-base lg:text-[17px]">
                {hero.lead}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  type="button"
                  size="lg"
                  variant="accent"
                  className="min-h-[46px] w-full rounded-xl px-6 text-sm font-semibold sm:w-auto sm:text-[15px]"
                  onClick={() => onOpenFreightQuote?.()}
                >
                  <Truck className="mr-2 shrink-0" size={18} aria-hidden="true" />
                  Book Freight
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="on-dark-outline"
                  className="min-h-[46px] w-full rounded-xl px-6 text-sm font-semibold sm:w-auto sm:text-[15px]"
                >
                  <Link to={paths.technology.tms}>
                    <Monitor className="mr-2 shrink-0" size={18} aria-hidden="true" />
                    Explore ZAFTYS TMS
                  </Link>
                </Button>
              </div>

              {/* Mobile-only compact ecosystem diagram placed between CTAs and secondary links */}
              <div className="mt-8 lg:hidden">
                <HomeEcosystemDiagram />
              </div>

              {/* Secondary navigation & utility links (2 restrained rows) */}
              <div className="mt-7 space-y-2.5 border-t border-white/10 pt-5 lg:mt-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#E2E8F0]">
                  <a
                    href={externalLinks.tranzfortPlayStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("tranzfort_download_click", { placement: "home-hero" })
                    }
                    className="inline-flex min-h-[28px] items-center gap-1.5 transition-colors hover:text-[#F59A4B]"
                  >
                    <Smartphone size={14} className="shrink-0 text-[#B8C0CA]" aria-hidden="true" />
                    TranZfort App (Google Play)
                  </a>
                  <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                    |
                  </span>
                  <a
                    href={externalLinks.tmsDesktopWin}
                    download
                    onClick={() =>
                      trackEvent("cta_desktop_download", {
                        placement: "home-hero",
                        os: "windows",
                      })
                    }
                    className="inline-flex min-h-[28px] items-center gap-1.5 transition-colors hover:text-[#F59A4B]"
                  >
                    <Download size={14} className="shrink-0 text-[#B8C0CA]" aria-hidden="true" />
                    Desktop App (Windows)
                  </a>
                  <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                    |
                  </span>
                  <a
                    href={whatsappUrl(WHATSAPP_TMS_FREE_VERIFY_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-1.5 transition-colors hover:text-[#F59A4B]"
                  >
                    <MessageCircle
                      size={14}
                      className="shrink-0 text-[#B8C0CA]"
                      aria-hidden="true"
                    />
                    WhatsApp India Desk
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#B8C0CA]">
                  <Link
                    to={paths.pricing}
                    className="inline-flex min-h-[26px] items-center gap-1 transition-colors hover:text-[#F5F5F2]"
                  >
                    Domestic ($0 / $79) &amp; EXIM ($0 / $179) Pricing
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                  <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                    |
                  </span>
                  <Link
                    to={paths.nanC}
                    className="inline-flex min-h-[26px] items-center gap-1 transition-colors hover:text-[#F5F5F2]"
                  >
                    NAN-C Local Logistics AI
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                  <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                    |
                  </span>
                  <Link
                    to={paths.freeTools}
                    className="inline-flex min-h-[26px] items-center gap-1 transition-colors hover:text-[#F5F5F2]"
                  >
                    24 Free Logistics Tools
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (~50–54% on lg+): Desktop Four-Pillar Logistics Ecosystem */}
            <div className="hidden lg:col-span-7 lg:block xl:col-span-6">
              <HomeEcosystemDiagram />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Proof points" className="border-t border-border bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-10 sm:grid-cols-3 md:px-8 lg:grid-cols-6 lg:px-10">
          {homeTrustStrip.map((item) => (
            <div key={item.label} className="text-center">
              <div className="mb-1 font-heading text-base font-bold text-navy">{item.label}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                {item.sublabel}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
