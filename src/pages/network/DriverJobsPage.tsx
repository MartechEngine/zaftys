import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Truck,
  UserCheck,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { Button } from "@/components/ui/button";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import heroNetwork from "@/assets/hero-network.webp";
import { externalLinks } from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { paths } from "@/lib/site-paths";

const driverGuarantees = [
  {
    icon: ShieldCheck,
    title: "$0 Fee · 0% Commission Forever",
    body: "100% free for commercial drivers and fleet owners. Zero registration charges, zero agent cuts, and $0 monthly fees.",
  },
  {
    icon: Truck,
    title: "No Truck or RC Verification Required",
    body: "Searching for a driving job does not require owning a truck or uploading any vehicle RC. Sign up as a driver in seconds.",
  },
  {
    icon: Lock,
    title: "Private Licence (Only Shared When You Apply)",
    body: "Driving Licence upload is optional and never public. Your DL is visible only to the specific job owner whose vacancy you apply to.",
  },
] as const;

const vehicleJobCategories = [
  {
    title: "40ft Trailer & Multi-Axle Heavy Driver Jobs",
    badge: "HMV / Trailer",
    lanes: "JNPT, Navi Mumbai, Kalamboli, Wada, Hazira, Mundra, Raipur & Durg",
    body: "Port ISO container trailers (20ft/40ft), steel coil flatbeds, semi-low-bed trailers, and long-haul multi-axle tractors.",
  },
  {
    title: "32ft SXL / MXL Container Truck Driver Jobs",
    badge: "32ft Closed Body",
    lanes: "Mumbai, Bhiwandi, Pune (Chakan), Aurangabad, Nagpur & Delhi NCR",
    body: "Single-axle (SXL) and multi-axle (MXL) sealed container trucks running express highway linehaul, auto OEM, and FMCG contracts.",
  },
  {
    title: "12W to 18W Open Body & Bulk Tipper Driver Jobs",
    badge: "Open / Tipper",
    lanes: "Jalna, Nagpur, Hinganghat, Chandrapur, Wani, Raipur, Durg & Korba",
    body: "Heavy rigid open-body trucks and hydraulic tippers hauling TMT steel, cement, thermal coal, minerals, and industrial bulk.",
  },
  {
    title: "14ft to 24ft LCV & ICV Regional Driver Jobs",
    badge: "LCV / ICV",
    lanes: "Mumbai, Navi Mumbai, Taloja, Wada (Palghar), Pune, Vapi & Silvassa",
    body: "Regional MIDC industrial distribution, port-to-warehouse shuttles, and daily feeder routes with predictable home-time.",
  },
] as const;

const activeHubs = [
  "Mumbai & Bhiwandi",
  "Navi Mumbai (Kalamboli / Taloja)",
  "JNPT (Nhava Sheva)",
  "Wada (Palghar)",
  "Pune (Chakan / Ranjangaon)",
  "Chhatrapati Sambhajinagar (Aurangabad)",
  "Jalna Steel MIDC",
  "Nagpur (Butibori / MIHAN)",
  "Hinganghat & Wardha",
  "Chandrapur & Wani",
  "Hazira & Surat",
  "Vapi & Silvassa",
  "Raipur, Durg & Bhilai",
  "Mundra & Kandla",
  "Bellary (Ballari)",
  "Delhi NCR",
] as const;

const driverFaqs = [
  {
    question: "Do truck drivers need a truck or RC verification to find jobs on TranZfort?",
    answer:
      "No. Commercial drivers searching for driving jobs sign up 100% free on the TranZfort Android app without owning a truck or submitting any vehicle RC verification.",
  },
  {
    question: "Who can see my Driving Licence (DL) when I apply for a driver job?",
    answer:
      "Your Driving Licence photo is never public. Uploading a DL is optional, and when submitted on an application it is shared strictly with that specific job's verified fleet owner via an expiring private link.",
  },
  {
    question: "Are there any registration fees, commissions, or monthly charges for drivers?",
    answer:
      "Never. TranZfort charges $0 registration fees, $0 monthly charges, and 0% commission from drivers, truckers, and fleet owners.",
  },
  {
    question: "How can transport companies and fleet owners hire commercial drivers?",
    answer:
      "Verified fleet owners and transport offices can post commercial driver vacancies free inside ZAFTYS TMS (/network/jobs, live today) or through the TranZfort Android app (driver hiring rollout in v2.2), review applicants directly, and onboard hired drivers to their fleet in one click.",
  },
];

export default function DriverJobsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={pageSeo.driverJobs.title}
        description={pageSeo.driverJobs.description}
        canonical={paths.network.driverJobs}
        schema={[
          faqPageSchema(driverFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "TranZfort Network", path: paths.network.tranzfort },
            { name: "Truck Driver Jobs & Hiring", path: paths.network.driverJobs },
          ]),
        ]}
      />

      <PageHero
        badge="TranZfort Free Driver Jobs & Fleet Hiring · $0 Fee · No RC Needed"
        title="Heavy Truck, 32ft Container & Trailer Driver Jobs on TranZfort."
        description="Download the free TranZfort Android app to find verified HMV, trailer, 32ft container, and open-truck driving jobs across Maharashtra, Gujarat, Chhattisgarh, and pan-India. No truck or RC required, and your Driving Licence only goes to the job owner you apply to."
        imageSrc={heroNetwork}
        imageAlt="Commercial heavy truck and container trailer drivers across Indian highway corridors"
      >
        <CTAGroup className="justify-start sm:justify-start">
          <TranZfortAppCta
            label="Download TranZfort App (Find Jobs)"
            placement="driver-jobs-hero"
            variant="accent"
            showArrow
          />
          <Button asChild size="lg" variant="on-dark-outline">
            <a href="#hire-drivers">
              Fleet Owners: Hire Drivers Free <ArrowRight className="ml-2" size={16} />
            </a>
          </Button>
        </CTAGroup>
      </PageHero>

      {/* 3 Guarantees Strip */}
      <section className="border-b border-border bg-white py-12">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-5 md:grid-cols-3">
            {driverGuarantees.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-6 shadow-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-white text-accent">
                    <Icon size={20} />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-navy">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Driver Application Flow -> Direct to TranZfort App */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              For Commercial Drivers · Direct on Android
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-4xl">
              Apply for verified driving jobs in 3 simple steps
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Built for HMV, trailer, container, tipper, and LCV drivers with Hindi and English voice support on Android.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                Step 1 · Free Install
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Download TranZfort &amp; Choose Driver
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Install TranZfort from Google Play and sign in with your mobile number. No truck RC, GST, or broker referral is needed for driver job seekers.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                Step 2 · 10-Second Driver Card
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Select Your Truck Type &amp; Home Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Pick your experience, preferred vehicle class (40ft trailer, 32ft SXL/MXL, 12W-18W open/tipper, or LCV), and preferred corridor cities.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <span className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                Step 3 · Private Direct Apply
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                Apply Directly to Fleet Owners
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Tap to apply directly to verified transport companies. Optional DL upload goes strictly to the specific employer you apply to, never to a public list.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <TranZfortAppCta
              label="Download TranZfort on Google Play ($0 Free)"
              placement="driver-jobs-steps"
              variant="accent"
              showArrow
            />
          </div>
        </div>
      </section>

      {/* Vehicle Categories & Active Corridors */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              High-Demand Commercial Categories
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-4xl">
              Truck &amp; trailer driver vacancies across key industrial belts
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Active hiring demand across Western India ports, Maharashtra MIDCs, South Gujarat, and Central India steel and mining corridors.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {vehicleJobCategories.map((cat) => (
              <article
                key={cat.title}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {cat.badge}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">$0 Fee · Direct Fleet</span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-navy">{cat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.body}</p>
                </div>
                <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-navy/80">
                  <span className="font-bold text-navy">Top Hubs:</span> {cat.lanes}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border bg-surface p-6">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
              <MapPin size={15} className="text-accent" />
              Active Driver Hiring Hubs &amp; Industrial Corridors
            </p>
            <div className="flex flex-wrap gap-2">
              {activeHubs.map((hub) => (
                <span
                  key={hub}
                  className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-navy"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Owners & Transporters Hiring Section */}
      <section id="hire-drivers" className="section-padding scroll-mt-24 bg-navy text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-light/40 bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-light">
                <UserCheck size={14} /> For Fleet Owners &amp; Transport Companies
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold md:text-4xl">
                Hire verified HMV, trailer &amp; container drivers at $0 cost.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-gray-300">
                Stop losing days to parked trucks and unverified broker referrals. Post commercial driver vacancies free from ZAFTYS TMS (/network/jobs, live today) or the TranZfort app, review private applicant DL details securely, call candidates directly, and add hired drivers to your fleet registry in one click.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>Post vacancies by vehicle class, corridor, salary band, and home hub in 45 seconds</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>Inspect applicant DL photos privately (5-minute signed access only for your job post)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>One-click &quot;+ Add to TMS Fleet&quot; syncs driver records straight into dispatch pre-flight checks</span>
                </li>
              </ul>

              <CTAGroup className="mt-7 justify-start">
                <Button asChild size="lg" variant="accent" className="font-semibold">
                  <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                    <KeyRound size={16} className="mr-2" /> Post Driver Job via TMS ($0 Solo)
                  </a>
                </Button>
                <TranZfortAppCta
                  label="Get TranZfort App"
                  placement="driver-jobs-fleet"
                  variant="on-dark-outline"
                />
              </CTAGroup>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-light">
                <Smartphone size={15} /> Direct App vs. TMS Hiring Desk
              </div>
              <div className="mt-4 space-y-4 text-sm">
                <div className="rounded-xl border border-white/10 bg-navy/80 p-4">
                  <p className="font-heading font-bold text-white">Drivers Looking for Jobs</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-300">
                    Use the free TranZfort Android app. Zero RC verification, instant Driver Card, and private DL control.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-navy/80 p-4">
                  <p className="font-heading font-bold text-white">Transporters &amp; Fleet Owners</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-300">
                    Post vacancies live today from ZAFTYS TMS (/network/jobs) on $0 Solo or Team plans, or manage loads and driver discovery on TranZfort.
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4 text-xs text-gray-300">
                Also looking for return loads?{" "}
                <Link to={paths.network.tranzfort} className="font-semibold text-white underline hover:text-accent-light">
                  Explore TranZfort 0% Load Board →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-4xl">
          <h2 className="text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Commercial Driver Jobs &amp; Hiring FAQs
          </h2>
          <div className="mt-8 space-y-4">
            {driverFaqs.map((f) => (
              <article key={f.question} className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-heading text-base font-bold text-navy">{f.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
