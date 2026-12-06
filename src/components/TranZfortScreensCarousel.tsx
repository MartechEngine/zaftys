import { cn } from "@/lib/utils";

/**
 * 6-screen TranZfort walkthrough carousel using real shipped Android UI stills
 * (including Supplier Post Load, Route/Time Estimate, and In-App Chat with Embedded Load Card).
 * See docs/product-visuals-and-positioning-review-dec-26.md §2.3 & §7.
 */
const SCREENS = [
  {
    title: "Post Load",
    src: "/images/blog/tranzfort-walkthrough/02-supplier-home-post-load.jpeg",
    alt: "TranZfort Android supplier home showing Post Load and active loads",
  },
  {
    title: "Route & Time",
    src: "/images/blog/tranzfort-walkthrough/07-create-supplier-load.jpg",
    alt: "TranZfort create load form with automatic corridor distance and transit time estimate",
  },
  {
    title: "Find Loads",
    src: "/images/blog/tranzfort-walkthrough/03-find-loads-list.jpg",
    alt: "TranZfort trucker Find Loads list with corridor filters",
  },
  {
    title: "Load Detail",
    src: "/images/blog/tranzfort-walkthrough/04-load-detail.jpg",
    alt: "TranZfort load detail screen with Call, View, and In-App Chat actions",
  },
  {
    title: "Chat + Load Card",
    src: "/images/blog/tranzfort-walkthrough/06-in-app-chat.png",
    alt: "TranZfort in-app chat thread with embedded structured load card and route link",
  },
  {
    title: "Book",
    src: "/images/tranzfort/book-2026.jpg",
    alt: "TranZfort load detail with Book This Load conversion action",
  },
] as const;

/** Duplicated for seamless infinite scroll loop */
const SCROLL_TRACK = [...SCREENS, ...SCREENS];

type TranZfortScreensCarouselProps = {
  className?: string;
  /** navy = Home-style edge fade; light = white/muted sections */
  surface?: "navy" | "light";
};

function PhoneFrame({
  src,
  alt,
  title,
  surface,
  decorative = false,
}: {
  src: string;
  alt: string;
  title: string;
  surface: "navy" | "light";
  decorative?: boolean;
}) {
  return (
    <div
      className="relative w-[200px] shrink-0 sm:w-[220px]"
      aria-hidden={decorative || undefined}
    >
      <div
        className={cn(
          "relative rounded-[2.25rem] p-[9px] shadow-2xl ring-1 ring-white/15",
          "bg-gradient-to-b from-slate-600 to-slate-950",
        )}
      >
        <div className="absolute top-2.5 left-1/2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-b-2xl bg-black ring-1 ring-white/5" />
        <div className="aspect-[9/19.5] overflow-hidden rounded-[1.55rem] bg-[#f7f5f1]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
      <p
        className={cn(
          "mt-3 text-center text-xs font-bold uppercase tracking-widest",
          surface === "navy" ? "text-silver" : "text-navy",
        )}
      >
        {title}
      </p>
    </div>
  );
}

export function TranZfortScreensCarousel({ className, surface = "navy" }: TranZfortScreensCarouselProps) {
  const fadeFrom = surface === "navy" ? "from-navy" : "from-white";

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r to-transparent",
          fadeFrom,
        )}
        aria-hidden
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l to-transparent",
          fadeFrom,
        )}
        aria-hidden
      />

      {/* Continuous scroll - pauses on hover; honors prefers-reduced-motion */}
      <div
        className={cn(
          "flex w-max gap-8 py-2",
          "animate-tranzfort-scroll motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-6 motion-reduce:w-full",
          "hover:[animation-play-state:paused]",
        )}
        aria-label="TranZfort app screens: Post Load, Route & Time, Find Loads, Load Detail, Chat with Load Card, Book"
      >
        {SCROLL_TRACK.map((item, index) => (
          <PhoneFrame
            key={`${item.title}-${index}`}
            src={item.src}
            alt={index >= SCREENS.length ? "" : item.alt}
            title={item.title}
            surface={surface}
            decorative={index >= SCREENS.length}
          />
        ))}
      </div>
    </div>
  );
}
