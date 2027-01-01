import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button fills - accent for primary commercial CTAs, on-dark for navy heroes.
 *
 * Primary brand CTA = accent (orange).
 * Secondary on light = outline-brand (white → navy).
 * Secondary on navy = on-dark-outline.
 * WhatsApp = whatsapp (green).
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold ring-offset-background transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-center max-w-full",
  {
    variants: {
      variant: {
        /** Navy solid - rare; prefer accent for primary CTAs */
        default:
          "border border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary-light hover:shadow-md",
        destructive:
          "border border-transparent bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        /** Neutral UI chrome only - not marketing CTAs */
        outline:
          "border border-input bg-white text-foreground shadow-sm hover:border-primary/40 hover:bg-surface hover:text-foreground",
        /** Secondary CTA on light surfaces: white fill → navy fill on hover */
        "outline-brand":
          "border border-primary bg-white text-primary shadow-sm hover:bg-primary hover:text-primary-foreground hover:shadow-md",
        secondary:
          "border border-transparent bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "border border-transparent bg-transparent text-navy hover:bg-navy/5 hover:text-navy",
        link: "border border-transparent bg-transparent text-primary underline-offset-4 hover:underline",
        /** PRIMARY CTA, Signature ZAFTYS Orange (#F07818 -> #D96610) */
        accent:
          "border border-transparent bg-accent text-accent-foreground shadow-[0_6px_20px_rgba(240,120,24,0.3)] hover:bg-accent-hover hover:text-accent-foreground hover:shadow-[0_8px_24px_rgba(240,120,24,0.38)]",
        /** Signature Navy-to-Orange gradient CTA */
        "navy-orange":
          "border border-white/15 bg-[image:var(--gradient-navy-orange)] text-white shadow-md hover:opacity-95 hover:shadow-lg",
        /** Solid white/platinum on navy, executive high-contrast CTA */
        "on-dark":
          "border border-silver/40 bg-white text-navy shadow-sm hover:bg-slate-100 hover:text-navy hover:shadow-md",
        /** Secondary CTA on navy/dark, deep navy surface (#172331 -> #1C2B3D) */
        "on-dark-outline":
          "border border-white/25 bg-navy-surface/80 text-[#F5F5F2] shadow-none hover:border-accent/60 hover:bg-navy-surface-hover hover:text-white",
        /** WhatsApp - always green solid */
        whatsapp:
          "border border-whatsapp-border bg-whatsapp text-white shadow-md hover:bg-whatsapp-hover hover:shadow-lg",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-auto min-h-11 rounded-lg px-6 py-3 sm:px-8 sm:py-4 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
