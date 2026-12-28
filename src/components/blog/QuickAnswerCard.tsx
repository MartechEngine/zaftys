import { Link } from "react-router-dom";
import { ArrowRight, Calculator, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

export type BlogQuickAnswer = {
  eyebrow?: string;
  headline: string;
  scopeLabel?: string;
  rows: readonly { label: string; value: string }[];
  toolCta?: { label: string; to: string };
  secondaryCta?: { label: string; to?: string; whatsappMessage?: string };
};

export function QuickAnswerCard({ data }: { data: BlogQuickAnswer }) {
  return (
    <section
      aria-label="Quick answer summary"
      className="my-6 rounded-xl border-2 border-primary/20 bg-white p-5 shadow-sm md:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-heading font-bold uppercase tracking-widest text-primary">
          {data.eyebrow ?? "60-Second Quick Answer"}
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">
          {data.scopeLabel ?? "Operations Reference"}
        </span>
      </div>
      <h2 className="font-heading text-lg font-bold leading-snug text-navy md:text-xl">
        {data.headline}
      </h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <tbody>
            {data.rows.map((row) => (
              <tr key={row.label} className="border-t border-border/70">
                <th className="w-2/5 py-2.5 pr-4 font-semibold text-navy">{row.label}</th>
                <td className="py-2.5 text-navy/85">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(data.toolCta || data.secondaryCta) && (
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
          {data.toolCta && (
            <Link
              to={data.toolCta.to}
              onClick={() =>
                trackEvent("tool_result_cta_click", {
                  placement: "blog_quick_answer",
                  cta_target: data.toolCta!.to,
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary/90"
            >
              <Calculator size={14} />
              {data.toolCta.label}
              <ArrowRight size={14} />
            </Link>
          )}
          {data.secondaryCta?.to && (
            <Link
              to={data.secondaryCta.to}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy/20 bg-slate-50 px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-slate-100"
            >
              {data.secondaryCta.label} <ArrowRight size={14} />
            </Link>
          )}
          {data.secondaryCta?.whatsappMessage && (
            <a
              href={whatsappUrl(data.secondaryCta.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_whatsapp", { placement: "blog_quick_answer", intent: "quote" })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
            >
              <MessageCircle size={14} />
              {data.secondaryCta.label}
            </a>
          )}
        </div>
      )}
    </section>
  );
}
