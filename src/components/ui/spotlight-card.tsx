import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  "aria-label"?: string;
};

type LinkCardProps = BaseProps & {
  to: string;
  href?: never;
};

type AnchorCardProps = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
};

type StaticCardProps = BaseProps & {
  to?: never;
  href?: never;
};

export type SpotlightDarkCardProps = LinkCardProps | AnchorCardProps | StaticCardProps;

/**
 * Reusable dark enterprise card with pointer-following orange-blue spotlight
 * lighting (mouse-only, disabled on touch devices and prefers-reduced-motion).
 * Intended for dark navy sections so light-background bands remain untouched.
 */
export function SpotlightDarkCard({
  children,
  className,
  featured = false,
  ...rest
}: SpotlightDarkCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const spotlightStyle = {
    "--spot-color": featured
      ? "rgba(240, 120, 24, 0.22)"
      : "rgba(240, 120, 24, 0.16)",
  } as CSSProperties;

  const isInteractive = "to" in rest && Boolean(rest.to) || "href" in rest && Boolean(rest.href);

  const sharedClassName = cn(
    "eco-spotlight-card group relative z-10 overflow-hidden rounded-2xl border backdrop-blur-[2px] transition-[border-color,background-color,box-shadow,transform] duration-200",
    isInteractive &&
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
    featured
      ? "border-accent/45 bg-navy/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_28px_rgba(0,0,0,0.52),0_0_20px_rgba(240,120,24,0.12)] hover:-translate-y-[1.5px] hover:border-accent/90 hover:bg-[#102033]/95 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_32px_rgba(0,0,0,0.6),0_0_24px_rgba(240,120,24,0.2)]"
      : "border-[#94A3B8]/25 bg-navy/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_28px_rgba(0,0,0,0.52)] hover:-translate-y-[1.5px] hover:border-accent/70 hover:bg-[#0F1D2E]/95 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.11),0_14px_32px_rgba(0,0,0,0.6),0_0_20px_rgba(240,120,24,0.12)]",
    className,
  );

  const overlay = (
    <span
      aria-hidden="true"
      className="eco-spotlight-overlay pointer-events-none absolute inset-0 z-0 rounded-2xl"
    />
  );

  if ("to" in rest && rest.to) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        to={rest.to}
        aria-label={rest["aria-label"]}
        onPointerMove={handlePointerMove}
        style={spotlightStyle}
        className={sharedClassName}
      >
        {overlay}
        {children}
      </Link>
    );
  }

  if ("href" in rest && rest.href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={rest.href}
        target={rest.target}
        rel={rest.rel}
        aria-label={rest["aria-label"]}
        onPointerMove={handlePointerMove}
        style={spotlightStyle}
        className={sharedClassName}
      >
        {overlay}
        {children}
      </a>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      aria-label={rest["aria-label"]}
      onPointerMove={handlePointerMove}
      style={spotlightStyle}
      className={sharedClassName}
    >
      {overlay}
      {children}
    </div>
  );
}
