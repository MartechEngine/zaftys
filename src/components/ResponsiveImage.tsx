import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const aspectClasses = {
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/10": "aspect-[16/10]",
  "2/1": "aspect-[2/1]",
  "16/9": "aspect-video",
  square: "aspect-square",
} as const;

const defaultAspectDims: Record<keyof typeof aspectClasses, { width: number; height: number }> = {
  "4/3": { width: 1200, height: 900 },
  "3/2": { width: 1200, height: 800 },
  "16/10": { width: 1280, height: 800 },
  "2/1": { width: 1200, height: 600 },
  "16/9": { width: 1280, height: 720 },
  square: { width: 800, height: 800 },
};

export type ImageAspectRatio = keyof typeof aspectClasses;

type ResponsiveImageProps = {
  src: string;
  alt: string;
  aspectRatio?: ImageAspectRatio;
  /** Fill the parent container (for hero backgrounds). Parent must be positioned. */
  fill?: boolean;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectFit?: "cover" | "contain";
  width?: number;
  height?: number;
};

const ResponsiveImage = ({
  src,
  alt,
  aspectRatio = "3/2",
  fill = false,
  className,
  imgClassName,
  priority = false,
  objectFit = "contain",
  width,
  height,
}: ResponsiveImageProps) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(Boolean(priority));
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
    const complete = Boolean(imgRef.current?.complete && imgRef.current.naturalWidth > 0);
    setLoaded(Boolean(priority) || complete);
  }, [src, priority]);

  const fitClass = objectFit === "cover" ? "object-cover" : "object-contain";
  const resolvedDims = defaultAspectDims[aspectRatio];
  const imgWidth = width ?? resolvedDims.width;
  const imgHeight = height ?? resolvedDims.height;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface",
        fill ? "absolute inset-0 h-full w-full" : cn("w-full", aspectClasses[aspectRatio]),
        !fill && objectFit === "contain" && "flex items-center justify-center",
        className
      )}
    >
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-muted/60 via-muted/30 to-muted/60" />
      )}

      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted/50 text-muted-foreground">
          <ImageIcon size={28} className="opacity-40" />
          <span className="text-xs font-medium uppercase tracking-wider opacity-60">Image unavailable</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={imgWidth}
          height={imgHeight}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          {...(priority ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={cn(
            "transition-opacity duration-300",
            fill
              ? cn("absolute inset-0 h-full w-full", fitClass)
              : cn("h-full w-full", fitClass),
            loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
};

export default ResponsiveImage;
