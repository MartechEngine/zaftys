import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  SmartAdSlot,
  StickyAdFirstRail,
} from "@/components/ads/SmartAdSlot";
import ResponsiveImage from "@/components/ResponsiveImage";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { pageHeroCopy } from "@/lib/page-hero-copy";
import { blogPageSchema, breadcrumbSchema } from "@/lib/schema";
import {
  type BlogCategory,
  type BlogPost,
  blogCategoryLabels,
  formatPostDate,
  listPosts,
  pickFeaturedPost,
} from "@/lib/blog-data";
import { useToast } from "@/hooks/use-toast";
import { subscribeNewsletter } from "@/lib/newsletter";
import { SUBSCRIBERS_EMAIL } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BlogFilter = "all" | "india" | "global" | "deep-research" | BlogCategory;

const categoryFilters: Array<{ key: BlogFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "india", label: "India Domestic" },
  { key: "global", label: "Global EXIM & US" },
  { key: "deep-research", label: "Deep research" },
  { key: "operations", label: "Operations" },
  { key: "industries", label: "Industries" },
  { key: "technology", label: "Technology" },
];

function isDeepResearch(post: BlogPost): boolean {
  return post.template === "deep-research";
}

function isGlobalPost(post: BlogPost): boolean {
  return post.locale === "en_US";
}

const Blog = () => {
  const posts = useMemo(() => listPosts(), []);
  const [filter, setFilter] = useState<BlogFilter>("all");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (filter === "all") return posts;
    if (filter === "india") return posts.filter((p) => !isGlobalPost(p));
    if (filter === "global") return posts.filter(isGlobalPost);
    if (filter === "deep-research") return posts.filter(isDeepResearch);
    return posts.filter((p) => p.category === filter);
  }, [filter, posts]);
  const featured = useMemo(() => pickFeaturedPost(filtered), [filtered]);
  const rest = useMemo(
    () => (featured ? filtered.filter((post) => post.slug !== featured.slug) : filtered),
    [filtered, featured],
  );

  const handleNewsletter = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    try {
      const honeypot = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const result = await subscribeNewsletter(email, "blog", honeypot);
      if (result.success) {
        toast({ title: "Subscribed", description: "You have been added to our newsletter list." });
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

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.blog.title}
        description={pageSeo.blog.description}
        canonical="/blog"
        schema={[
          blogPageSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      <PageHero
        badge={pageHeroCopy.blog.badge}
        title={pageHeroCopy.blog.h1}
        description={pageHeroCopy.blog.lead}
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.resources}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="on-dark">
            <a href="#posts">
              Browse posts
            </a>
          </Button>
            <WhatsAppButton label="Ask on WhatsApp" />
        </CTAGroup>
      </PageHero>

      <div className="border-b border-border/60 bg-surface/60 py-4 md:py-5">
        <div className="container mx-auto container-padding">
          <div className="mx-auto hidden max-w-5xl lg:block">
            <SmartAdSlot slotId="post_answer" className="my-0" />
          </div>
          <MobileHorizontalAdCarousel className="my-0" />
        </div>
      </div>

      <section id="posts" className="section-padding bg-white scroll-mt-28">
        <div className="container mx-auto container-padding">
          <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <div>
              <div className="mb-10 flex flex-wrap justify-center gap-2">
                {categoryFilters.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={cn(
                      "px-4 py-2 text-sm font-semibold rounded-md transition-colors",
                      filter === key
                        ? key === "deep-research"
                          ? "bg-navy text-white ring-2 ring-cyan/60 ring-offset-2"
                          : "bg-primary text-white"
                        : key === "deep-research"
                          ? "bg-[hsl(190_80%_92%)] text-navy border border-cyan/40 hover:bg-[hsl(190_80%_88%)]"
                          : "bg-muted text-navy hover:bg-muted/80",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {featured ? (
                <Link
                  to={`/blog/${featured.slug}`}
                  className={cn(
                    "mb-12 block group rounded-xl border overflow-hidden shadow-sm transition-all hover:shadow-md",
                    isDeepResearch(featured)
                      ? "border-cyan/40 hover:border-cyan/70 bg-[#F4F9FB]"
                      : "border-border hover:border-primary/40 bg-white",
                  )}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface lg:aspect-auto lg:h-full lg:min-h-[360px]">
                      {featured.heroImage ? (
                        <ResponsiveImage
                          src={featured.heroImage}
                          alt={featured.heroAlt ?? `${featured.title} | ZAFTYS Blog`}
                          fill
                          priority
                          objectFit="cover"
                          imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="h-full w-full bg-muted" />
                      )}
                    </div>
                    <div className="flex flex-col justify-center p-7 sm:p-8 lg:p-10">
                      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        {isDeepResearch(featured) ? (
                          <Badge className="bg-navy text-cyan uppercase tracking-wide text-[10px] hover:bg-navy">
                            Deep research
                          </Badge>
                        ) : null}
                        <Badge variant="outline" className="uppercase tracking-wide text-[10px]">
                          Featured · {blogCategoryLabels[featured.category]}
                        </Badge>
                        <time dateTime={featured.publishedAt}>{formatPostDate(featured.publishedAt)}</time>
                        {isDeepResearch(featured) ? (
                          <span className="text-xs font-semibold text-[#0B7F8A]">
                            {featured.sections.length} chapters
                          </span>
                        ) : null}
                      </div>
                      <h2 className="mb-3 font-heading text-2xl font-bold text-navy transition-colors group-hover:text-primary md:text-3xl">
                        {featured.title}
                      </h2>
                      <p className="mb-4 leading-relaxed text-muted-foreground">{featured.summary}</p>
                      <span className="inline-flex items-center text-sm font-semibold text-primary">
                        Read more <ArrowRight className="ml-2" size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <p className="mb-12 text-center text-muted-foreground">
                  {filter === "deep-research"
                    ? "No deep research posts yet."
                    : "No posts in this category yet."}
                </p>
              )}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <Card
                    key={post.slug}
                    className={cn(
                      "h-full overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-md",
                      isDeepResearch(post) ? "border border-cyan/35" : "border-none",
                    )}
                  >
                    <CardContent className="flex h-full flex-col p-0">
                      {post.heroImage ? (
                        <div className="relative">
                          <ResponsiveImage
                            src={post.heroImage}
                            alt={post.heroAlt ?? `${post.title} | ZAFTYS Blog`}
                            aspectRatio="16/10"
                            objectFit="cover"
                          />
                          {isDeepResearch(post) ? (
                            <span className="absolute left-3 top-3 rounded bg-navy px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-widest text-cyan shadow-sm">
                              Deep research
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          {isDeepResearch(post) && !post.heroImage ? (
                            <Badge className="bg-navy text-cyan uppercase tracking-wide text-[10px] hover:bg-navy">
                              Deep research
                            </Badge>
                          ) : null}
                          <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                            {blogCategoryLabels[post.category]}
                          </Badge>
                          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                        </div>
                        <h3 className="mb-2 font-heading font-bold leading-snug text-navy">
                          <Link to={`/blog/${post.slug}`} className="transition-colors hover:text-primary">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-4">
                          {post.summary}
                        </p>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center text-sm font-semibold text-primary"
                        >
                          Read more <ArrowRight className="ml-2" size={14} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <aside className="hidden xl:block">
              <StickyAdFirstRail>
                <SidebarAdStack />
              </StickyAdFirstRail>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-2xl text-center">
          <h2 className="text-3xl font-heading font-bold text-navy mb-3">Stay updated</h2>
          <p className="text-muted-foreground mb-6">
            Occasional operational notes and company updates. No spam.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-2">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
              className="h-12"
            />
            <Button type="submit" variant="accent" className="h-12 px-8 shrink-0" disabled={isSubmitting}>
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mb-8">
            Unsubscribe anytime at {SUBSCRIBERS_EMAIL}.
          </p>
          <WhatsAppButton label="Talk to our team" />
          <p className="mt-8 text-sm text-muted-foreground">
            Explore{" "}
            <Link to="/reports" className="text-primary hover:underline">market reports</Link>
            {", "}
            <Link to="/logistics" className="text-primary hover:underline">logistics</Link>
            {", "}
            <Link to="/zaftys-tms" className="text-primary hover:underline">ZAFTYS TMS</Link>
            {", "}
            <Link to="/network/tranzfort" className="text-primary hover:underline">TranZfort</Link>
            {", "}
            <Link to="/industries" className="text-primary hover:underline">industries</Link>
            {", or "}
            <Link to="/contact" className="text-primary hover:underline">contact ZAFTYS</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
