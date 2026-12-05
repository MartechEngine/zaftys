import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import { COMPANY_EMAIL, mailtoCompany } from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";

type LoginMode = "admin" | "seat";

/**
 * Marketing bridge to ZAFTYS TMS auth: mirrors the 2-column AuthShell UI/UX
 * of the ZAFTYS-TMS web app (Company admin + Team seat dual-mode sign-in).
 */
const Login = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<LoginMode>("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function switchMode(next: LoginMode) {
    setMode(next);
    setEmail("");
    setPassword("");
  }

  function buildActivateUrl(source: "google" | "email" | "forgot") {
    const query = new URLSearchParams({ source, mode });
    if (email.trim()) query.set("email", email.trim());
    return `${paths.loginActivate}?${query.toString()}`;
  }

  function continueWithGoogle() {
    navigate(buildActivateUrl("google"));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    navigate(buildActivateUrl("email"));
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f1f5f9] text-navy">
      <SEO title={pageSeo.login.title} description={pageSeo.login.description} noindex />

      {/* Soft radial teal + navy glow & subtle 28px grid hatch matching ZAFTYS-TMS AuthShell */}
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
          {/* Left 5-col Brand & Workspace Info Card (Desktop) */}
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
                Sign in
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy xl:text-4xl">
                ZAFTYS TMS
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy/75">
                Same trip data for dispatch, Print Studio LR/Bilty, fleet expenses, and GST billing.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-100/80 p-4 shadow-inner">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                  <ShieldCheck size={13} /> Workspace Access
                </p>
                <p className="mt-1.5 text-sm font-semibold text-navy">
                  Company admins and invited team seats sign in with activated ZAFTYS credentials.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Access is provisioned for verified transport organisations (5 seats included from
                  ₹2,999/mo).
                </p>
              </div>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
              >
                <ArrowLeft size={13} /> Back to zaftys.com
              </Link>
            </div>
          </aside>

          {/* Right 7-col Auth Form Card */}
          <main className="flex items-center lg:col-span-7">
            <section className="w-full rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[10px_10px_28px_rgba(15,23,42,0.08),-8px_-8px_24px_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-8">
              <div className="mb-6 flex items-center justify-between lg:hidden">
                <Link to="/" className="inline-flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-white">
                    Z
                  </div>
                  <span className="font-heading text-base font-bold text-navy">ZAFTYS TMS</span>
                </Link>
                <Link to="/" className="text-xs font-semibold text-muted-foreground hover:text-navy">
                  Home
                </Link>
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Sign in</p>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy">
                Welcome to ZAFTYS TMS
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
                Company admins sign in with their verified workspace account. Team seats use
                invited workspace credentials.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Dual-Mode Pill Toggle */}
                <div
                  className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/90 p-1 shadow-inner"
                  role="tablist"
                  aria-label="Login mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "admin"}
                    onClick={() => switchMode("admin")}
                    className={`min-h-[42px] rounded-xl px-3 text-xs font-bold uppercase tracking-wide transition-all ${
                      mode === "admin"
                        ? "bg-white text-navy shadow-sm"
                        : "text-muted-foreground hover:text-navy"
                    }`}
                  >
                    Company admin
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "seat"}
                    onClick={() => switchMode("seat")}
                    className={`min-h-[42px] rounded-xl px-3 text-xs font-bold uppercase tracking-wide transition-all ${
                      mode === "seat"
                        ? "bg-white text-navy shadow-sm"
                        : "text-muted-foreground hover:text-navy"
                    }`}
                  >
                    Team seat
                  </button>
                </div>

                {mode === "admin" ? (
                  <div className="space-y-3">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Sign in as your company admin account. There is no public signup. Access is
                      provisioned for verified organisations.
                    </p>
                    <Button
                      type="button"
                      className="h-11 w-full rounded-xl bg-teal-600 font-semibold text-white hover:bg-teal-700"
                      onClick={continueWithGoogle}
                    >
                      Continue with Google
                    </Button>
                    <div className="flex items-center gap-3 py-1">
                      <div className="h-px flex-1 bg-slate-200" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        or email
                      </span>
                      <div className="h-px flex-1 bg-slate-200" />
                    </div>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Team seats for your workspace. Invited dispatchers and billing operators sign
                    in here with the credentials shared by your company admin.
                  </p>
                )}

                <div className="space-y-3.5">
                  <div>
                    <label htmlFor="email" className="mb-1 block text-xs font-semibold text-navy">
                      Work Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/70 focus-visible:bg-white"
                      required
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label htmlFor="password" className="text-xs font-semibold text-navy">
                        Password
                      </label>
                      <Link
                        to={buildActivateUrl("forgot")}
                        className="text-xs font-semibold text-teal-700 hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="h-11 rounded-xl border-slate-200 bg-slate-50/70 pr-10 focus-visible:bg-white"
                        required
                      />
                      <button
                        type="button"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="h-11 w-full rounded-xl font-semibold"
                >
                  Sign in to ZAFTYS TMS
                </Button>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 text-xs text-muted-foreground">
                  <span>
                    New organisation?{" "}
                    <Link to={`${paths.contact}?intent=demo`} className="font-semibold text-navy hover:underline">
                      Request TMS Demo
                    </Link>
                  </span>
                  <a href={mailtoCompany} className="hover:text-navy hover:underline">
                    {COMPANY_EMAIL}
                  </a>
                </div>
              </form>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Login;
