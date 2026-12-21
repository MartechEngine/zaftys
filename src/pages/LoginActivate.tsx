import { Link, useLocation, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import SEO from "@/components/SEO";
import {
  COMPANY_EMAIL,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
  WHATSAPP_TMS_ACTIVATE_MESSAGE,
  externalLinks,
  mailtoCompany,
} from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";

const SOURCE_COPY: Record<
  string,
  { badge: string; heading: string; lead: string }
> = {
  google: {
    badge: "Google Sign-In Activation",
    heading: "Activate your ZAFTYS TMS workspace",
    lead: "Google sign-in is provisioned per verified transport organisation. Contact our onboarding desk to activate your company admin credentials and workspace URL.",
  },
  forgot: {
    badge: "Credential Recovery & Activation",
    heading: "Reset or activate your workspace credentials",
    lead: "For security, password resets and new seat activations are verified directly by the ZAFTYS Onboarding Desk.",
  },
  email: {
    badge: "Verified Access Only",
    heading: "Verify & activate your ZAFTYS AI TMS credentials",
    lead: "ZAFTYS TMS does not have direct self-signup: we approve users after quick verification on WhatsApp. Or verify as a Supplier inside the TranZfort Android app (Google Play), and the exact same login works on app.zaftys.com.",
  },
};

const LoginActivate = () => {
  const [params] = useSearchParams();
  const location = useLocation();
  const state = (location.state ?? {}) as { source?: string; mode?: string; email?: string };
  const source = state.source ?? params.get("source") ?? "email";
  const mode = (state.mode ?? params.get("mode")) === "seat" ? "Team seat" : "Company admin";
  const email = (state.email ?? params.get("email") ?? "").trim();

  const copy = SOURCE_COPY[source] ?? SOURCE_COPY.email;

  const whatsappMessage = [
    WHATSAPP_TMS_ACTIVATE_MESSAGE.trim(),
    `Access type: ${mode}`,
    email ? `Work email: ${email}` : "Work email:",
    `Sign-in method: ${source === "google" ? "Google Sign-In" : source === "forgot" ? "Password reset / recovery" : "Email & password"}`,
  ].join("\n");

  const emailSubject = "Activate ZAFTYS TMS Workspace Credentials";
  const emailBody = [
    "Hi ZAFTYS Team,",
    "",
    "Please activate our ZAFTYS TMS workspace credentials.",
    "",
    `Access type: ${mode}`,
    `Work email: ${email || "[Enter your work email]"}`,
    `Sign-in method: ${source === "google" ? "Google Sign-In" : source === "forgot" ? "Password reset / recovery" : "Email & password"}`,
    "Company name:",
    "City / Fleet size:",
    "Phone / WhatsApp:",
  ].join("\n");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f1f5f9] text-navy">
      <SEO
        title={pageSeo.loginActivate.title}
        description={pageSeo.loginActivate.description}
        noindex
      />

      {/* Soft radial teal + navy glow & subtle 28px grid hatch matching /login */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 12% 18%, rgba(13,148,136,0.16), transparent 55%), radial-gradient(ellipse 70% 50% at 88% 82%, rgba(15,23,42,0.09), transparent 50%), #f1f5f9",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-stretch px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full flex-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 5-col Brand & Activation Checklist */}
          <aside className="relative hidden overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-8 shadow-[10px_10px_28px_rgba(15,23,42,0.08),-8px_-8px_24px_rgba(255,255,255,0.9)] backdrop-blur-md lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
            <div>
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-base font-bold text-white shadow-sm">
                  Z
                </div>
                <div>
                  <p className="font-heading text-base font-bold tracking-wide text-navy">ZAFTYS</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Transport OS
                  </p>
                </div>
              </Link>

              <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                Onboarding Desk
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy xl:text-4xl">
                Verified Workspace Provisioning
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy/75">
                Every ZAFTYS TMS organisation gets an isolated workspace (1 user on $0 Solo, 5
                seats on Team) with Print Studio LR/Bilty templates, party ledger, and GST freight billing.
              </p>

              <ol className="mt-6 space-y-3 text-xs text-navy/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-700" />
                  <span>
                    <strong className="text-navy">1. Reach our desk</strong> via WhatsApp or{" "}
                    {COMPANY_EMAIL} with your company name and work email.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-700" />
                  <span>
                    <strong className="text-navy">2. Fast verification</strong> for your GSTIN,
                    branch LR prefix, and Google or email admin login.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-700" />
                  <span>
                    <strong className="text-navy">3. Go live same day</strong> with $0 Solo
                    (Domestic or EXIM + free local NAN-C AI) or Team ($79/$179/mo).
                  </span>
                </li>
              </ol>
            </div>

            <div className="space-y-3 pt-6">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-100/80 p-4 shadow-inner">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                  <ShieldCheck size={13} /> Direct Desk Support
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Prefer to try our no-login tools first? Generate branded 3-copy LR/Bilty PDFs and
                  freight calculations right away on{" "}
                  <Link to={paths.freeTools} className="font-semibold text-navy underline">
                    Free Tools
                  </Link>
                  .
                </p>
              </div>

              <Link
                to={paths.login}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
              >
                <ArrowLeft size={13} /> Back to Sign In
              </Link>
            </div>
          </aside>

          {/* Right 7-col Activation Action Card */}
          <main className="flex items-center lg:col-span-7">
            <section className="w-full rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[10px_10px_28px_rgba(15,23,42,0.08),-8px_-8px_24px_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-8">
              <div className="mb-6 flex items-center justify-between lg:hidden">
                <Link to="/" className="inline-flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-white">
                    Z
                  </div>
                  <span className="font-heading text-base font-bold text-navy">ZAFTYS TMS</span>
                </Link>
                <Link
                  to={paths.login}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-navy"
                >
                  <ArrowLeft size={13} /> Sign In
                </Link>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-800">
                <UserCheck size={13} /> {copy.badge}
              </span>

              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {copy.heading}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {copy.lead}
              </p>

              {/* Context pill showing captured mode / email */}
              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-xs text-navy/80">
                <span className="font-semibold text-navy">Requested access:</span>
                <span className="rounded-lg bg-white px-2.5 py-0.5 font-semibold text-teal-800 shadow-sm">
                  {mode}
                </span>
                {email && (
                  <span className="rounded-lg bg-white px-2.5 py-0.5 font-mono text-[11px] text-navy shadow-sm">
                    {email}
                  </span>
                )}
              </div>

              {/* Primary Live CTAs: WhatsApp + Email */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <WhatsAppButton
                  label="Activate on WhatsApp"
                  message={whatsappMessage}
                  placement="login_activate_whatsapp"
                  size="lg"
                  className="h-12 w-full rounded-xl font-semibold"
                />

                <Button
                  asChild
                  variant="accent"
                  size="lg"
                  className="h-12 w-full rounded-xl font-semibold"
                >
                  <a href={mailtoCompany(emailSubject, emailBody)}>
                    <Mail size={17} /> Email {COMPANY_EMAIL}
                  </a>
                </Button>
              </div>

              {/* Secondary Live Channels: Contact Desk Form + Direct Call */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  variant="outline"
                  className="h-11 w-full rounded-xl border-slate-200 bg-white font-semibold text-navy hover:bg-slate-50"
                >
                  <Link to={`${paths.contact}?intent=demo`}>
                    <Sparkles size={15} className="text-teal-700" /> Open Live Contact Form
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-11 w-full rounded-xl border-slate-200 bg-white font-semibold text-navy hover:bg-slate-50"
                >
                  <a href={`tel:${COMPANY_PHONE_TEL}`}>
                    <Phone size={15} className="text-teal-700" /> Call {COMPANY_PHONE_DISPLAY}
                  </a>
                </Button>
              </div>

              {/* Direct Info Strip */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs text-muted-foreground">
                <p className="font-semibold text-navy">
                  Already verified as a Supplier on TranZfort?
                </p>
                <p className="mt-1 leading-relaxed">
                  Your verified TranZfort Supplier auth works directly on{" "}
                  <a
                    href={externalLinks.app}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-teal-800 underline"
                  >
                    app.zaftys.com
                  </a>
                  . Not on TranZfort yet?{" "}
                  <a
                    href={externalLinks.tranzfortPlayStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-teal-800 underline"
                  >
                    Download TranZfort on Google Play →
                  </a>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs text-muted-foreground">
                <Link
                  to={paths.login}
                  className="inline-flex items-center gap-1.5 font-semibold text-navy hover:underline"
                >
                  <ArrowLeft size={13} /> Back to Sign In
                </Link>
                <div className="flex flex-wrap items-center gap-4">
                  <Link to={paths.pricing} className="font-semibold text-teal-700 hover:underline">
                    View $0 Solo &amp; Team Pricing
                  </Link>
                  <Link to={paths.freeTools} className="hover:text-navy hover:underline">
                    Try Free Tools
                  </Link>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default LoginActivate;
