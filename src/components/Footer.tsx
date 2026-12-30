import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
  Download,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logoFooter from "@/assets/logo-footer.webp";
import { useToast } from "@/hooks/use-toast";
import { footerColumns } from "@/lib/nav-config";
import {
  externalLinks,
  footerSocialLinks,
  whatsappUrl,
  legalEntity,
  brandEntity,
  COMPANY_EMAIL,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
  SUBSCRIBERS_EMAIL,
} from "@/lib/constants";
import { subscribeNewsletter } from "@/lib/newsletter";
import { trackEvent } from "@/lib/analytics";
import { TranZfortPlayBadge } from "@/components/TranZfortAppCta";

const socialIcons: Record<(typeof footerSocialLinks)[number]["id"], LucideIcon> = {
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
};

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);

    try {
      const honeypot = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const result = await subscribeNewsletter(email, "footer", honeypot);

      if (result.success) {
        toast({
          title: "Subscribed",
          description: "You have been added to our newsletter list.",
        });
        setEmail("");
      } else {
        throw new Error(result.error || "Subscription failed");
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not subscribe you right now. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const legal = [
    { name: "Terms of Use", path: "/terms" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Cookie Policy", path: "/cookies" },
    { name: "Legal Notice", path: "/legal-notice" },
  ];

  return (
    <footer className="border-t border-white/10 bg-navy font-sans text-white">
      <div className="container mx-auto container-padding py-12 lg:py-14">
        {/* Main 5-column balanced layout: Brand Anchor (4) + 4 clean link columns (2 each) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pr-6">
            <img
              src={logoFooter}
              alt="ZAFTYS"
              width={280}
              height={86}
              className="mb-4 h-11 w-auto"
              decoding="async"
            />
            <p className="max-w-sm text-sm leading-relaxed text-gray-300">
              Pan-India 3PL &amp; owned fleet across major industrial and port corridors, powered by our Domestic &amp; EXIM Agentic TMS, 0% TranZfort marketplace, and local NAN-C AI.
            </p>

            {/* Compact direct contact links */}
            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <a
                href={`tel:${COMPANY_PHONE_TEL}`}
                className="inline-flex w-fit items-center gap-2.5 text-gray-300 transition-colors hover:text-white"
                onClick={() => trackEvent("cta_call", { placement: "footer" })}
              >
                <Phone className="shrink-0 text-accent" size={15} />
                <span>{COMPANY_PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2.5 text-gray-300 transition-colors hover:text-[#25D366]"
                onClick={() => trackEvent("cta_whatsapp", { placement: "footer" })}
              >
                <MessageCircle className="shrink-0 text-[#25D366]" size={15} />
                <span>WhatsApp Dispatch Desk</span>
              </a>
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="inline-flex w-fit items-center gap-2.5 text-gray-300 transition-colors hover:text-white"
                onClick={() => trackEvent("cta_mailto", { placement: "footer" })}
              >
                <Mail className="shrink-0 text-accent" size={15} />
                <span>{COMPANY_EMAIL}</span>
              </a>
            </div>

            {/* Social icons + Google Play badge cleanly anchored with brand */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2" aria-label="ZAFTYS on social media">
                {footerSocialLinks.map((item) => {
                  const Icon = socialIcons[item.id];
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                      aria-label={item.label}
                      onClick={() => trackEvent("cta_social", { placement: `footer-${item.id}` })}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <TranZfortPlayBadge placement="footer-social" />
                <a
                  href={externalLinks.tmsDesktopWin}
                  download
                  onClick={() => trackEvent("cta_desktop_download", { placement: "footer-badge", os: "windows" })}
                  className="inline-flex h-[40px] items-center gap-2 rounded-md border border-white/20 bg-black px-3 text-left text-white transition-colors hover:border-accent hover:bg-white/10"
                >
                  <Download size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  <span className="leading-tight">
                    <span className="block text-[9px] uppercase tracking-wider text-gray-300">
                      Windows (.exe)
                    </span>
                    <span className="block text-xs font-semibold">ZAFTYS Desktop</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* 4 Balanced Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:gap-6">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-widest text-white">
                  {column.title}
                </h4>
                <ul className="space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-gray-300 transition-colors hover:text-accent"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                  {column.title === "Network" ? (
                    <li>
                      <a
                        href={externalLinks.tranzfort}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent-light transition-colors hover:text-white"
                        onClick={() =>
                          trackEvent("cta_tranzfort", { placement: "footer-links", intent: "website" })
                        }
                      >
                        tranzfort.com <ArrowRight size={12} />
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Slim Newsletter Strip */}
        <div className="mt-10 flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-heading text-sm font-bold text-white">
              Freight &amp; TMS updates, zero spam.
            </h3>
            <p className="text-xs text-gray-400">
              Occasional lane insights and product releases. Unsubscribe anytime at {SUBSCRIBERS_EMAIL}.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <Input
              type="email"
              placeholder="Enter your work email"
              className="h-10 border-white/15 bg-white/5 text-sm text-white placeholder:text-gray-400"
              value={email}
              onChange={handleChange}
              required
            />
            <Button type="submit" variant="accent" size="sm" className="h-10 shrink-0 px-5" disabled={isSubmitting}>
              {isSubmitting ? "Joining..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>

      {/* Clean Single-Line Legal Bar (keeps Registered HQ valid for NAP without dominating Column 1) */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="container mx-auto container-padding py-5">
          <div className="flex flex-col items-start justify-between gap-3 text-xs text-gray-400 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {brandEntity.brandName}. Operated by {legalEntity.name}.{" "}
              {legalEntity.credentialsLong}. Registered HQ: Old Town, Badnera, Amravati 444701, Maharashtra.
            </p>
            <div className="flex flex-wrap gap-5 shrink-0">
              {legal.map((item) => (
                <Link key={item.name} to={item.path} className="transition-colors hover:text-white">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
