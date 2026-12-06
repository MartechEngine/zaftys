import { useState } from "react";
import { Check, Copy, MessageCircle, RotateCcw } from "lucide-react";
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
 * Shared neumorphic utility action bar for all /free-tools/* calculators.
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
      <button
        type="button"
        onClick={handleCopy}
        className="hw-key inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        {copied ? (
          <Check size={13} className="mr-1.5 text-emerald-300" />
        ) : (
          <Copy size={13} className="mr-1.5 text-slate-300" />
        )}
        {copied ? "Copied" : copyLabel}
      </button>
      <button
        type="button"
        onClick={handleWhatsApp}
        className="hw-key inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold text-slate-100 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        <MessageCircle size={13} className="mr-1.5 text-slate-300" />
        {whatsappLabel}
      </button>
      {onReset && (
        <button
          type="button"
          onClick={handleReset}
          className="hw-key inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          <RotateCcw size={13} className="mr-1.5 text-slate-300" />
          {resetLabel}
        </button>
      )}
    </div>
  );
}
