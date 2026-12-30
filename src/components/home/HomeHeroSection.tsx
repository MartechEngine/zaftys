import { Link } from "react-router-dom";
import { ArrowRight, Download, KeyRound, MessageCircle, Smartphone, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAGroup } from "@/components/CTAGroup";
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
        className="relative flex min-h-[min(480px,100svh)] items-center overflow-hidden pb-14 pt-28 sm:min-h-[620px] sm:pb-20 sm:pt-32 md:min-h-[660px]"
      >
        <div className="absolute inset-0">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/lcp/hero-home-640.webp 640w, /images/lcp/hero-home-960.webp 960w, /images/lcp/hero-home-1280.webp 1280w, /images/lcp/hero-home-1920.webp 1920w"
              sizes="(max-width: 768px) 100vw, 1280px"
            />
            <img
              src="/images/lcp/hero-home-960.jpg"
              alt={hero.heroImageAlt}
              className="h-full w-full object-cover"
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/84 to-navy/50" />
        </div>
        <div className="container relative z-10 mx-auto container-padding">
          <div className="max-w-4xl text-white">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-accent-light">
              {hero.badge}
            </p>
            <h1 className="mb-4 break-words font-heading text-3xl font-bold leading-tight sm:mb-5 sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.12]">
              {hero.h1.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < hero.h1.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <p className="mb-4 max-w-2xl text-base font-light leading-relaxed text-gray-200 sm:text-lg md:text-xl">
              {hero.lead}
            </p>
            <p className="mb-7 text-xs font-semibold uppercase tracking-wider text-accent-light sm:mb-8">
              {hero.tagline}
            </p>
            <div>
              {/* 2 Primary Actions: Move Freight + Request TMS Access */}
              <CTAGroup className="justify-start sm:justify-start">
                <Button
                  type="button"
                  size="lg"
                  variant="accent"
                  className="font-semibold"
                  onClick={() => onOpenFreightQuote?.()}
                >
                  <Truck className="mr-2" size={18} /> Book Freight
                </Button>
                <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
                  <a
                    href={`${externalLinks.app}/request-access`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <KeyRound className="mr-2" size={18} /> Request $0 TMS Access
                  </a>
                </Button>
              </CTAGroup>

              {/* 2 App Downloads + WhatsApp Utility Strip */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/85">
                <a
                  href={externalLinks.tranzfortPlayStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("tranzfort_download_click", { placement: "home-hero" })}
                  className="inline-flex items-center gap-1.5 hover:text-accent-light transition-colors"
                >
                  <Smartphone size={14} /> TranZfort App (Google Play)
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={externalLinks.tmsDesktopWin}
                  download
                  onClick={() => trackEvent("cta_desktop_download", { placement: "home-hero", os: "windows" })}
                  className="inline-flex items-center gap-1.5 hover:text-accent-light transition-colors"
                >
                  <Download size={14} /> Desktop App (Windows)
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={whatsappUrl(WHATSAPP_TMS_FREE_VERIFY_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent-light transition-colors"
                >
                  <MessageCircle size={14} /> WhatsApp India Desk
                </a>
              </div>

              <div className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/75 sm:flex">
                <Link to={paths.pricing} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  Domestic ($0 / $79) &amp; EXIM ($0 / $179) Pricing <ArrowRight size={13} />
                </Link>
                <span aria-hidden="true" className="text-white/30">·</span>
                <Link to={paths.nanC} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  NAN-C Local Logistics AI <ArrowRight size={13} />
                </Link>
                <span aria-hidden="true" className="text-white/30">·</span>
                <Link to={paths.freeTools} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  24 Free Logistics Tools <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Proof points" className="border-t border-border bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-10 sm:grid-cols-3 md:px-8 lg:grid-cols-6 lg:px-10">
          {homeTrustStrip.map((item) => (
            <div key={item.label} className="text-center">
              <div className="mb-1 font-heading text-base font-bold text-navy">{item.label}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{item.sublabel}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
