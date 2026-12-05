import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
    <div className="rounded-xl border border-border bg-white p-4 md:p-5 space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-navy">
            <Truck size={15} className="text-primary" /> {title}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <Badge variant="outline" className="w-fit text-[11px]">
          {filtered.length} models matched
        </Badge>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {categoryOptions.map((cat) => (
          <Button
            key={cat}
            type="button"
            size="sm"
            variant={category === cat ? "default" : "outline"}
            className="h-8 text-xs"
            onClick={() => {
              setCategory(cat);
              setShowAll(false);
            }}
          >
            {cat === "all" ? "All Classes" : truckMasterCategoryLabels[cat]}
          </Button>
        ))}
      </div>

      {/* Search + OEM Dropdown */}
      <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_180px]">
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="h-9 pl-8 text-xs"
            placeholder="Search model, GVW, or alias (e.g. 5530, 4825, 14W, 32ft SXL, 55t)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
          />
        </div>
        <select
          className="flex h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs"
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

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="py-2 pr-3">Model / OEM</th>
              <th className="py-2 pr-3">Axle &amp; Alias</th>
              <th className="py-2 pr-3 text-right">Published Rating</th>
              <th className="py-2 pr-3 text-right">Road-Ready Tare</th>
              <th className="py-2 pr-3 text-right">Est. Payload</th>
              {onSelectTruck && <th className="py-2 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={onSelectTruck ? 6 : 5} className="py-6 text-center text-muted-foreground">
                  No truck models match your filter. Try clearing the search or OEM filter.
                </td>
              </tr>
            ) : (
              visible.map((item) => {
                const payloadMin = Math.max(0, item.publishedGvwMt - item.tareMaxMt);
                const payloadMax = Math.max(0, item.publishedGvwMt - item.tareMinMt);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="py-2 pr-3">
                      <p className="font-semibold text-navy">
                        {item.manufacturer} {item.modelName}
                      </p>
                      <p className="text-[11px] text-muted-foreground">{item.bodySummary}</p>
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className="font-medium text-navy">{item.axleLayout}</span>
                      <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-navy/80">
                        {item.wheelAlias} · {item.axleCount}A
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right whitespace-nowrap">
                      <strong className="text-navy">{item.publishedGvwMt} MT</strong>
                      <span className="ml-1 text-[10px] font-semibold text-muted-foreground">
                        {item.ratingType}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right whitespace-nowrap text-muted-foreground">
                      {item.tareMinMt}–{item.tareMaxMt} MT
                    </td>
                    <td className="py-2 pr-3 text-right whitespace-nowrap font-semibold text-emerald-700">
                      {payloadMin.toFixed(1)}–{payloadMax.toFixed(1)} MT
                    </td>
                    {onSelectTruck && (
                      <td className="py-2 text-right whitespace-nowrap">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 px-2.5 text-[11px]"
                          onClick={() => onSelectTruck(item)}
                        >
                          {actionLabel} <ArrowUpRight size={12} className="ml-1" />
                        </Button>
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
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-xs font-semibold text-primary"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show Fewer Models" : `Show All ${filtered.length} Matching Models`}
          </Button>
        </div>
      )}

      {/* Trailer Body Tare Reference (ARAI AIS-113) */}
      {showTrailerCatalogue && (category === "all" || category === "tractor_trailer") && (
        <div className="rounded-lg border border-border/80 bg-slate-50 p-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-navy">
            Trailer-Only Tare Reference (ARAI AIS-113 - Add Tractor Tare ~6–7.5 MT)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-[11px]">
            {indianTrailerBodyCatalogue.map((tr) => (
              <div key={tr.type} className="rounded bg-white px-2.5 py-2 border border-border/60">
                <div className="flex items-center justify-between gap-1 font-semibold text-navy">
                  <span>{tr.type}</span>
                  <span className="text-[10px] text-primary">{tr.trailerTareBand}</span>
                </div>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{tr.useCase}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[10.5px] leading-relaxed text-muted-foreground">
        <strong>Verification Note:</strong> Published GVW/GCW figures are indicative starting references.
        Always verify the exact Registration Certificate (RC) GVW/GCW, actual weighbridge tare, and
        axle-group limits before dispatch. Wheel count aliases (10W–22W) do not determine legal payload.
      </p>
    </div>
  );
}
