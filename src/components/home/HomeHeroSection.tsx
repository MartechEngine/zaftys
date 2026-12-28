import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { homeCopy } from "@/lib/home-copy";
import {
  externalLinks,
  homeTrustStrip,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
  mailtoCompany,
} from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { paths } from "@/lib/site-paths";

export function HomeHeroSection() {
  const { hero } = homeCopy;

  return (
    <>
      <section
        id="hero"
        aria-label="Hero"
        className="relative flex min-h-[min(480px,100svh)] items-center overflow-hidden pb-14 pt-28 sm:min-h-[640px] sm:pb-24 sm:pt-32 md:min-h-[700px]"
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
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
        </div>
        <div className="container relative z-10 mx-auto container-padding">
          <div className="max-w-4xl text-white">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-accent-light">
              {hero.badge}
            </p>
            <h1 className="mb-4 break-words font-heading text-3xl font-bold leading-tight sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              {hero.h1.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < hero.h1.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <p className="mb-4 max-w-2xl text-base font-light text-gray-200 sm:text-lg md:text-xl lg:text-2xl">
              {hero.lead}
            </p>
            <p className="mb-8 text-xs uppercase tracking-wider text-accent-light sm:mb-10">
              {hero.tagline}
            </p>
            <div>
              <CTAGroup className="justify-start sm:justify-start">
                <WhatsAppButton
                  label="WhatsApp for $0 AI TMS"
                  message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
                  placement="home-hero-tms"
                  intent="tms_free_verify"
                />
                <Button asChild size="lg" variant="accent" className="font-semibold">
                  <a
                    href={mailtoCompany(
                      "Verify & Activate ZAFTYS AI TMS ($0 Solo / Team)",
                      "Hi ZAFTYS Team,\n\nPlease verify and activate my ZAFTYS AI TMS account.\n\nName:\nCompany:\nTrack (Domestic TMS / International EXIM TMS):\nPlan (Solo $0 / Team / Enterprise):\n",
                    )}
                  >
                    <Mail className="mr-2" size={18} /> Email to Activate
                  </a>
                </Button>
                <TranZfortAppCta
                  label="Download TranZfort (Play Store)"
                  placement="home-hero"
                  variant="on-dark-outline"
                  className="hidden sm:inline-flex"
                  showArrow
                />
                <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
                  <a
                    href={externalLinks.tmsDesktopWin}
                    download
                    onClick={() => trackEvent("cta_desktop_download", { placement: "home-hero", os: "windows" })}
                  >
                    <Download className="mr-2" size={18} /> Desktop (Win)
                  </a>
                </Button>
              </CTAGroup>
              <p className="mt-3 hidden text-xs text-white/80 sm:block">
                Signup available: contact ZAFTYS via Email or WhatsApp to verify and activate your account (verified TranZfort Suppliers sign in directly to app.zaftys.com).
              </p>
              <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/80 sm:flex">
                <Link to={paths.pricing} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  Domestic ($0 / $79) &amp; International EXIM ($0 / $179) Pricing <ArrowRight size={13} />
                </Link>
                <span aria-hidden="true" className="text-white/30">·</span>
                <Link to={paths.nanC} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  Unlimited Free Local NAN-C AI <ArrowRight size={13} />
                </Link>
                <span aria-hidden="true" className="text-white/30">·</span>
                <Link to={paths.freeTools} className="inline-flex items-center gap-1 hover:text-cyan transition-colors">
                  Free Global EXIM &amp; India Tools <ArrowRight size={13} />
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
