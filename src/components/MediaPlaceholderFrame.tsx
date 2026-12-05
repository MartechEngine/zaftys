import { Film, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type MediaPlaceholderFrameProps = {
  slotId: string;
  title: string;
  story: string;
  expectedPath: string;
  aspect?: "desktop" | "mobile";
  chromeLabel?: string;
  posterSrc?: string;
  className?: string;
};

/**
 * CLS-safe placeholder frame for upcoming WebM/MP4 loops & fresh 2026 product stills.
 * Drop real assets at `expectedPath` and switch to IntelligenceProductShot (videoSrc + poster).
 * See docs/product-visuals-and-positioning-review-dec-26.md §3.2.
 */
export function MediaPlaceholderFrame({
  slotId,
  title,
  story,
  expectedPath,
  aspect = "desktop",
  chromeLabel = "app.zaftys.com",
  posterSrc,
  className,
}: MediaPlaceholderFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-silver/30 bg-[#0c1220] text-white shadow-lg",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#121a2b] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
          <span className="ml-2 font-mono text-[10px] text-silver/70">{chromeLabel}</span>
        </div>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-silver">
          {slotId} · Media Slot
        </span>
      </div>

      <div
        className={cn(
          "relative flex flex-col items-center justify-center p-6 text-center",
          aspect === "mobile" ? "aspect-[9/16] max-h-[420px] mx-auto" : "aspect-[16/10]",
          "bg-gradient-to-br from-[#0D1E3A] via-[#13294B] to-[#0A1628]",
        )}
      >
        {posterSrc ? (
          <img
            src={posterSrc}
            alt={title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-20"
          />
        ) : null}
        <div className="relative z-10 max-w-md space-y-2.5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-silver/35 bg-white/10 text-silver">
            <PlayCircle size={24} />
          </div>
          <p className="font-heading text-base font-bold text-white">{title}</p>
          <p className="text-xs leading-relaxed text-slate-300">{story}</p>
          <div className="inline-flex items-center gap-1.5 rounded-md border border-silver/25 bg-black/30 px-2.5 py-1 font-mono text-[10px] text-silver">
            <Film size={12} />
            <span>Drop WebM/MP4 (~180–400 KB) + poster → {expectedPath}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
