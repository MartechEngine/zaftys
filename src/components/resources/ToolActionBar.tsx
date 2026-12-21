import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, FileDown, Loader2, MessageCircle, RotateCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

type ToolActionBarProps = {
  toolSlug: string;
  summaryText: string;
  onReset?: () => void;
  onClearBlank?: () => void;
  onDownloadPdf?: () => void | Promise<void>;
  pdfLabel?: string;
  resetLabel?: string;
  clearBlankLabel?: string;
  copyLabel?: string;
  whatsappLabel?: string;
  extraActions?: ReactNode;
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
  onClearBlank,
  onDownloadPdf,
  pdfLabel = "Download PDF",
  resetLabel = "Reset",
  clearBlankLabel = "Start Blank",
  copyLabel = "Copy Summary",
  whatsappLabel = "Share on WhatsApp",
  extraActions,
  className = "",
}: ToolActionBarProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmBlank, setConfirmBlank] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleDownloadPdf = async () => {
    if (!onDownloadPdf || downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      await onDownloadPdf();
      trackEvent("tool_pdf_download", { tool_slug: toolSlug });
      toast({ title: "PDF downloaded", description: "Your summary PDF has been saved." });
    } catch {
      toast({
        title: "PDF export failed",
        description: "Please retry or use browser Print (Ctrl+P) to save as PDF.",
        variant: "destructive",
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleCopy = async () => {
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "copy_summary" });
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      toast({ title: "Copied to clipboard", description: "Summary ready to paste or share." });
      schedule(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Clipboard blocked",
        description: "Your browser blocked clipboard access. Use Share on WhatsApp or Download PDF.",
        variant: "destructive",
      });
    }
  };

  const handleWhatsApp = () => {
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "share_whatsapp" });
    const url = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleClearBlank = () => {
    if (!confirmBlank) {
      setConfirmBlank(true);
      schedule(() => setConfirmBlank(false), 3000);
      return;
    }
    setConfirmBlank(false);
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "clear_blank" });
    onClearBlank?.();
    toast({ title: "Cleared to blank form", description: "Sample data removed." });
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      schedule(() => setConfirmReset(false), 3000);
      return;
    }
    setConfirmReset(false);
    trackEvent("tool_calculate_click", { tool_slug: toolSlug, action: "reset" });
    onReset?.();
    toast({ title: "Inputs reset", description: "Restored calculator to default values." });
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
      {onDownloadPdf && (
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          className="hw-key hw-key-tone-sky inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:opacity-60"
        >
          {downloadingPdf ? (
            <Loader2 size={13} className="mr-1.5 animate-spin" />
          ) : (
            <FileDown size={13} className="mr-1.5" />
          )}
          {downloadingPdf ? "Generating..." : pdfLabel}
        </button>
      )}
      {extraActions}
      {onClearBlank && (
        <button
          type="button"
          onClick={handleClearBlank}
          className={`hw-key inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
            confirmBlank ? "text-amber-300 ring-1 ring-amber-400/50" : "text-slate-200 hover:text-white"
          }`}
        >
          {confirmBlank ? "Confirm Clear?" : clearBlankLabel}
        </button>
      )}
      {onReset && (
        <button
          type="button"
          onClick={handleReset}
          className={`hw-key inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
            confirmReset ? "text-amber-300 ring-1 ring-amber-400/50" : "text-slate-200 hover:text-white"
          }`}
        >
          <RotateCcw size={13} className={`mr-1.5 ${confirmReset ? "text-amber-300" : "text-slate-300"}`} />
          {confirmReset ? "Confirm Reset?" : resetLabel}
        </button>
      )}
    </div>
  );
}
