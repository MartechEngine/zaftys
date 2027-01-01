import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PageHeroProps = {
  badge?: string;
  title: ReactNode;
  description: string;
  /** When omitted, render `backdrop` or unified navy architectural backdrop */
  imageSrc?: string;
  imageAlt?: string;
  /** Designed visual instead of a photo (used when imageSrc is absent) */
  backdrop?: ReactNode;
  children?: ReactNode;
  /** Optional alignment override (defaults to left-aligned across site) */
  align?: "left" | "center";
  /** Unified height preset: default (flagship/hub) or compact (leaf/detail) */
  size?: "default" | "compact";
  className?: string;
  /** Optional content above the badge (e.g. back link) */
  prepend?: ReactNode;
};

/** Typical marketing hero JPEG aspect (Vite-bundled assets ~1600×1050-1920×1080). */
const HERO_WIDTH = 1920;
const HERO_HEIGHT = 1080;

function UnifiedNavyBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 bg-navy">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 75% at 88% 18%, hsl(212 42% 18% / 0.72), transparent 62%)",
        }}
      />
    </div>
  );
}

export function PageHero({
  badge,
  title,
  description,
  imageSrc,
  imageAlt = "",
  backdrop,
  children,
  align = "left",
  size = "default",
  className,
  prepend,
}: PageHeroProps) {
  const centered = align === "center";
  const compact = size === "compact";

  return (
    <section
      className={cn(
        "relative flex items-center overflow-hidden bg-navy text-white",
        compact
          ? "min-h-[380px] pb-12 pt-28 md:min-h-[400px] md:pb-14 md:pt-32"
          : "min-h-[440px] pb-14 pt-28 md:min-h-[460px] md:pb-16 md:pt-32",
        className,
      )}
    >
      <div className="absolute inset-0">
        {imageSrc ? (
          <>
            <img
              src={imageSrc}
              alt={imageAlt}
              width={HERO_WIDTH}
              height={HERO_HEIGHT}
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              {...({ fetchpriority: "high" } as Record<string, string>)}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/65" />
          </>
        ) : (
          backdrop ?? <UnifiedNavyBackdrop />
        )}
      </div>

      <div className="container relative z-10 mx-auto container-padding">
        {prepend}
        <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
          {badge && (
            <div
              className={cn(
                "mb-4 flex items-center gap-3 sm:mb-5",
                centered && "justify-center",
              )}
            >
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                {badge}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
              />
            </div>
          )}
          <h1 className="mb-4 animate-fade-in-up break-words font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p
            className={cn(
              "animate-fade-in-up text-base leading-relaxed text-slate-300 md:text-lg",
              centered ? "mx-auto max-w-2xl" : "max-w-2xl",
            )}
            style={{ animationDelay: "0.15s" }}
          >
            {description}
          </p>
          {children && (
            <div className="mt-7 animate-fade-in-up sm:mt-8" style={{ animationDelay: "0.3s" }}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
