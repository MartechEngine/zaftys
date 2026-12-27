import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  adSlotsConfig,
  getContextualHouseCreative,
  type AdContext,
  type AdSlotId,
} from "@/lib/ad-slots-config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type SmartAdSlotProps = {
  slotId: AdSlotId;
  context?: AdContext;
  className?: string;
  compact?: boolean;
  /** True on cloned infinite-loop carousel slides so crawlers/screen readers skip duplicates. */
  decorative?: boolean;
};

const isSidebarSlot = (slotId: AdSlotId) =>
  slotId === "sidebar" || slotId === "sidebar_1" || slotId === "sidebar_2" || slotId === "sidebar_3";

const minHeightBySlot: Record<AdSlotId, string> = {
  post_answer: "min-h-[125px] md:min-h-[130px]",
  mid_card: "min-h-[152px] md:min-h-[172px]",
  sidebar: "min-h-[250px]",
  sidebar_1: "min-h-[250px]",
  sidebar_2: "min-h-[250px]",
  sidebar_3: "min-h-[250px]",
};

/**
 * Staggered start offset, subtle playback-rate drift, and start delay per slot so
 * multiple looping video ads on the same page never transition frames in lockstep.
 */
const videoPhaseBySlot: Record<
  AdSlotId,
  { startFraction: number; playbackRate: number; startDelayMs: number }
> = {
  post_answer: { startFraction: 0.0, playbackRate: 1.0, startDelayMs: 0 },
  sidebar: { startFraction: 0.27, playbackRate: 0.93, startDelayMs: 450 },
  sidebar_1: { startFraction: 0.27, playbackRate: 0.93, startDelayMs: 450 },
  sidebar_2: { startFraction: 0.61, playbackRate: 1.07, startDelayMs: 950 },
  sidebar_3: { startFraction: 0.43, playbackRate: 0.96, startDelayMs: 1400 },
  mid_card: { startFraction: 0.78, playbackRate: 1.04, startDelayMs: 700 },
};

/**
 * Zone B monetization & house-CTA slot with fixed CLS min-height reservation.
 * Mobile: always inline in-flow (never fixed/stuck at screen bottom).
 * STRICTLY for Zone B (/free-tools/*, /resources, /blog/*, /reports/*). Never render on Zone A.
 */
export function SmartAdSlot({
  slotId,
  context = "default",
  className,
  compact = false,
  decorative = false,
}: SmartAdSlotProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isSmUp, setIsSmUp] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 640px)").matches : true,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const smMq = window.matchMedia("(min-width: 640px)");
    const rmMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onSmChange = () => setIsSmUp(smMq.matches);
    const onRmChange = () => setPrefersReducedMotion(rmMq.matches);
    smMq.addEventListener("change", onSmChange);
    rmMq.addEventListener("change", onRmChange);
    return () => {
      smMq.removeEventListener("change", onSmChange);
      rmMq.removeEventListener("change", onRmChange);
    };
  }, []);

  const config = adSlotsConfig[slotId];
  const creative =
    config.mode === "sponsor" && config.sponsor
      ? config.sponsor
      : getContextualHouseCreative(slotId, context);
  const sidebar = isSidebarSlot(slotId) || compact;
  const useCardOnly = isSidebarSlot(slotId) && !className?.includes("min-h-[215px]");
  const useCardAspectVideo = useCardOnly || !isSmUp;
  const activeVideoSrc =
    creative.media?.kind === "video"
      ? useCardAspectVideo
        ? creative.media.cardSrc
        : creative.media.wideSrc
      : undefined;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoSrc) return;

    const phase = videoPhaseBySlot[slotId];
    let delayTimer: number | undefined;
    let initialized = false;
    let isVisible = false;

    const tryPlay = () => {
      if (prefersReducedMotion || !isVisible || document.visibilityState === "hidden") {
        video.pause();
        return;
      }
      if (!initialized) {
        initialized = true;
        video.playbackRate = phase.playbackRate;
        if (Number.isFinite(video.duration) && video.duration > 0 && phase.startFraction > 0) {
          try {
            video.currentTime = video.duration * phase.startFraction;
          } catch {
            // Ignore seek errors on unbuffered streams
          }
        }
        if (phase.startDelayMs > 0) {
          delayTimer = window.setTimeout(() => {
            if (isVisible && !prefersReducedMotion) video.play().catch(() => {});
          }, phase.startDelayMs);
          return;
        }
      }
      video.play().catch(() => {});
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) {
                tryPlay();
              } else {
                video.pause();
              }
            },
            { rootMargin: "120px 0px", threshold: 0.05 },
          )
        : null;

    if (observer) {
      observer.observe(video);
    } else {
      isVisible = true;
      tryPlay();
    }

    const onVisibility = () => {
      if (document.visibilityState === "hidden") video.pause();
      else tryPlay();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (delayTimer !== undefined) window.clearTimeout(delayTimer);
      video.pause();
    };
  }, [activeVideoSrc, slotId, prefersReducedMotion]);
  const label =
    config.mode === "adsense"
      ? "Advertisement"
      : config.mode === "sponsor"
        ? "Sponsored Partner"
        : creative.badge;

  const handleClick = () => {
    trackEvent("sponsor_slot_click", {
      slot_id: slotId,
      sponsor_id: creative.id,
      target_url: creative.href,
    });
  };

  if (config.mode === "adsense" && config.adsenseClient && config.adsenseSlot) {
    return (
      <aside
        aria-label="Advertisement"
        className={cn(
          "relative rounded-xl border border-border/80 bg-surface p-3 text-center",
          sidebar ? "my-0" : "my-5 md:my-6",
          minHeightBySlot[slotId],
          className,
        )}
      >
        <p className="mb-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={config.adsenseClient}
          data-ad-slot={config.adsenseSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  // Full-bleed clickable image / animated WebP / GIF / silent video banner (no extra text or CTA button)
  if (creative.media) {
    const { media } = creative;
    const activePosterSrc = useCardAspectVideo ? media.posterCardSrc : media.posterWideSrc;

    const mediaNode =
      media.kind === "video" && !decorative ? (
        <video
          ref={videoRef}
          key={activeVideoSrc}
          src={activeVideoSrc}
          poster={activePosterSrc}
          width={useCardAspectVideo ? 720 : 1456}
          height={useCardAspectVideo ? 540 : 200}
          loop
          muted
          playsInline
          preload="none"
          aria-label={media.alt}
          className="block h-full w-full object-cover"
        />
      ) : media.kind === "video" && decorative ? (
        <img
          src={activePosterSrc ?? media.cardSrc}
          alt=""
          width={useCardAspectVideo ? 720 : 1456}
          height={useCardAspectVideo ? 540 : 200}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover"
        />
      ) : useCardOnly ? (
        <img
          src={media.cardSrc}
          alt={media.alt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="ad-media-animate block h-full w-full object-cover"
        />
      ) : (
        <picture className="block h-full w-full">
          <source media="(min-width: 640px)" srcSet={media.wideSrc} />
          <img
            src={media.cardSrc}
            alt={media.alt}
            width={1456}
            height={200}
            loading="lazy"
            decoding="async"
            className="ad-media-animate block h-full w-full object-cover"
          />
        </picture>
      );

    const frameClasses = cn(
      "group relative block w-full overflow-hidden rounded-xl border border-navy/15 bg-navy shadow-sm transition-[box-shadow,border-color] hover:border-navy/40 hover:shadow-md",
      sidebar ? "my-0" : "my-5 md:my-6",
      useCardOnly ? "aspect-[4/3]" : "aspect-[4/3] sm:aspect-[1456/200]",
      className,
    );

    const isPaidCreative =
      (config.mode === "sponsor" && Boolean(config.sponsor)) ||
      (config.mode === "adsense" && Boolean(config.adsenseClient && config.adsenseSlot));

    const microBadge = isPaidCreative ? (
      <span className="pointer-events-none absolute right-2 top-2 z-10 rounded bg-navy/75 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm">
        {config.mode === "sponsor" && config.sponsor ? "Sponsored" : "Ad"}
      </span>
    ) : null;

    const sheenOverlay =
      media.kind === "image" ? (
        <span
          aria-hidden="true"
          className="ad-sheen-sweep pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3"
        />
      ) : null;

    return creative.external ? (
      <a
        href={creative.href}
        target="_blank"
        rel={config.mode === "house" ? "noopener noreferrer" : "sponsored noopener noreferrer"}
        aria-label={decorative ? undefined : media.alt}
        aria-hidden={decorative || undefined}
        tabIndex={decorative ? -1 : undefined}
        onClick={handleClick}
        className={frameClasses}
      >
        {microBadge}
        {sheenOverlay}
        {mediaNode}
      </a>
    ) : (
      <Link
        to={creative.href}
        aria-label={decorative ? undefined : media.alt}
        aria-hidden={decorative || undefined}
        tabIndex={decorative ? -1 : undefined}
        onClick={handleClick}
        className={frameClasses}
      >
        {microBadge}
        {sheenOverlay}
        {mediaNode}
      </Link>
    );
  }

  // Context-aware product card with crisp real UI screenshot (zero looping trucker video)
  const isHorizontalContext = !sidebar && Boolean(creative.previewImg);
  const fallbackContent = creative.previewImg ? (
    isHorizontalContext ? (
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
        <div className="space-y-1.5">
          <span className="inline-block rounded border border-border bg-surface px-2 py-0.5 text-[10px] font-heading font-bold uppercase tracking-wider text-primary">
            {label}
          </span>
          <h3 className="font-heading text-sm font-bold leading-snug text-navy md:text-base">
            {creative.headline}
          </h3>
          <p className="text-xs leading-relaxed text-navy/75">{creative.body}</p>
          <span className="inline-block pt-0.5 text-xs font-semibold text-primary">
            {creative.ctaLabel} &rarr;
          </span>
        </div>
        <div className="hidden overflow-hidden rounded-lg border border-border bg-slate-950 sm:block">
          <img
            src={creative.previewImg}
            alt={creative.previewAlt ?? creative.headline}
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full bg-[#0c1220] object-contain"
          />
        </div>
      </div>
    ) : (
      <div className="space-y-2.5">
        <div className="overflow-hidden rounded-lg border border-border bg-slate-950">
          <img
            src={creative.previewImg}
            alt={creative.previewAlt ?? creative.headline}
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full bg-[#0c1220] object-contain"
          />
        </div>
        <div className="space-y-1">
          <span className="inline-block rounded border border-border bg-surface px-2 py-0.5 text-[10px] font-heading font-bold uppercase tracking-wider text-primary">
            {label}
          </span>
          <h3 className="font-heading text-sm font-bold leading-snug text-navy">
            {creative.headline}
          </h3>
          <p className="text-xs leading-relaxed text-navy/75">{creative.body}</p>
          <span className="inline-block pt-0.5 text-xs font-semibold text-primary">
            {creative.ctaLabel} &rarr;
          </span>
        </div>
      </div>
    )
  ) : (
    <div className="space-y-1.5">
      <span className="inline-block rounded border border-border bg-surface px-2 py-0.5 text-[10px] font-heading font-bold uppercase tracking-wider text-navy/75">
        {label}
      </span>
      <h3 className="font-heading text-sm font-bold leading-snug text-navy md:text-base">
        {creative.headline}
      </h3>
      <p className="text-xs leading-relaxed text-navy/75">{creative.body}</p>
    </div>
  );

  const fallbackClasses = cn(
    "relative block rounded-xl border border-navy/15 bg-white shadow-sm transition-[border-color,box-shadow] hover:border-navy/35 hover:shadow-md",
    sidebar ? "my-0 flex flex-col justify-center p-4" : "my-5 p-5 md:my-6 md:p-6",
    minHeightBySlot[slotId],
    className,
  );

  return creative.external ? (
    <a
      href={creative.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label={creative.headline}
      onClick={handleClick}
      className={fallbackClasses}
    >
      {fallbackContent}
    </a>
  ) : (
    <Link
      to={creative.href}
      aria-label={creative.headline}
      onClick={handleClick}
      className={fallbackClasses}
    >
      {fallbackContent}
    </Link>
  );
}

/**
 * 3-card vertical sidebar ad stack (Desktop xl+ only).
 * Compactly sized so all 3 cards fit cleanly on screen at the top of `.sticky-rail`.
 */
export function SidebarAdStack({
  className,
  context = "default",
}: {
  className?: string;
  context?: AdContext;
}) {
  const hasPaidSidebar = (["sidebar_1", "sidebar_2", "sidebar_3"] as const).some((id) => {
    const c = adSlotsConfig[id];
    return (
      (c.mode === "sponsor" && Boolean(c.sponsor)) ||
      (c.mode === "adsense" && Boolean(c.adsenseClient && c.adsenseSlot))
    );
  });

  return (
    <div
      data-nosnippet
      aria-label={hasPaidSidebar ? "Sponsored sidebar placements" : "ZAFTYS product highlights"}
      className={cn("hidden lg:block space-y-3", className)}
    >
      <SmartAdSlot slotId="sidebar_1" context={context} compact />
      <SmartAdSlot slotId="sidebar_2" context={context} compact />
      <SmartAdSlot slotId="sidebar_3" context={context} compact />
    </div>
  );
}

/**
 * Sticky scrollable Zone B sidebar (.sticky-rail): stays pinned on screen for the
 * entire blog body scroll while allowing internal scroll through Ads -> TOC -> Cited.
 * Auto-scrolls smoothly back to top (all 3 ad cards) when the reader scrolls the blog body.
 */
export function StickyAdFirstRail({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastWindowY = window.scrollY;
    let timer: number | undefined;

    const handleWindowScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastWindowY);
      if (delta < 60) return;
      lastWindowY = currentY;

      const rail = railRef.current;
      if (!rail || rail.scrollTop <= 12) return;

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const prefersReduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        rail.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }, 220);
    };

    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={railRef} className={cn("sticky-rail pb-8", className)}>
      {children}
    </div>
  );
}

const MOBILE_CAROUSEL_SLOTS: readonly AdSlotId[] = ["sidebar_1", "sidebar_2", "sidebar_3"];
const MOBILE_LOOP_SLIDES: readonly { key: string; slotId: AdSlotId }[] = [
  { key: "clone-last", slotId: MOBILE_CAROUSEL_SLOTS[MOBILE_CAROUSEL_SLOTS.length - 1] },
  ...MOBILE_CAROUSEL_SLOTS.map((slotId, index) => ({ key: `slide-${index}`, slotId })),
  { key: "clone-first", slotId: MOBILE_CAROUSEL_SLOTS[0] },
];

/**
 * Inline 3-ad horizontal carousel widget.
 * - Placed ONCE per page (never fixed/stuck at screen bottom).
 * - Vertically scrollable with the page; internally horizontally scrollable in a seamless infinite loop.
 * - Auto-scrolls forward through all 3 slides continuously while visible, pausing on touch/interaction.
 * - `visibility="mobile"` (default): hidden at xl+ so desktop article rails own the inventory.
 * - `visibility="always"`: show on all breakpoints (Zone B listing hubs).
 */
export function MobileHorizontalAdCarousel({
  className,
  visibility = "mobile",
  context = "default",
}: {
  className?: string;
  visibility?: "mobile" | "always";
  context?: AdContext;
}) {
  const count = MOBILE_CAROUSEL_SLOTS.length;
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackIndexRef = useRef(1);
  const settleTimerRef = useRef<number | undefined>(undefined);
  const resumeTimerRef = useRef<number | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const getChildLeft = useCallback((trackIdx: number) => {
    const track = trackRef.current;
    const child = track?.children[trackIdx] as HTMLElement | undefined;
    if (!track || !child) return 0;
    return child.offsetLeft - track.offsetLeft;
  }, []);

  const jumpSilentlyToTrackIndex = useCallback(
    (trackIdx: number) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollLeft = getChildLeft(trackIdx);
      trackIndexRef.current = trackIdx;
    },
    [getChildLeft],
  );

  const scrollToTrackIndex = useCallback(
    (trackIdx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clampedTrack = Math.max(0, Math.min(count + 1, trackIdx));
      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trackIndexRef.current = clampedTrack;
      const logical = ((clampedTrack - 1) % count + count) % count;
      setActiveIndex(logical);
      track.scrollTo({
        left: getChildLeft(clampedTrack),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [count, getChildLeft],
  );

  const stepBy = useCallback(
    (delta: 1 | -1) => {
      // Ensure we start from a real slide index before stepping
      let current = trackIndexRef.current;
      if (current === 0) {
        jumpSilentlyToTrackIndex(count);
        current = count;
      } else if (current === count + 1) {
        jumpSilentlyToTrackIndex(1);
        current = 1;
      }
      scrollToTrackIndex(current + delta);
    },
    [count, jumpSilentlyToTrackIndex, scrollToTrackIndex],
  );

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 6500);
  }, []);

  // Position track on real slide 1 on mount and resize
  useEffect(() => {
    const align = () => {
      const target = Math.max(1, Math.min(count, trackIndexRef.current));
      jumpSilentlyToTrackIndex(target);
    };
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [count, jumpSilentlyToTrackIndex]);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isVisible || isPaused || prefersReduced) return;

    const interval = window.setInterval(() => {
      stepBy(1);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isVisible, isPaused, stepBy]);

  useEffect(() => {
    return () => {
      window.clearTimeout(resumeTimerRef.current);
      window.clearTimeout(settleTimerRef.current);
    };
  }, []);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    // Find closest slide by offsetLeft
    let nearest = 1;
    let minDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < track.children.length; i += 1) {
      const child = track.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        nearest = i;
      }
    }

    const logical = ((nearest - 1) % count + count) % count;
    if (logical !== activeIndex) {
      setActiveIndex(logical);
    }

    window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      if (nearest === 0) {
        jumpSilentlyToTrackIndex(count);
      } else if (nearest === count + 1) {
        jumpSilentlyToTrackIndex(1);
      } else {
        trackIndexRef.current = nearest;
      }
    }, 150);
  };

  const hasPaidSponsor = MOBILE_CAROUSEL_SLOTS.some((id) => {
    const c = adSlotsConfig[id];
    return (
      (c.mode === "sponsor" && Boolean(c.sponsor)) ||
      (c.mode === "adsense" && Boolean(c.adsenseClient && c.adsenseSlot))
    );
  });

  return (
    <section
      ref={wrapperRef}
      data-nosnippet
      aria-label={hasPaidSponsor ? "Sponsored highlights carousel" : "ZAFTYS product highlights"}
      className={cn(
        "my-7 rounded-2xl border border-navy/15 bg-slate-50/90 p-3.5 shadow-sm",
        visibility === "mobile" && "lg:hidden",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {hasPaidSponsor ? (
            <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-navy/60">
              Sponsored · {activeIndex + 1}/{count}
            </span>
          ) : null}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose highlight slide">
            {MOBILE_CAROUSEL_SLOTS.map((slotId, index) => (
              <button
                key={slotId}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`Show highlight ${index + 1} of ${count}`}
                onClick={() => {
                  pauseTemporarily();
                  scrollToTrackIndex(index + 1);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  activeIndex === index ? "w-5 bg-accent" : "w-1.5 bg-navy/25 hover:bg-navy/45",
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous highlight"
            onClick={() => {
              pauseTemporarily();
              stepBy(-1);
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-navy/15 bg-white text-navy/75 transition-colors hover:border-navy/35 hover:text-navy"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            aria-label="Next highlight"
            onClick={() => {
              pauseTemporarily();
              stepBy(1);
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-navy/15 bg-white text-navy/75 transition-colors hover:border-navy/35 hover:text-navy"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onTouchStart={pauseTemporarily}
        onPointerDown={pauseTemporarily}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-0.5"
      >
        {MOBILE_LOOP_SLIDES.map(({ key, slotId }) => {
          const isClone = key.startsWith("clone-");
          return (
            <div
              key={key}
              aria-hidden={isClone || undefined}
              className="w-full shrink-0 snap-center"
            >
              <SmartAdSlot
                slotId={slotId}
                context={context}
                compact
                decorative={isClone}
                className="h-full min-h-[215px] sm:min-h-0"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
