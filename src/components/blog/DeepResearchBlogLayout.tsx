/** Deep-researched Blog Template  -  research dossier surface (distinct from Basics). */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import ResponsiveImage from "@/components/ResponsiveImage";
import { BlogExhibitBlock, DeepResearchExhibitProvider } from "@/components/blog/BlogExhibits";
import { QuickAnswerCard } from "@/components/blog/QuickAnswerCard";
import { BlogHubInterlinkBand } from "@/components/blog/BlogHubInterlinkBand";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  SmartAdSlot,
  StickyAdFirstRail,
} from "@/components/ads/SmartAdSlot";
import {
  type BlogCta,
  type BlogMidCta,
  type BlogPost,
  type BlogSection,
  adjacentPosts,
  blogCategoryLabels,
  formatPostDate,
  relatedPosts,
  sectionAnchor,
} from "@/lib/blog-data";
import { midArticleInsertAfterIndex, resolveAdContextForPost } from "@/lib/ad-slots-config";
import { cn } from "@/lib/utils";

type DeepResearchBlogLayoutProps = {
  post: BlogPost;
};

function PostCta({
  cta,
  onDark = false,
  accent = false,
  fallbackMessage,
}: {
  cta: BlogCta;
  onDark?: boolean;
  accent?: boolean;
  fallbackMessage?: string;
}) {
  if ("to" in cta) {
    return (
      <Button asChild size="lg" variant={onDark ? "on-dark" : accent ? "accent" : "default"}>
        <Link to={cta.to}>
          {cta.label} <ArrowRight className="ml-2" size={16} />
        </Link>
      </Button>
    );
  }
  return <WhatsAppButton label={cta.label} message={cta.message ?? fallbackMessage} intent="blog-deep-research" />;
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <span key={index}>{part}</span>;
        const [, label, href] = match;
        if (href.startsWith("http") || /\.(pdf|png|jpe?g|webp|zip)(?:[?#]|$)/i.test(href)) {
          return (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B7F8A] hover:underline"
            >
              {label}
            </a>
          );
        }
        return (
          <Link key={index} to={href} className="font-semibold text-[#0B7F8A] hover:underline">
            {label}
          </Link>
        );
      })}
    </>
  );
}

function MidArticleCta({
  band,
  fallback,
  whatsappMessage,
}: {
  band: BlogMidCta;
  fallback: BlogCta;
  whatsappMessage?: string;
}) {
  const cta = band.cta ?? fallback;
  return (
    <div className="deep-mid-cta my-10 rounded-xl px-6 py-8 md:px-8">
      <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">{band.eyebrow}</p>
      <h3 className="mt-2 font-heading text-2xl font-bold normal-case tracking-normal text-navy">{band.title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/85">{band.body}</p>
      <div className="mt-6">
        <PostCta cta={cta} accent fallbackMessage={whatsappMessage} />
      </div>
    </div>
  );
}

function ProseBlock({
  paragraphs,
  bullets,
}: {
  paragraphs: readonly string[];
  bullets?: readonly string[];
}) {
  return (
    <div className="max-w-3xl">
      {paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 24)}`} className="mb-4 break-words leading-relaxed text-navy/90">
          <RichText text={paragraph} />
        </p>
      ))}
      {bullets ? (
        <ul className="mb-4 list-disc space-y-2 pl-5 text-navy/90">
          {bullets.map((bullet, index) => (
            <li key={`${index}-${bullet.slice(0, 24)}`} className="leading-relaxed">
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function midCtasForSection(post: BlogPost, heading: string): BlogMidCta[] {
  return (post.midCtas ?? []).filter((band) => band.afterHeading === heading);
}

function SectionBody({ section, post }: { section: BlogSection; post: BlogPost }) {
  return (
    <>
      <ProseBlock paragraphs={section.paragraphs} bullets={section.bullets} />
      {section.exhibits?.map((exhibit, exhibitIndex) => (
        <BlogExhibitBlock key={`${section.heading}-${exhibit.kind}-${exhibitIndex}`} exhibit={exhibit} />
      ))}
      {section.subsections?.map((sub) => (
        <div key={sub.heading} id={sectionAnchor(sub.heading)} className="mt-10 scroll-mt-28 border-t border-navy/10 pt-8">
          <h3 className="mb-3 font-heading text-xl font-bold normal-case tracking-normal text-navy">{sub.heading}</h3>
          <ProseBlock paragraphs={sub.paragraphs} bullets={sub.bullets} />
          {sub.exhibits?.map((exhibit, exhibitIndex) => (
            <BlogExhibitBlock key={`${sub.heading}-${exhibit.kind}-${exhibitIndex}`} exhibit={exhibit} />
          ))}
        </div>
      ))}
      {midCtasForSection(post, section.heading).map((band) => (
        <MidArticleCta
          key={`${band.afterHeading}-${band.title}`}
          band={band}
          fallback={post.cta}
          whatsappMessage={post.whatsappMessage}
        />
      ))}
    </>
  );
}

type TocItem = { id: string; label: string; depth: 1 | 2; chapter?: number };

function buildToc(post: BlogPost): TocItem[] {
  const items: TocItem[] = [];
  post.sections.forEach((section, index) => {
    items.push({
      id: sectionAnchor(section.heading),
      label: section.heading,
      depth: 1,
      chapter: index + 1,
    });
    for (const sub of section.subsections ?? []) {
      items.push({ id: sectionAnchor(sub.heading), label: sub.heading, depth: 2 });
    }
  });
  items.push({ id: "faqs", label: "FAQs", depth: 1 });
  if (post.references && post.references.length > 0) {
    items.push({ id: "references", label: "References", depth: 1 });
  }
  items.push({ id: "about-this-guide", label: "About this guide", depth: 1 });
  return items;
}

function useActiveHash(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    if (ids.length === 0) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export function DeepResearchBlogLayout({ post }: DeepResearchBlogLayoutProps) {
  const related = relatedPosts(post, post.template === "deep-research" ? 4 : 3);
  const { previous, next } = adjacentPosts(post);
  const toc = useMemo(() => buildToc(post), [post]);
  const tocIds = useMemo(() => toc.map((item) => item.id), [toc]);
  const chapterCount = post.sections.length;
  const firstChapterId = post.sections[0] ? sectionAnchor(post.sections[0].heading) : undefined;
  const midAfterIndex = midArticleInsertAfterIndex(post.sections.length);
  const activeId = useActiveHash(tocIds);

  return (
    <DeepResearchExhibitProvider>
      <div className="deep-research-blog min-w-0">
        <header className="deep-masthead text-white">
          <div className="container mx-auto container-padding max-w-7xl pb-16 pt-24 md:pb-20 md:pt-28">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs sm:text-sm text-white/65">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/blog" className="transition-colors hover:text-white">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="line-clamp-1 text-white/90">{post.title}</li>
              </ol>
            </nav>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-y border-white/10 py-3 text-xs sm:text-sm text-white/75">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded border border-cyan/50 bg-cyan/10 px-2.5 py-0.5 text-[10px] font-heading font-bold uppercase tracking-widest text-cyan">
                  Deep research
                </span>
                <span className="rounded border border-white/20 bg-white/5 px-2.5 py-0.5 text-[10px] font-heading font-bold uppercase tracking-widest text-white/85">
                  {blogCategoryLabels[post.category]}
                </span>
                <time dateTime={post.publishedAt} className="text-white/75">
                  {formatPostDate(post.publishedAt)}
                </time>
                {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                  <>
                    <span aria-hidden="true" className="text-white/40">·</span>
                    <time dateTime={post.updatedAt} className="text-white/75">
                      Updated {formatPostDate(post.updatedAt)}
                    </time>
                  </>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-white/70">
                <span>{post.readMinutes} min read</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>{chapterCount} chapters</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="font-medium text-white/90">{post.author}</span>
              </div>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-12">
              <div className="min-w-0">
                <h1 className="max-w-3xl break-words text-3xl font-heading font-bold leading-[1.12] normal-case tracking-normal text-white md:text-4xl lg:text-[2.65rem]">
                  {post.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-[1.0625rem]">
                  {post.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {firstChapterId ? (
                    <a
                      href={`#${firstChapterId}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2.5 text-xs font-heading font-bold uppercase tracking-wider text-navy transition-colors hover:bg-cyan/90"
                    >
                      Start reading <ArrowDown size={14} />
                    </a>
                  ) : null}
                  <a
                    href="#faqs"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-heading font-semibold uppercase tracking-wider text-white/85 transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    Jump to FAQs
                  </a>
                </div>
              </div>

              {post.heroImage ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-2xl shadow-black/35">
                  <div className="relative">
                    <ResponsiveImage
                      src={post.heroImage}
                      alt={post.heroAlt ?? `${post.title} | ZAFTYS Blog`}
                      aspectRatio={post.heroAspectRatio ?? "16/10"}
                      objectFit="cover"
                      priority
                      className="rounded-none"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071427]/65 via-transparent to-transparent" />
                  </div>
                  {post.subtitle ? (
                    <div className="border-t border-white/10 bg-[#071427]/90 px-5 py-4">
                      <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-cyan">
                        Inside this research · {chapterCount} chapters
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/80">{post.subtitle}</p>
                    </div>
                  ) : null}
                </div>
              ) : post.subtitle ? (
                <div className="rounded-2xl border border-white/15 bg-[#071427]/80 p-6">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-cyan">
                    Inside this research · {chapterCount} chapters
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{post.subtitle}</p>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {post.kpis && post.kpis.length > 0 ? (
          <div className="container mx-auto container-padding relative z-10 max-w-7xl -mt-10 md:-mt-12">
            <div className="deep-kpi-band min-w-0 rounded-xl border border-navy/10 bg-white p-4 md:p-5">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 md:gap-3">
                {post.kpis.map((kpi) => (
                  <div key={kpi.label} className="min-w-0">
                    <p className="deep-kpi-value inline-block max-w-full break-words pb-1 font-heading text-xl font-bold normal-case tracking-normal text-navy sm:text-2xl">
                      {kpi.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold leading-snug text-navy">{kpi.label}</p>
                    {kpi.detail ? (
                      <p className="mt-1 text-[11px] leading-snug text-navy/60">{kpi.detail}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        <article className="pb-16 pt-10 md:pb-24 md:pt-12">
          <div className="container mx-auto container-padding max-w-7xl">
            <div className="grid min-w-0 gap-10 xl:grid-cols-[16rem_minmax(0,1fr)]">
              <aside className="hidden xl:block">
                <StickyAdFirstRail>
                  <SidebarAdStack context={resolveAdContextForPost(post)} />

                  <nav
                    aria-label="Chapters"
                    className="rounded-xl border border-navy/10 bg-white/90 p-4 shadow-sm backdrop-blur"
                  >
                    <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">Dossier chapters</p>
                    <ol className="mt-3 space-y-1">
                      {toc.map((item) => (
                        <li key={item.id} className={item.depth === 2 ? "pl-3" : ""}>
                          <a
                            href={`#${item.id}`}
                            className={cn(
                              "block rounded-md px-2 py-1.5 leading-snug transition-colors",
                              item.depth === 2 ? "text-[12px]" : "text-[13px]",
                              activeId === item.id
                                ? "bg-[var(--deep-cyan-soft)] font-semibold text-navy"
                                : "text-navy/75 hover:bg-navy/5 hover:text-navy",
                            )}
                          >
                            {item.chapter != null ? (
                              <span className="mr-1.5 font-heading text-[10px] font-bold text-[#0B7F8A]">
                                {String(item.chapter).padStart(2, "0")}
                              </span>
                            ) : null}
                            {item.chapter != null ? " " : null}
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>

                  {post.references && post.references.length > 0 ? (
                    <div className="rounded-xl border border-navy/10 bg-white/80 p-4">
                      <p className="text-[10px] font-heading font-bold tracking-widest text-navy/50">Cited</p>
                      <ul className="mt-3 space-y-2 text-[11px] leading-snug text-navy/75">
                        {post.references.slice(0, 4).map((item) => (
                          <li key={item} className="line-clamp-2 border-l-2 border-cyan/60 pl-2">
                            {item.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#references"
                        className="mt-3 inline-block text-[12px] font-semibold text-[#0B7F8A] hover:underline"
                      >
                        Full reference list
                      </a>
                    </div>
                  ) : null}

                  {"to" in post.cta ? (
                    <p className="px-1 text-xs leading-relaxed text-navy/70">
                      <span className="font-semibold text-navy">
                        {post.ctaBand?.eyebrow ?? "Next step"}:{" "}
                      </span>
                      <Link to={post.cta.to} className="font-semibold text-[#0B7F8A] hover:underline">
                        {post.cta.label} <ArrowRight className="inline" size={12} />
                      </Link>
                    </p>
                  ) : null}
                </StickyAdFirstRail>
              </aside>

              <div className="min-w-0">
                {post.quickAnswer ? (
                  <QuickAnswerCard data={post.quickAnswer} />
                ) : (
                  <QuickAnswerCard
                    data={{
                      eyebrow: "Quick Summary",
                      headline: post.title,
                      rows: [
                        { label: "Summary", value: post.seoDescription },
                        ...(post.takeaways && post.takeaways.length > 0
                          ? [{ label: "Key Point", value: post.takeaways[0] }]
                          : []),
                      ],
                    }}
                  />
                )}
                {post.takeaways && post.takeaways.length > 0 ? (
                  <aside className="mb-10 overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm">
                    <div className="border-b border-navy/10 bg-navy px-5 py-3">
                      <p className="text-[10px] font-heading font-bold tracking-widest text-cyan">Key takeaways</p>
                    </div>
                    <ol className="grid gap-0 sm:grid-cols-2">
                      {post.takeaways.map((item, index) => (
                        <li
                          key={item}
                          className="flex gap-3 border-b border-navy/10 px-5 py-4 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                        >
                          <span className="font-heading text-sm font-bold text-[#0B7F8A]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 text-sm leading-relaxed text-navy/90">{item}</span>
                        </li>
                      ))}
                    </ol>
                  </aside>
                ) : null}

                <div className="hidden w-full xl:block">
                  <SmartAdSlot slotId="post_answer" context={resolveAdContextForPost(post)} />
                </div>

                <details className="mb-6 rounded-xl border border-navy/10 bg-white p-4 xl:hidden">
                  <summary className="cursor-pointer list-none text-xs font-heading font-bold uppercase tracking-widest text-[#0B7F8A]">
                    Chapters ({toc.length}) · Tap to expand
                  </summary>
                  <nav aria-label="On this page">
                    <ol className="mt-3 columns-1 gap-x-6 sm:columns-2">
                      {toc.map((item) => (
                        <li key={item.id} className="mb-1.5 break-inside-avoid">
                          <a href={`#${item.id}`} className="text-sm text-[#0B7F8A] hover:underline">
                            {item.chapter != null ? `${String(item.chapter).padStart(2, "0")} ` : ""}
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </details>

                <div className="space-y-8">
                  {post.sections.map((section, sectionIndex) => (
                    <div key={section.heading}>
                      <section
                        id={sectionAnchor(section.heading)}
                        className="deep-chapter-spine scroll-mt-28 min-w-0 rounded-r-xl rounded-l-sm border border-navy/10 border-l-0 bg-white px-5 py-8 shadow-sm md:px-8 md:py-10"
                      >
                        <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">
                          Chapter {String(sectionIndex + 1).padStart(2, "0")}
                        </p>
                        <h2 className="mb-5 font-heading text-2xl font-bold normal-case tracking-normal text-navy md:text-[1.75rem]">
                          {section.heading}
                        </h2>
                        <SectionBody section={section} post={post} />
                      </section>
                      {sectionIndex === 0 ? (
                        <MobileHorizontalAdCarousel context={resolveAdContextForPost(post)} className="mb-2 mt-6" />
                      ) : null}
                      {midAfterIndex === sectionIndex ? (
                        <div className="hidden w-full py-1 xl:block">
                          <SmartAdSlot slotId="mid_card" context={resolveAdContextForPost(post)} />
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div
                  id="faqs"
                  className="deep-chapter-spine mt-8 scroll-mt-28 rounded-r-xl rounded-l-sm border border-navy/10 border-l-0 bg-white px-5 py-8 shadow-sm md:px-8"
                >
                  <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">Appendix</p>
                  <h2 className="mb-6 font-heading text-xl font-bold normal-case tracking-normal text-navy">
                    Frequently asked questions
                  </h2>
                  <div className="max-w-3xl space-y-3">
                    {post.faqs.map((faq) => (
                      <div key={faq.question} className="border-b border-navy/10 pb-4 last:border-b-0">
                        <h3 className="mb-2 font-heading text-sm font-bold normal-case tracking-normal text-navy">
                          {faq.question}
                        </h3>
                        <p className="text-sm leading-relaxed text-navy/85">
                          <RichText text={faq.answer} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <BlogHubInterlinkBand slug={post.slug} />

                {post.references && post.references.length > 0 ? (
                  <div
                    id="references"
                    className="mt-8 scroll-mt-28 rounded-xl border border-dashed border-navy/25 bg-[#dfe7f0]/60 px-5 py-8 md:px-8"
                  >
                    <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">Sources</p>
                    <h2 className="mb-3 font-heading text-xl font-bold normal-case tracking-normal text-navy">
                      References and data sources
                    </h2>
                    <p className="mb-5 max-w-3xl text-sm leading-relaxed text-navy/70">
                      Public sources below are for orientation. They are not ZAFTYS audited financials. Read the
                      originals before a number goes into a board pack.
                    </p>
                    <ol className="max-w-3xl space-y-2 break-words font-mono text-[12px] leading-relaxed text-navy/85">
                      {post.references.map((item, index) => (
                        <li key={item} className="flex gap-3">
                          <span className="shrink-0 text-[#0B7F8A]">[{index + 1}]</span>
                          <span>
                            <RichText text={item} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}

                <aside
                  id="about-this-guide"
                  className="mt-8 scroll-mt-28 rounded-xl border border-navy/10 bg-white px-5 py-6 md:px-8"
                  aria-label="About this guide"
                >
                  <p className="text-[10px] font-heading font-bold tracking-widest text-[#0B7F8A]">Methodology</p>
                  <h2 className="mb-2 font-heading text-lg font-bold normal-case tracking-normal text-navy">
                    About this guide
                  </h2>
                  <p className="max-w-3xl text-sm leading-relaxed text-navy/75">
                    Prepared by {post.author} for industrial logistics readers. Educational research and analysis
                    only - not legal, tax, engineering, or professional advice. Confirm primary sources and counsel
                    before operational use. Corrections:{" "}
                    <a href="mailto:info@zaftys.com" className="font-semibold text-[#0B7F8A] hover:underline">
                      info@zaftys.com
                    </a>
                    .
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy/70">
                    {post.reviewNote ?? "Reviewed by Tabish Khan, CEO, ZAFTYS."}
                  </p>
                  {post.tags && post.tags.length > 0 ? (
                    <div className="mt-5 border-t border-navy/10 pt-4">
                      <p className="mb-2.5 text-[10px] font-heading font-bold uppercase tracking-widest text-navy/50">
                        Topics covered
                      </p>
                      <ul aria-label="Article topics" className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-navy/15 bg-surface px-2.5 py-1 text-[11px] font-medium text-navy/75"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </aside>

                {related.length > 0 ? (
                  <div className="mt-10">
                    <h2 className="mb-5 font-heading text-xl font-bold normal-case tracking-normal text-navy">
                      Related reading
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {related.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/blog/${item.slug}`}
                          className="overflow-hidden rounded-lg border border-navy/10 bg-white transition-colors hover:border-cyan/50"
                        >
                          {item.heroImage ? (
                            <ResponsiveImage
                              src={item.heroImage}
                              alt={item.heroAlt ?? item.title}
                              aspectRatio="16/9"
                              objectFit="cover"
                              className="rounded-none"
                            />
                          ) : null}
                          <span className="block p-4">
                            <span className="text-[10px] uppercase tracking-wide text-[#0B7F8A]">
                              {blogCategoryLabels[item.category]}
                            </span>
                            <span className="mt-1 block font-heading text-sm font-semibold leading-snug text-navy normal-case tracking-normal">
                              {item.title}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}

                {previous || next ? (
                  <nav aria-label="Adjacent posts" className="mt-10 grid gap-4 sm:grid-cols-2">
                    {previous ? (
                      <Link
                        to={`/blog/${previous.slug}`}
                        className="group flex gap-4 rounded-xl border border-navy/10 bg-white p-4 transition-colors hover:border-cyan/50"
                      >
                        <ArrowLeft className="mt-1 shrink-0 text-navy/40 group-hover:text-[#0B7F8A]" size={20} />
                        <span>
                          <span className="text-[10px] font-heading font-bold tracking-widest text-navy/45">
                            Previous
                          </span>
                          <span className="mt-1 block font-heading text-sm font-semibold leading-snug text-navy normal-case tracking-normal group-hover:text-[#0B7F8A]">
                            {previous.title}
                          </span>
                        </span>
                      </Link>
                    ) : (
                      <div className="hidden sm:block" />
                    )}
                    {next ? (
                      <Link
                        to={`/blog/${next.slug}`}
                        className="group flex gap-4 rounded-xl border border-navy/10 bg-white p-4 text-right transition-colors hover:border-cyan/50 sm:ml-auto sm:flex-row-reverse"
                      >
                        <ArrowRight className="mt-1 shrink-0 text-navy/40 group-hover:text-[#0B7F8A]" size={20} />
                        <span>
                          <span className="text-[10px] font-heading font-bold tracking-widest text-navy/45">Next</span>
                          <span className="mt-1 block font-heading text-sm font-semibold leading-snug text-navy normal-case tracking-normal group-hover:text-[#0B7F8A]">
                            {next.title}
                          </span>
                        </span>
                      </Link>
                    ) : null}
                  </nav>
                ) : null}
              </div>
            </div>
          </div>
        </article>

        <section className="section-padding bg-navy text-white">
          <div className="container mx-auto container-padding max-w-3xl text-center">
            <p className="mb-3 text-[10px] font-heading font-bold tracking-widest text-cyan">
              {post.ctaBand?.eyebrow ?? "Deep research next step"}
            </p>
            <h2 className="mb-4 font-heading text-3xl font-bold normal-case tracking-normal">
              {post.ctaBand?.title ?? "Need trucks first?"}
            </h2>
            <p className="mb-8 text-gray-300">
              {post.ctaBand?.body ??
                "Most readers need corridor capacity, not a new login. Share your gateway, inland plant, container mix, and weekly volume on the contact form. We place trailers as your transport partner. Need software or a load board afterward? Use the links below."}
            </p>
            <CTAGroup>
              <PostCta cta={post.cta} onDark fallbackMessage={post.whatsappMessage} />
              {post.whatsappMessage && "to" in post.cta ? (
                <WhatsAppButton
                  label="Ask on WhatsApp"
                  message={post.whatsappMessage}
                  intent="blog-deep-research-end"
                />
              ) : null}
              {"to" in post.cta && post.cta.to !== "/zaftys-tms" ? (
                <Button asChild size="lg" variant="on-dark-outline">
                  <Link to="/zaftys-tms">
                    Explore ZAFTYS TMS
                  </Link>
                </Button>
              ) : null}
              <Button asChild size="lg" variant="on-dark-outline">
                <Link to="/network/tranzfort">
                  Explore TranZfort
                </Link>
              </Button>
            </CTAGroup>
            <p className="mt-6 text-sm text-white/55">
              Or return to the{" "}
              <Link to="/blog" className="font-semibold text-cyan hover:underline">
                blog index
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </DeepResearchExhibitProvider>
  );
}
