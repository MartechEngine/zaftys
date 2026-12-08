import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
  /** Full robots content. Overrides the default noindex,nofollow when noindex is set. */
  robots?: string;
  /** ISO date  -  blog article published */
  publishedTime?: string;
  /** ISO date  -  blog article modified */
  modifiedTime?: string;
  /** Open Graph locale (defaults to "en_IN"; use "en_US" for global pages). */
  locale?: string;
}

const BASE_URL = "https://zaftys.com";
/** Bare-brand suffix for SERP entity strength (see docs/SEO-improvement-22-8-26.md §5.1). */
const BRAND_SUFFIX = "ZAFTYS";
const DEFAULT_OG_IMAGE = "/og-image.png";

function brandedTitle(title: string): string {
  // Already ends with "| ZAFTYS", leads with "ZAFTYS |", or includes brand + pipe (e.g. About ZAFTYS | …).
  if (
    title === BRAND_SUFFIX ||
    /\|\s*ZAFTYS\s*$/.test(title) ||
    /^ZAFTYS(\s*\||$)/i.test(title) ||
    (/\bZAFTYS\b/.test(title) && title.includes("|"))
  ) {
    return title;
  }
  return `${title} | ${BRAND_SUFFIX}`;
}

function absoluteUrl(path?: string): string {
  if (!path || path === "/") return `${BASE_URL}/`;
  return `${BASE_URL}${path}`;
}

const SEO = ({
  title,
  description,
  canonical,
  image = DEFAULT_OG_IMAGE,
  imageWidth,
  imageHeight,
  type = "website",
  schema,
  noindex = false,
  robots,
  publishedTime,
  modifiedTime,
  locale = "en_IN",
}: SEOProps) => {
  const fullTitle = brandedTitle(title);
  const robotsContent = robots ?? (noindex ? "noindex, nofollow" : "max-image-preview:large");
  const pageUrl = canonical != null ? absoluteUrl(canonical) : BASE_URL;
  const imageUrl = image.startsWith("http") ? image : `${BASE_URL}${image}`;
  const showCanonical = canonical != null || (!noindex && !robots);
  const isDefaultOg = image === DEFAULT_OG_IMAGE || imageUrl.endsWith(DEFAULT_OG_IMAGE);
  const resolvedImageWidth = imageWidth ?? (isDefaultOg ? 1200 : undefined);
  const resolvedImageHeight = imageHeight ?? (isDefaultOg ? 630 : undefined);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {robotsContent ? <meta name="robots" content={robotsContent} /> : null}
      {showCanonical ? <link rel="canonical" href={pageUrl} /> : null}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="ZAFTYS" />
      <meta property="og:locale" content={locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={showCanonical ? pageUrl : BASE_URL} />
      <meta property="og:image" content={imageUrl} />
      {resolvedImageWidth ? (
        <meta property="og:image:width" content={String(resolvedImageWidth)} />
      ) : null}
      {resolvedImageHeight ? (
        <meta property="og:image:height" content={String(resolvedImageHeight)} />
      ) : null}
      {publishedTime ? <meta property="article:published_time" content={publishedTime} /> : null}
      {modifiedTime ? <meta property="article:modified_time" content={modifiedTime} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {(Array.isArray(schema) ? schema : schema ? [schema] : []).map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
