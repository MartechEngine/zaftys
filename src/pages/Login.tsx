import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Download, KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { externalLinks, whatsappUrl, WHATSAPP_TMS_FREE_VERIFY_MESSAGE } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";

/**
 * Direct handoff to live ZAFTYS TMS auth (app.zaftys.com/login & /request-access).
 * Preserves noindex /login route without duplicating login forms on zaftys.com.
 */
const Login = () => {
  return (
    <div className="min-h-screen bg-surface text-navy">
      <SEO title={pageSeo.login.title} description={pageSeo.login.description} noindex />

      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-16 sm:px-6">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
          >
            <ArrowLeft size={14} /> Back to zaftys.com
          </Link>
        </div>

        <div className="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-navy">
            <ShieldCheck size={14} className="text-accent" />
            Live Workspace Portal · app.zaftys.com
          </div>

          <h1 className="font-heading text-3xl font-bold tracking-tight text-navy">
            Sign in or request access to ZAFTYS TMS
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Workspace authentication and vetted B2B onboarding run directly inside{" "}
            <span className="font-semibold text-navy">app.zaftys.com</span>. Existing team seats can sign in immediately; new Solo, Team, and Enterprise workspaces are verified within 1 business day (company name &amp; phone/GST check) to keep the network spam-free.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg" className="font-semibold">
              <a href={`${externalLinks.app}/login`} target="_blank" rel="noopener noreferrer">
                Login <ArrowRight className="ml-2" size={16} />
              </a>
            </Button>
            <Button asChild variant="outline-brand" size="lg" className="font-semibold">
              <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                <KeyRound className="mr-2" size={16} /> Signup
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <a
              href={externalLinks.tmsDesktopWin}
              download
              onClick={() => trackEvent("cta_desktop_download", { placement: "login-page", os: "windows" })}
              className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-accent"
            >
              <Download size={14} /> Download Windows Desktop (.exe)
            </a>
            <a
              href={whatsappUrl(WHATSAPP_TMS_FREE_VERIFY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy hover:text-accent"
            >
              Need onboarding help? Message WhatsApp Desk
            </a>
            <Link to={paths.pricing} className="font-semibold text-navy hover:text-accent">
              View Pricing ($0 / $79 / $179)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
