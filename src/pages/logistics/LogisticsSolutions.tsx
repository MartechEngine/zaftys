import { LogisticsServiceLeaf } from "@/pages/logistics/LogisticsServiceLeaf";
import { logisticsServiceLeaves } from "@/lib/logistics-service-leaves";

export const ThreePlTransportation = () => <LogisticsServiceLeaf leaf={logisticsServiceLeaves.threePl} />;
export const ContractLogistics = () => (
  <>
    <LogisticsServiceLeaf leaf={logisticsServiceLeaves.contract} />
    <section className="border-t border-border bg-surface py-12 md:py-16">
      <div className="container mx-auto container-padding max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Enterprise Execution Controls
        </p>
        <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
          Backed by ZAFTYS-OS: SLA, Yard Control, 3-Way Audit &amp; ESG
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Enterprise SLA Management",
              body: "Placement OTIF tracking, plant loading windows, and named desk escalation across Hazira, Haldia, Bellary, Mumbai & Mundra.",
            },
            {
              title: "QR Yard & Dock Control (YMS)",
              body: "80mm thermal QR gate-passes, 4-digit Guard PIN kiosk check-ins, and dwell/detention timers synced directly to the trip record.",
            },
            {
              title: "3-Way Freight Audit & Rate Lock",
              body: "Auto-frozen SHA-256 rate snapshots, ±2% weighbridge tolerance checks, and an immutable double-entry ledger with reversal journals.",
            },
            {
              title: "Scope 1–3 Carbon / ESG",
              body: "Built-in GLEC / ISO 14083 emissions reporting inside ZAFTYS TMS for enterprise procurement and sustainability audits.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-white p-5">
              <h3 className="font-heading text-sm font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);
export const DedicatedFleet = () => <LogisticsServiceLeaf leaf={logisticsServiceLeaves.dedicated} />;
export const IndustrialFreight = () => <LogisticsServiceLeaf leaf={logisticsServiceLeaves.industrial} />;
export const ContainerTransportation = () => <LogisticsServiceLeaf leaf={logisticsServiceLeaves.container} />;
