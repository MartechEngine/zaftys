import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Truck } from "lucide-react";
import {
  indianTrailerBodyCatalogue,
  indianTrucksMasterList,
  truckMasterCategoryLabels,
  type TruckMasterCategory,
  type TruckMasterEntry,
} from "@/lib/tools/indian-trucks-master";

type TruckMasterBrowserProps = {
  title?: string;
  subtitle?: string;
  defaultCategory?: "all" | TruckMasterCategory;
  onSelectTruck?: (entry: TruckMasterEntry) => void;
  actionLabel?: string;
  showTrailerCatalogue?: boolean;
};

const categoryOptions: readonly ("all" | TruckMasterCategory)[] = [
  "all",
  "lcv_icv",
  "container",
  "rigid",
  "tractor_trailer",
];

const oemOptions = [
  "All OEMs",
  "Tata Motors",
  "Ashok Leyland",
  "BharatBenz",
  "Eicher",
  "Mahindra",
  "Volvo",
  "Blue Energy",
] as const;

export function TruckMasterBrowser({
  title = "Indian Truck, Tractor & Trailer GVW Reference Directory",
  subtitle = "Filter by class, OEM, wheel alias (6W–22W), or model name to check published GVW/GCW, road-ready tare bands, and realistic payloads.",
  defaultCategory = "all",
  onSelectTruck,
  actionLabel = "Use in Calculator",
  showTrailerCatalogue = true,
}: TruckMasterBrowserProps) {
  const [category, setCategory] = useState<"all" | TruckMasterCategory>(defaultCategory);
  const [oem, setOem] = useState<string>("All OEMs");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return indianTrucksMasterList.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (oem !== "All OEMs" && item.manufacturer !== oem) return false;
      if (!q) return true;
      const hay =
        `${item.manufacturer} ${item.modelName} ${item.wheelAlias} ${item.axleLayout} ${item.publishedGvwMt}t ${item.bodySummary} ${item.notes ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, oem, query]);

  const visible = showAll ? filtered : filtered.slice(0, 8);

  return (
    <div className="hw-chassis rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-slate-100">
            <Truck size={15} className="text-slate-300" /> {title}
          </h3>
          <p className="mt-1 text-xs text-slate-300">{subtitle}</p>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums shrink-0">
          {filtered.length} models matched
        </span>
      </div>

      {/* Hardware Category Selector Strip */}
      <div className="hw-well flex flex-wrap gap-2 rounded-xl p-2">
        {categoryOptions.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setShowAll(false);
              }}
              className={`min-h-[36px] whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? "hw-key-tone-sky text-white"
                  : "hw-key text-slate-200 hover:text-white"
              }`}
            >
              {cat === "all" ? "All Classes" : truckMasterCategoryLabels[cat]}
            </button>
          );
        })}
      </div>

      {/* Search + OEM Dropdown */}
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300"
          />
          <input
            type="search"
            aria-label="Search Indian truck models, GVW, or wheel alias"
            className="hw-input h-10 w-full rounded-lg pl-9 pr-3 text-xs"
            placeholder="Search model, GVW, or alias (e.g. 5530, 4825, 14W, 32ft SXL, 55t)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
          />
        </div>
        <select
          aria-label="Filter by truck manufacturer"
          className="hw-input flex h-10 w-full rounded-lg px-3 text-xs font-medium"
          value={oem}
          onChange={(e) => {
            setOem(e.target.value);
            setShowAll(false);
          }}
        >
          {oemOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      {/* Mobile Cards (< md) */}
      <div className="space-y-2.5 md:hidden">
        {visible.length === 0 ? (
          <div className="hw-well rounded-xl p-5 text-center text-xs text-slate-300">
            No truck models match your filter. Try clearing the search or OEM filter.
          </div>
        ) : (
          visible.map((item) => {
            const payloadMin = Math.max(0, item.publishedGvwMt - item.tareMaxMt);
            const payloadMax = Math.max(0, item.publishedGvwMt - item.tareMinMt);
            return (
              <div key={item.id} className="hw-module rounded-xl p-3.5 text-xs space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-100">
                      {item.manufacturer} {item.modelName}
                    </p>
                    <p className="text-[11px] text-slate-300">{item.bodySummary}</p>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-slate-100 tabular-nums shrink-0">
                    {item.publishedGvwMt} MT {item.ratingType}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/70 pt-2">
                  <span className="text-[11px] text-slate-300 tabular-nums">
                    {item.axleLayout} · {item.wheelAlias} · Tare {item.tareMinMt}–{item.tareMaxMt} MT
                  </span>
                  <span className="font-semibold text-slate-100 tabular-nums">
                    Payload: {payloadMin.toFixed(1)}–{payloadMax.toFixed(1)} MT
                  </span>
                </div>
                {onSelectTruck && (
                  <button
                    type="button"
                    onClick={() => onSelectTruck(item)}
                    className="hw-key flex min-h-[38px] w-full items-center justify-center rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-100"
                  >
                    {actionLabel} <ArrowUpRight size={13} className="ml-1" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Desktop Table (md+) */}
      <div className="hw-well hidden overflow-x-auto rounded-xl p-2 md:block">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] uppercase tracking-wider text-slate-300">
              <th className="px-3 py-2.5">Model / OEM</th>
              <th className="px-3 py-2.5">Axle &amp; Alias</th>
              <th className="px-3 py-2.5 text-right">Published Rating</th>
              <th className="px-3 py-2.5 text-right">Road-Ready Tare</th>
              <th className="px-3 py-2.5 text-right">Est. Payload</th>
              {onSelectTruck && <th className="px-3 py-2.5 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/90">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={onSelectTruck ? 6 : 5} className="py-6 text-center text-slate-300">
                  No truck models match your filter. Try clearing the search or OEM filter.
                </td>
              </tr>
            ) : (
              visible.map((item) => {
                const payloadMin = Math.max(0, item.publishedGvwMt - item.tareMaxMt);
                const payloadMax = Math.max(0, item.publishedGvwMt - item.tareMinMt);
                return (
                  <tr key={item.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-3 py-2.5">
                      <p className="font-semibold text-slate-100">
                        {item.manufacturer} {item.modelName}
                      </p>
                      <p className="text-[11px] text-slate-300">{item.bodySummary}</p>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span className="font-medium text-slate-200">{item.axleLayout}</span>
                      <span className="ml-2 text-[11px] font-semibold text-slate-300 tabular-nums">
                        · {item.wheelAlias} · {item.axleCount}A
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">
                      <strong className="text-white">{item.publishedGvwMt} MT</strong>
                      <span className="ml-1 text-[10px] font-semibold text-slate-300">
                        {item.ratingType}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap text-slate-300 tabular-nums">
                      {item.tareMinMt}–{item.tareMaxMt} MT
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap font-semibold text-slate-100 tabular-nums">
                      {payloadMin.toFixed(1)}–{payloadMax.toFixed(1)} MT
                    </td>
                    {onSelectTruck && (
                      <td className="px-3 py-2.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectTruck(item)}
                          className="hw-key inline-flex min-h-[32px] items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold text-slate-100 hover:text-white"
                        >
                          {actionLabel} <ArrowUpRight size={12} className="ml-1" />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > 8 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            className="hw-key min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-semibold text-slate-100 hover:text-white"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show Fewer Models" : `Show All ${filtered.length} Matching Models`}
          </button>
        </div>
      )}

      {/* Trailer Body Tare Reference (ARAI AIS-113) */}
      {showTrailerCatalogue && (category === "all" || category === "tractor_trailer") && (
        <div className="hw-well rounded-xl p-3.5">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
            Trailer-Only Tare Reference (ARAI AIS-113, Add Tractor Tare ~6–7.5 MT)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-[11px]">
            {indianTrailerBodyCatalogue.map((tr) => (
              <div key={tr.type} className="hw-module rounded-lg px-3 py-2.5">
                <div className="flex items-center justify-between gap-1 font-semibold text-slate-100">
                  <span>{tr.type}</span>
                  <span className="font-mono text-[10px] text-slate-200 tabular-nums">{tr.trailerTareBand}</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-300">{tr.useCase}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[11px] leading-relaxed text-slate-300">
        <strong className="text-slate-200">Verification Note:</strong> Published GVW/GCW figures are indicative starting references.
        Always verify the exact Registration Certificate (RC) GVW/GCW, actual weighbridge tare, and
        axle-group limits before dispatch. Wheel count aliases (10W–22W) do not determine legal payload.
      </p>
    </div>
  );
}
