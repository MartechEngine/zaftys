import { useId } from "react";
import { Cpu, Monitor, Truck, type LucideIcon } from "lucide-react";
import { SpotlightDarkCard } from "@/components/ui/spotlight-card";
import { paths } from "@/lib/site-paths";
import logoTranzfort from "@/assets/logo-tranzfort.webp";

type EcosystemPillar = {
  id: "nan-c" | "tms" | "tranzfort" | "logistics";
  title: string;
  description: string;
  to: string;
  icon?: LucideIcon;
  logoSrc?: string;
  featured?: boolean;
};

const ECOSYSTEM_PILLARS: readonly EcosystemPillar[] = [
  {
    id: "logistics",
    title: "ZAFTYS Fleet",
    description: "Owned trucks & freight execution",
    to: paths.logistics.hub,
    icon: Truck,
    featured: true,
  },
  {
    id: "tms",
    title: "ZAFTYS TMS",
    description: "Transport management",
    to: paths.technology.tms,
    icon: Monitor,
  },
  {
    id: "tranzfort",
    title: "TranZfort",
    description: "Digital freight marketplace",
    to: paths.network.tranzfort,
    logoSrc: logoTranzfort,
  },
  {
    id: "nan-c",
    title: "NAN-C AI",
    description: "Local-first logistics intelligence",
    to: paths.nanC,
    icon: Cpu,
  },
];

/**
 * Curved connector paths routed from the central hub perimeter outward to each
 * pillar card's inner edge in the 616x206 coordinate space so the entire light
 * segment travels cleanly through open space with seamless endpoint attachment.
 */
const CONNECTOR_BEAMS = [
  { id: "logistics", d: "M 264 56 Q 236 44 196 44", delay: "0s" },
  { id: "tms", d: "M 352 56 Q 380 44 420 44", delay: "0.7s" },
  { id: "tranzfort", d: "M 264 150 Q 236 162 196 162", delay: "1.4s" },
  { id: "nan-c", d: "M 352 150 Q 380 162 420 162", delay: "2.1s" },
] as const;

function EcosystemPillarCard({
  pillar,
  compact = false,
}: {
  pillar: EcosystemPillar;
  compact?: boolean;
}) {
  const Icon = pillar.icon;

  return (
    <SpotlightDarkCard
      to={pillar.to}
      featured={pillar.featured}
      aria-label={`${pillar.title}: ${pillar.description}`}
      className={`flex items-center gap-3 ${compact ? "p-3" : "px-3.5 py-3.5 xl:px-4 xl:py-4"}`}
    >
      <div
        className={`relative z-10 flex shrink-0 items-center justify-center rounded-xl border transition-colors ${
          compact ? "h-9 w-9" : "h-10 w-10 xl:h-11 xl:w-11"
        } ${
          pillar.featured
            ? "border-accent/45 bg-accent/15 text-accent-light group-hover:border-accent/70 group-hover:bg-accent/25"
            : "border-white/15 bg-navy-surface/90 text-[#F5F5F2] group-hover:border-accent/50 group-hover:text-accent-light"
        }`}
      >
        {pillar.logoSrc ? (
          <img
            src={pillar.logoSrc}
            alt=""
            aria-hidden="true"
            width={compact ? 24 : 28}
            height={compact ? 24 : 28}
            className={compact ? "h-6 w-6 object-contain" : "h-7 w-7 object-contain"}
            loading="eager"
            decoding="async"
          />
        ) : Icon ? (
          <Icon size={compact ? 18 : 20} strokeWidth={1.85} aria-hidden="true" />
        ) : null}
      </div>
      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-heading font-bold tracking-tight text-[#F5F5F2] group-hover:text-white ${
              compact ? "text-xs sm:text-sm" : "text-sm xl:text-[15px]"
            }`}
          >
            {pillar.title}
          </span>
        </div>
        <p
          className={`mt-0.5 leading-snug text-[#B8C0CA] ${
            compact ? "text-[11px]" : "text-xs"
          }`}
        >
          {pillar.description}
        </p>
      </div>
    </SpotlightDarkCard>
  );
}

/**
 * Interactive 4-pillar ZAFTYS Logistics Ecosystem hub-and-spoke diagram.
 * Renders a 3-column hub-and-spoke visualization on tablet/desktop (md+) with
 * layered CSS/SVG light-flow connectors, a luminous perimeter-sweep central hub,
 * and pointer-responsive spotlight cards; simplifies cleanly on mobile (< md)
 * and under prefers-reduced-motion.
 */
export function HomeEcosystemDiagram() {
  const [fleet, tms, tranzfort, nanC] = ECOSYSTEM_PILLARS;
  const uid = useId().replace(/:/g, "");
  const spineGradId = `eco-spine-${uid}`;

  return (
    <div
      aria-label="ZAFTYS Logistics Ecosystem: four connected pillars"
      className="relative w-full"
    >
      {/* Diagram heading with subtle side rules */}
      <div className="mb-4 flex items-center justify-center gap-3 sm:mb-5">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-transparent to-[#F07818]/65 sm:w-10"
        />
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F5F2]/90 sm:text-xs">
          ONE ECOSYSTEM. <span className="text-[#F07818]">FOUR</span> WAYS FORWARD.
        </p>
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-l from-transparent to-[#F07818]/65 sm:w-10"
        />
      </div>

      {/* Tablet & Desktop (md+): 3-column hub-and-spoke grid with localized backdrop depth */}
      <div className="relative hidden md:block">
        {/* Subtle localized dark radial backing so truck cab highlights never wash out connectors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -inset-y-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(8,14,22,0.58)_0%,rgba(8,14,22,0.24)_58%,transparent_82%)]"
        />

        {/* Connector paths routed cleanly from hub perimeter to each pillar card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 616 206"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id={spineGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0" />
              <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle vertical structural spine through the central hub */}
          <line
            x1="308"
            y1="4"
            x2="308"
            y2="202"
            stroke={`url(#${spineGradId})`}
            strokeWidth="1.2"
          />

          {/* Quiet base connector + 3-layer traveling light segment (outer glow, trail, crisp core) */}
          {CONNECTOR_BEAMS.map((beam) => (
            <g key={beam.id}>
              <path
                d={beam.d}
                fill="none"
                stroke="#94A3B8"
                strokeOpacity="0.34"
                strokeWidth="1.4"
              />
              <path
                d={beam.d}
                pathLength={100}
                fill="none"
                stroke="#F07818"
                strokeOpacity="0.22"
                strokeWidth="6.5"
                strokeLinecap="round"
                className="eco-beam-glow"
                style={{ animationDelay: beam.delay }}
              />
              <path
                d={beam.d}
                pathLength={100}
                fill="none"
                stroke="#F59A4B"
                strokeOpacity="0.45"
                strokeWidth="3.8"
                strokeLinecap="round"
                className="eco-beam-trail"
                style={{ animationDelay: beam.delay }}
              />
              <path
                d={beam.d}
                pathLength={100}
                fill="none"
                stroke="#FFB86C"
                strokeOpacity="0.98"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="eco-beam-core"
                style={{ animationDelay: beam.delay }}
              />
            </g>
          ))}
        </svg>

        <div className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-5 gap-y-5 lg:gap-x-7 xl:gap-x-8 xl:gap-y-7">
          {/* Upper-left: ZAFTYS Fleet */}
          <EcosystemPillarCard pillar={fleet} />

          {/* Center Hub spanning both rows */}
          <div className="row-span-2 flex items-center justify-center px-1">
            <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#08121E] text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_26px_rgba(240,120,24,0.16),0_12px_32px_rgba(0,0,0,0.62)] lg:h-32 lg:w-32 xl:h-36 xl:w-36">
              {/* Restrained ambient orange halo behind hub */}
              <div
                aria-hidden="true"
                className="eco-hub-glow-layer pointer-events-none absolute -inset-2.5 rounded-full bg-[radial-gradient(circle,rgba(240,120,24,0.34)_0%,rgba(240,120,24,0.12)_52%,transparent_74%)]"
              />

              {/* Crisp circular perimeter + slow moving luminous sweep (ring & text stay stationary) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 144 144"
                className="pointer-events-none absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)] -rotate-90"
              >
                {/* Fine muted outer boundary */}
                <circle
                  cx="72"
                  cy="72"
                  r="70"
                  fill="none"
                  stroke="#94A3B8"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                {/* Steady restrained orange perimeter ring */}
                <circle
                  cx="72"
                  cy="72"
                  r="66.5"
                  fill="none"
                  stroke="#F07818"
                  strokeOpacity="0.62"
                  strokeWidth="1.75"
                />
                {/* Moving perimeter light sweep: soft halo + bright concentrated core */}
                <circle
                  cx="72"
                  cy="72"
                  r="66.5"
                  pathLength={100}
                  fill="none"
                  stroke="#F07818"
                  strokeOpacity="0.35"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  className="eco-hub-sweep"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="66.5"
                  pathLength={100}
                  fill="none"
                  stroke="#FFC278"
                  strokeOpacity="0.96"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="eco-hub-sweep"
                />
              </svg>

              <span className="relative z-10 font-heading text-lg font-extrabold tracking-tight text-[#F5F5F2] lg:text-xl xl:text-[1.4rem]">
                ZAFTYS
              </span>
              <span className="relative z-10 mt-0.5 text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] text-[#B8C0CA] lg:text-[10px]">
                LOGISTICS
                <br />
                ECOSYSTEM
              </span>
            </div>
          </div>

          {/* Upper-right: ZAFTYS TMS */}
          <EcosystemPillarCard pillar={tms} />

          {/* Lower-left: TranZfort */}
          <EcosystemPillarCard pillar={tranzfort} />

          {/* Lower-right: NAN-C AI */}
          <EcosystemPillarCard pillar={nanC} />
        </div>
      </div>

      {/* Mobile (< md, 320px–767px): Compact central hub + connected 4-pillar grid (no connector pulses for performance) */}
      <div className="md:hidden">
        <div className="flex flex-col items-center">
          <div className="relative flex items-center gap-2.5 rounded-full border border-[#F07818]/75 bg-[#08121E]/95 px-5 py-2 shadow-[0_0_20px_rgba(240,120,24,0.22)]">
            <span className="font-heading text-sm font-extrabold tracking-tight text-[#F5F5F2]">
              ZAFTYS
            </span>
            <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8C0CA]">
              LOGISTICS ECOSYSTEM
            </span>
          </div>
          {/* Compact stem connector down to the 4 cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 20"
            className="h-5 w-48 text-[#F07818]"
          >
            <line x1="120" y1="0" x2="120" y2="10" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
            <line x1="55" y1="10" x2="185" y2="10" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1.25" />
            <line x1="55" y1="10" x2="55" y2="20" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1.25" />
            <line x1="185" y1="10" x2="185" y2="20" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1.25" />
          </svg>
        </div>
        <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
          {ECOSYSTEM_PILLARS.map((pillar) => (
            <EcosystemPillarCard key={pillar.id} pillar={pillar} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
