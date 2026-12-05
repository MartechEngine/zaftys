import { useState } from "react";
import { Check, Copy, MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

type ToolActionBarProps = {
  toolSlug: string;
  summaryText: string;
  onReset?: () => void;
  resetLabel?: string;
  copyLabel?: string;
  whatsappLabel?: string;
  className?: string;
};

/**
 * Shared utility action bar for all /free-tools/* calculators.
 * Provides 1-click Copy Summary, WhatsApp Share, and Reset with GA4 tracking.
 */
export function ToolActionBar({
  toolSlug,
  summaryText,
  onReset,
  resetLabel = "Reset",
  copyLabel = "Copy Summary",
  whatsappLabel = "Share on WhatsApp",
  className = "",
}: ToolActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "copy_summary" });
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleWhatsApp = () => {
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "share_whatsapp" });
    const url = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "reset" });
    onReset?.();
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 print:hidden ${className}`}>
      <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="h-8 text-xs">
        {copied ? <Check size={13} className="mr-1.5 text-emerald-600" /> : <Copy size={13} className="mr-1.5" />}
        {copied ? "Copied" : copyLabel}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleWhatsApp}
        className="h-8 border-emerald-600/30 text-xs text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
      >
        <MessageCircle size={13} className="mr-1.5" />
        {whatsappLabel}
      </Button>
      {onReset && (
        <Button type="button" variant="ghost" size="sm" onClick={handleReset} className="h-8 text-xs text-muted-foreground">
          <RotateCcw size={13} className="mr-1.5" />
          {resetLabel}
        </Button>
      )}
    </div>
  );
}
