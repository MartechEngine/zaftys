import { cn } from "@/lib/utils";

type AgentChatMediaPairProps = {
  className?: string;
  heading?: string;
  subcopy?: string;
};

/**
 * Desktop (landscape) + mobile vertical agent-chat proof pair.
 * Uses silent WebM loops with static posters for LCP / prefers-reduced-motion.
 */
export function AgentChatMediaPair({
  className,
  heading = "Chat-first TMS on desktop and mobile",
  subcopy = "Ask what needs attention, get exception lists, then approve actions: same agentic chat model across wide desk screens and vertical phone layouts.",
}: AgentChatMediaPairProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Agentic TMS · Chat Mode</p>
        <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">{heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{subcopy}</p>
      </div>

      <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_0.7fr]">
        {/* Desktop chat frame */}
        <figure className="overflow-hidden rounded-xl border border-border bg-[#0c1220] shadow-lg">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#121a2b] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
            <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
            <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
            <span className="ml-2 truncate font-mono text-[10px] text-white/40">
              app.zaftys.com/agent · desktop
            </span>
          </div>
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/tms/2026-agent-chat-desktop.webp"
            width={1280}
            height={800}
            aria-label="ZAFTYS TMS agentic chat on desktop answering what needs attention"
            className="block h-auto w-full bg-[#0c1220] object-contain motion-reduce:hidden"
          >
            <source src="/media/agent-chat-desktop.webm" type="video/webm" />
          </video>
          <img
            src="/images/tms/2026-agent-chat-desktop.webp"
            alt="ZAFTYS TMS agentic chat on desktop"
            width={1280}
            height={800}
            className="hidden h-auto w-full bg-[#0c1220] object-contain motion-reduce:block"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="border-t border-white/10 bg-[#121a2b] px-3 py-2 text-[11px] text-white/55">
            Desktop chat · “What needs attention right now?” → exception list + next action
          </figcaption>
        </figure>

        {/* Mobile vertical phone frame */}
        <figure className="mx-auto w-full max-w-[280px]">
          <div className="relative rounded-[2.25rem] bg-gradient-to-b from-slate-600 to-slate-950 p-[9px] shadow-2xl ring-1 ring-black/20">
            <div className="absolute left-1/2 top-2.5 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-b-2xl bg-black ring-1 ring-white/5" />
            <div className="overflow-hidden rounded-[1.55rem] bg-[#0c1220]">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/tms/2026-agent-chat-mobile.webp"
                width={360}
                height={780}
                aria-label="ZAFTYS TMS agentic chat on mobile vertical layout"
                className="block h-auto w-full bg-[#0c1220] object-contain motion-reduce:hidden"
              >
                <source src="/media/agent-chat-mobile.webm" type="video/webm" />
              </video>
              <img
                src="/images/tms/2026-agent-chat-mobile.webp"
                alt="ZAFTYS TMS agentic chat on mobile"
                width={360}
                height={780}
                className="hidden h-auto w-full bg-[#0c1220] object-contain motion-reduce:block"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-navy">
            Mobile vertical · same chat model
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
