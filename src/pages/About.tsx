import { Link } from "react-router-dom";
import { ArrowRight, Eye, FileText, MapPin, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import heroAbout from "@/assets/hero-about.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { HeroEmailButton } from "@/components/HeroEmailButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CTAGroup } from "@/components/CTAGroup";
import { pageSeo } from "@/lib/page-seo";
import {
  COMPANY_EMAIL,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
  companyAddress,
} from "@/lib/constants";
import { aboutPageCopy, aboutProfileMail } from "@/lib/about-page-copy";
import { organizationSchema, localBusinessSchema, breadcrumbSchema } from "@/lib/schema";
import { paths } from "@/lib/site-paths";

const About = () => {
  const c = aboutPageCopy;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.about.title}
        description={pageSeo.about.description}
        canonical={paths.about}
        schema={[
          organizationSchema,
          localBusinessSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: paths.about },
          ]),
        ]}
      />

      <PageHero
        badge={c.hero.badge}
        title={c.hero.h1}
        description={c.hero.lead}
        imageSrc={heroAbout}
        imageAlt={pageHeroAlts.about}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <WhatsAppButton label={c.finalCta.primaryLabel} />
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.logistics.hub}>
              {c.finalCta.tertiaryLabel}
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      {/* Entity facts for Knowledge Graph / brand recognition */}
      <section aria-labelledby="about-entity-heading" className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-[90rem] px-5 py-12 md:px-10 md:py-14 lg:px-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.entity.eyebrow}
            </p>
            <h2
              id="about-entity-heading"
              className="font-heading text-2xl font-bold text-navy md:text-3xl"
            >
              {c.entity.h2}
            </h2>
          </div>
          <dl className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-5 text-left">
              <dt className="font-heading text-sm font-bold text-navy">Brand</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.entity.brand}</dd>
            </div>
            <div className="rounded-xl border border-border bg-white p-5 text-left">
              <dt className="font-heading text-sm font-bold text-navy">Operating name</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.entity.legal}</dd>
            </div>
            <div className="rounded-xl border border-border bg-white p-5 text-left">
              <dt className="font-heading text-sm font-bold text-navy">Headquarters</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.entity.hq}</dd>
            </div>
            <div className="rounded-xl border border-border bg-white p-5 text-left">
              <dt className="font-heading text-sm font-bold text-navy">Scope</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.entity.scope}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section className="border-t border-border bg-white">
        <div className="mx-auto w-full max-w-[90rem] px-5 py-12 md:px-10 md:py-16 lg:px-14">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.story.eyebrow}
            </p>
            <h2 className="font-heading text-3xl font-bold text-navy md:text-4xl md:leading-tight">
              {c.story.h2}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {c.story.lead}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.story.cards.map((card, i) => (
              <article
                key={card.title}
                className="flex flex-col rounded-xl border border-border bg-surface p-6 md:min-h-[200px] md:p-8"
              >
                <p className="mb-4 font-heading text-xs font-bold tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-xl font-bold text-navy">{card.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="border-t border-border bg-surface px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.heritage.eyebrow}
            </p>
            <h2 className="mb-2 font-heading text-2xl font-bold text-navy md:text-3xl">{c.heritage.h2}</h2>
            <p className="text-muted-foreground">{c.heritage.lead}</p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute left-0 right-0 top-[1.15rem] hidden h-px bg-gradient-to-r from-primary/30 via-accent/50 to-primary/20 lg:block" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.milestones.map((m, i) => (
                <div key={m.year} className="relative">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-accent bg-white font-heading text-xs font-bold text-navy shadow-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-xs font-bold tracking-wider text-accent">
                      {m.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="border-t border-border bg-navy px-5 py-12 text-white md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
              {c.operate.eyebrow}
            </p>
            <h2 className="mb-2 font-heading text-3xl font-bold">{c.operate.h2}</h2>
            <p className="text-gray-300">{c.operate.lead}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {c.operate.pillars.map((p, i) => (
              <div
                key={p.title}
                className="group relative overflow-hidden rounded-xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 transition hover:border-accent/40"
              >
                <p className="mb-3 font-heading text-xs font-bold tracking-wider text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{p.desc}</p>
                <Link
                  to={p.path}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-accent hover:underline"
                >
                  {p.linkLabel} <ArrowRight className="ml-1" size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we solve - problem + how */}
      <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.challenges.eyebrow}
            </p>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              {c.challenges.h2}
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {c.challenges.items.map((item, i) => (
              <li key={item.problem} className="rounded-xl border border-border bg-surface p-5 md:p-6">
                <p className="font-heading text-xs font-bold tracking-[0.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-heading text-base font-bold text-navy">{item.problem}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.how}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Desk */}
      <section className="border-t border-border bg-surface px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.desk.eyebrow}
            </p>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">{c.desk.h2}</h2>
            <p className="mt-3 text-muted-foreground">{c.desk.lead}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.desk.points.map((point, i) => (
              <article
                key={point.title}
                className="flex flex-col rounded-xl border border-border bg-white p-6"
              >
                <p className="mb-3 font-heading text-xs font-bold tracking-[0.18em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-lg font-bold text-navy">{point.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {point.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-border bg-white px-6 py-5 text-center md:px-8">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-primary">
              <MapPin size={18} aria-hidden />
            </div>
            <p className="font-heading text-sm font-bold text-navy">
              {companyAddress.line1}, {companyAddress.line2}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{companyAddress.line3}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              <a className="font-semibold text-primary hover:underline" href={`tel:${COMPANY_PHONE_TEL}`}>
                {COMPANY_PHONE_DISPLAY}
              </a>
              {" · "}
              <a className="font-semibold text-primary hover:underline" href={`mailto:${COMPANY_EMAIL}`}>
                {COMPANY_EMAIL}
              </a>
            </p>
          </div>

          <CTAGroup className="mt-8 justify-center">
            <WhatsAppButton label={c.desk.ctaPrimary} placement="about-desk" />
            <Button asChild variant="outline-brand">
              <Link to={paths.logistics.corridors}>Routes & Corridors</Link>
            </Button>
            <Button asChild variant="outline-brand">
              <Link to={paths.fleet}>{c.desk.ctaSecondary}</Link>
            </Button>
            <Button asChild variant="outline-brand">
              <Link to={paths.logistics.hub}>
                {c.desk.ctaTertiary} <ArrowRight className="ml-2" size={16} />
              </Link>
            </Button>
          </CTAGroup>
        </div>
      </section>

      {/* Partners - softened */}
      <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {c.clients.eyebrow}
            </p>
            <h2 className="mb-3 font-heading text-xl font-bold text-navy md:text-2xl">
              {c.clients.h2}
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">{c.clients.lead}</p>
          </div>

          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14 md:gap-x-16">
            {c.clients.partners.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-14 w-36 items-center justify-center sm:h-16 sm:w-44"
                  aria-label={`${partner.name} (opens in a new tab)`}
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={160}
                    height={48}
                    className="h-10 w-full object-contain object-center opacity-80 transition duration-200 group-hover:opacity-100 sm:h-12"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Company profile CTA - after trust is built */}
      <section className="border-t border-border bg-surface px-5 py-10 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-8 text-white md:flex md:items-center md:justify-between md:gap-8 md:px-10 md:py-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 60% 80% at 100% 0%, hsl(25 100% 55% / 0.35), transparent 55%)",
              }}
            />
            <div className="relative flex gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-accent">
                <FileText size={22} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {c.profileCta.eyebrow}
                </p>
                <h2 className="mt-1 font-heading text-xl font-bold md:text-2xl">{c.profileCta.h2}</h2>
                <p className="mt-2 max-w-xl text-sm text-gray-300 md:text-base">{c.profileCta.lead}</p>
                <p className="mt-2 text-xs text-gray-400">{c.profileCta.note}</p>
              </div>
            </div>
            <div className="relative mt-6 shrink-0 md:mt-0">
              <HeroEmailButton
                label={c.profileCta.buttonLabel}
                subject={aboutProfileMail.subject}
                body={aboutProfileMail.body}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <div className="rounded-xl border-t-4 border-primary bg-surface px-6 py-7 md:px-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Target size={20} />
            </div>
            <h3 className="mb-3 font-heading text-xl font-bold text-navy">{c.mission.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{c.mission.body}</p>
          </div>
          <div className="rounded-xl border-t-4 border-accent bg-surface px-6 py-7 md:px-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 text-accent">
              <Eye size={20} />
            </div>
            <h3 className="mb-3 font-heading text-xl font-bold text-navy">{c.vision.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{c.vision.body}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-border bg-navy px-5 py-12 text-white md:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="mb-2 font-heading text-3xl font-bold md:text-4xl">{c.values.h2}</h2>
            <p className="text-gray-300">{c.values.lead}</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {c.values.items.map((v) => (
              <div key={v.title} className="bg-navy p-5 md:p-6">
                <h3 className="font-heading text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta-band text-center">
        <div className="container mx-auto max-w-3xl container-padding">
          <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl">{c.finalCta.h2}</h2>
          <p className="mb-4 text-lg text-gray-200">{c.finalCta.lead}</p>
          <p className="mb-8 text-sm text-gray-400">
            {companyAddress.line1}, {companyAddress.line2}, {companyAddress.line3}
            {" · "}
            <a className="text-accent hover:underline" href={`tel:${COMPANY_PHONE_TEL}`}>
              {COMPANY_PHONE_DISPLAY}
            </a>
            {" · "}
            <a className="text-accent hover:underline" href={`mailto:${COMPANY_EMAIL}`}>
              {COMPANY_EMAIL}
            </a>
          </p>
          <CTAGroup>
            <WhatsAppButton label={c.finalCta.primaryLabel} />
            <HeroEmailButton
              label={c.finalCta.secondaryLabel}
              subject={aboutProfileMail.subject}
              body={aboutProfileMail.body}
              variant="on-dark-outline"
            />
            <Button asChild size="lg" variant="on-dark-outline">
              <Link to={paths.logistics.hub}>
                {c.finalCta.tertiaryLabel}
              </Link>
            </Button>
          </CTAGroup>
          <p className="mt-6 text-xs text-gray-400">
            Building in freight ops, dispatch, or AI?{" "}
            <Link to={paths.careers} className="font-semibold text-white underline hover:text-accent">
              View open roles at ZAFTYS Careers →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
