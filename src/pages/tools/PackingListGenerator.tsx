import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { EXIM_DOC_DRAFT_KEY } from "@/pages/tools/CommercialInvoiceGenerator";
import { sanitizePdfFilename, sanitizePdfText } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

/** Stored in canonical metric (cm, kg) so toggling Metric <-> Imperial has zero rounding drift. */
type PackingRow = {
  id: string;
  pkgRange: string;
  pkgType: string;
  description: string;
  qty: number;
  netWt: number; // kg
  grossWt: number; // kg
  length: number; // cm
  width: number; // cm
  height: number; // cm
};

const CM_PER_IN = 2.54;
const KG_PER_LB = 0.45359237;
const CFT_PER_CBM = 35.3146667;
const round2 = (n: number) => Math.round(n * 100) / 100;
const round3 = (n: number) => Math.round(n * 1000) / 1000;

const cmToDisp = (cm: number, u: GlobalUnitSystem) => (u === "metric" ? cm : cm / CM_PER_IN);
const dispToCm = (v: number, u: GlobalUnitSystem) => (u === "metric" ? v : v * CM_PER_IN);
const kgToDisp = (kg: number, u: GlobalUnitSystem) => (u === "metric" ? kg : kg / KG_PER_LB);
const dispToKg = (v: number, u: GlobalUnitSystem) => (u === "metric" ? v : v * KG_PER_LB);

type PackingListState = {
  unitSystem: GlobalUnitSystem;
  shipperName: string;
  shipperAddress: string;
  consigneeName: string;
  consigneeAddress: string;
  invoiceRef: string;
  poNumber: string;
  portLoading: string;
  portDischarge: string;
  packingDate: string;
  shippingMarks: string;
  rows: PackingRow[];
};

const PackingListGenerator = () => {
  const [importedBanner, setImportedBanner] = useState(false);
  const [exportBlockMsg, setExportBlockMsg] = useState<string | null>(null);
  const [state, setState, clearState] = useToolStorage<PackingListState>(
    "zaftys_global_packing_list_v2",
    {
      unitSystem: "metric",
      shipperName: "Apex Global Exports Ltd.",
      shipperAddress: "420 Harbor Industrial Park, Rotterdam, NL",
      consigneeName: "Pacific Trade Imports LLC",
      consigneeAddress: "1800 Port Blvd, Long Beach, CA 90802, USA",
      invoiceRef: "CI-2026-0842",
      poNumber: "PO-99412",
      portLoading: "Rotterdam, NL",
      portDischarge: "Long Beach, CA",
      packingDate: new Date().toISOString().slice(0, 10),
      shippingMarks: "PTI / LAX / MADE IN NL",
      rows: [
        { id: "1", pkgRange: "CTN 1-20", pkgType: "Carton", description: "Industrial Stainless Valves (DN50)", qty: 20, netWt: 18, grossWt: 19.5, length: 60, width: 40, height: 40 },
        { id: "2", pkgRange: "CTN 21-25", pkgType: "Carton", description: "EPDM Flange Gaskets (Set of 10)", qty: 5, netWt: 12, grossWt: 13.2, length: 50, width: 40, height: 35 },
      ],
    },
  );
  const {
    unitSystem,
    shipperName,
    shipperAddress,
    consigneeName,
    consigneeAddress,
    invoiceRef,
    poNumber = "",
    portLoading = "",
    portDischarge = "",
    packingDate,
    shippingMarks,
    rows,
  } = state;
  const setUnitSystem = (v: GlobalUnitSystem) => setState((p) => ({ ...p, unitSystem: v }));
  const setShipperName = (v: string) => setState((p) => ({ ...p, shipperName: v }));
  const setShipperAddress = (v: string) => setState((p) => ({ ...p, shipperAddress: v }));
  const setConsigneeName = (v: string) => setState((p) => ({ ...p, consigneeName: v }));
  const setConsigneeAddress = (v: string) => setState((p) => ({ ...p, consigneeAddress: v }));
  const setInvoiceRef = (v: string) => setState((p) => ({ ...p, invoiceRef: v }));
  const setPoNumber = (v: string) => setState((p) => ({ ...p, poNumber: v }));
  const setPortLoading = (v: string) => setState((p) => ({ ...p, portLoading: v }));
  const setPortDischarge = (v: string) => setState((p) => ({ ...p, portDischarge: v }));
  const setPackingDate = (v: string) => setState((p) => ({ ...p, packingDate: v }));
  const setShippingMarks = (v: string) => setState((p) => ({ ...p, shippingMarks: v }));
  const setRows = (v: PackingRow[] | ((prev: PackingRow[]) => PackingRow[])) =>
    setState((p) => ({ ...p, rows: typeof v === "function" ? v(p.rows) : v }));

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(EXIM_DOC_DRAFT_KEY);
      if (!raw) return;
      // Consume once so subsequent page refreshes never overwrite the user's edited packing list.
      sessionStorage.removeItem(EXIM_DOC_DRAFT_KEY);
      const draft = JSON.parse(raw) as {
        exporterName?: string;
        exporterAddress?: string;
        consigneeName?: string;
        consigneeAddress?: string;
        invoiceNumber?: string;
        poNumber?: string;
        portLoading?: string;
        portDischarge?: string;
        items?: { pkgRange: string; description: string; qty: number }[];
      };
      setState((prev) => ({
        ...prev,
        shipperName: draft.exporterName || prev.shipperName,
        shipperAddress: draft.exporterAddress || prev.shipperAddress,
        consigneeName: draft.consigneeName || prev.consigneeName,
        consigneeAddress: draft.consigneeAddress || prev.consigneeAddress,
        invoiceRef: draft.invoiceNumber || prev.invoiceRef,
        poNumber: draft.poNumber ?? prev.poNumber,
        portLoading: draft.portLoading ?? prev.portLoading,
        portDischarge: draft.portDischarge ?? prev.portDischarge,
        rows:
          Array.isArray(draft.items) && draft.items.length > 0
            ? draft.items.map((it, idx) => ({
                id: String(idx + 1),
                pkgRange: it.pkgRange,
                pkgType: "Carton",
                description: it.description,
                qty: Math.max(1, it.qty),
                netWt: 0,
                grossWt: 0,
                length: 0,
                width: 0,
                height: 0,
              }))
            : prev.rows,
      }));
      setImportedBanner(true);
    } catch {
      // Ignore parse errors
    }
  }, [setState]);

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === unitSystem) return;
    // Canonical cm/kg values stay untouched; only display unit switches.
    setUnitSystem(next);
  };

  const totals = useMemo(() => {
    let totalPkgs = 0;
    let totalNetKg = 0;
    let totalGrossKg = 0;
    let totalCbm = 0;
    let hasGrossBelowNet = false;
    let hasZeroWeight = false;

    for (const r of rows) {
      const qty = Math.max(0, Number(r.qty) || 0);
      const lCm = Math.max(0, Number(r.length) || 0);
      const wCm = Math.max(0, Number(r.width) || 0);
      const hCm = Math.max(0, Number(r.height) || 0);
      const netKg = Math.max(0, Number(r.netWt) || 0);
      const grossKg = Math.max(0, Number(r.grossWt) || 0);
      if (grossKg + 1e-6 < netKg) hasGrossBelowNet = true;
      if (qty > 0 && grossKg <= 0) hasZeroWeight = true;

      totalPkgs += qty;
      totalNetKg += netKg * qty;
      totalGrossKg += grossKg * qty;
      totalCbm += (lCm * wCm * hCm * qty) / 1_000_000;
    }

    return {
      totalPkgs,
      totalNetKg,
      totalGrossKg,
      totalNetLbs: totalNetKg / KG_PER_LB,
      totalGrossLbs: totalGrossKg / KG_PER_LB,
      totalCbm,
      totalCft: totalCbm * CFT_PER_CBM,
      hasGrossBelowNet,
      hasZeroWeight,
    };
  }, [rows]);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: String(Date.now()), pkgRange: `PKG ${prev.length + 1}`, pkgType: "Carton", description: "Cargo Item", qty: 1, netWt: 15, grossWt: 16.5, length: 50, width: 40, height: 40 },
    ]);
  };

  const updateRow = (id: string, patch: Partial<PackingRow>) => {
    setExportBlockMsg(null);
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const handleDownloadPdf = async () => {
    if (totals.hasGrossBelowNet) {
      setExportBlockMsg("Fix package weights before downloading: Gross Weight cannot be less than Net Weight.");
      return;
    }
    if (totals.hasZeroWeight) {
      setExportBlockMsg("Enter Gross Weight (> 0) for every package row before downloading (imported rows start at 0).");
      return;
    }
    setExportBlockMsg(null);

    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const m = 14;
    let y = 16;

    doc.setFillColor(13, 30, 58);
    doc.rect(0, 0, 210, 24, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("EXPORT PACKING LIST", m, 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      sanitizePdfText(`Invoice Ref: ${invoiceRef}${poNumber ? `  |  PO: ${poNumber}` : ""}  |  Date: ${packingDate}`),
      196,
      14,
      { align: "right" },
    );

    y = 32;
    doc.setTextColor(20, 30, 45);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("SHIPPER", m, y);
    doc.text("CONSIGNEE", 110, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    const shipLines = doc.splitTextToSize(sanitizePdfText(`${shipperName}\n${shipperAddress}`), 88);
    const consLines = doc.splitTextToSize(sanitizePdfText(`${consigneeName}\n${consigneeAddress}`), 86);
    doc.text(shipLines, m, y + 5);
    doc.text(consLines, 110, y + 5);

    y += Math.max(shipLines.length, consLines.length) * 4 + 8;
    const metaLine = [
      shippingMarks ? `Shipping Marks: ${shippingMarks}` : "",
      portLoading ? `POL: ${portLoading}` : "",
      portDischarge ? `POD: ${portDischarge}` : "",
    ]
      .filter(Boolean)
      .join("   |   ");
    const marksLines = doc.splitTextToSize(sanitizePdfText(metaLine || "Shipping Marks: -"), 182);
    doc.text(marksLines, m, y);
    y += marksLines.length * 4.2 + 4;

    const dimUnit = unitSystem === "metric" ? "cm" : "in";
    const drawPlHeader = () => {
      doc.setFillColor(241, 245, 249);
      doc.rect(m, y, 182, 7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text("Pkg #", m + 2, y + 4.8);
      doc.text("Description", 36, y + 4.8);
      doc.text("Qty", 102, y + 4.8);
      doc.text("Tot Net (kg)", 118, y + 4.8);
      doc.text("Tot Gross (kg)", 138, y + 4.8);
      doc.text(`Dims (${dimUnit})`, 160, y + 4.8);
      doc.text("CBM", 194, y + 4.8, { align: "right" });
      y += 10;
      doc.setFont("helvetica", "normal");
    };
    drawPlHeader();

    for (const r of rows) {
      const qty = Math.max(0, Number(r.qty) || 0);
      const lCm = Math.max(0, r.length);
      const wCm = Math.max(0, r.width);
      const hCm = Math.max(0, r.height);
      const netKg = Math.max(0, r.netWt) * qty;
      const grossKg = Math.max(0, r.grossWt) * qty;
      const rowCbm = (lCm * wCm * hCm * qty) / 1_000_000;

      const pkgLines = doc.splitTextToSize(sanitizePdfText(r.pkgRange || "-"), 19);
      const descLines = doc.splitTextToSize(sanitizePdfText(`${r.description} (${r.pkgType})`), 62);
      const dimsLines = doc.splitTextToSize(
        `${round2(cmToDisp(lCm, unitSystem))}x${round2(cmToDisp(wCm, unitSystem))}x${round2(cmToDisp(hCm, unitSystem))}`,
        22,
      );
      const rowH = Math.max(7, Math.max(pkgLines.length, descLines.length, dimsLines.length) * 4.2 + 2.5);
      if (y + rowH > 268) {
        doc.addPage();
        y = 18;
        drawPlHeader();
      }

      doc.text(pkgLines, m + 2, y);
      doc.text(descLines, 36, y);
      doc.text(String(qty), 102, y);
      doc.text(round2(netKg).toFixed(2), 118, y);
      doc.text(round2(grossKg).toFixed(2), 138, y);
      doc.text(dimsLines, 160, y);
      doc.text(round3(rowCbm).toFixed(3), 194, y, { align: "right" });
      y += rowH;
    }

    if (y + 28 > 280) {
      doc.addPage();
      y = 18;
    }
    y += 6;
    doc.setFont("helvetica", "bold");
    const imperialTotalsSuffix =
      unitSystem === "imperial"
        ? ` (${round2(totals.totalNetLbs)} lbs net / ${round2(totals.totalGrossLbs)} lbs gross / ${round2(totals.totalCft)} cu ft)`
        : "";
    const totalsLines = doc.splitTextToSize(
      `TOTALS: ${totals.totalPkgs} Packages  |  Net: ${round2(totals.totalNetKg)} kg  |  Gross: ${round2(totals.totalGrossKg)} kg  |  Volume: ${round3(totals.totalCbm)} CBM${imperialTotalsSuffix}`,
      182,
    );
    doc.text(totalsLines, m, y);
    y += Math.max(12, totalsLines.length * 4.5 + 8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("Authorized Signature & Company Stamp: _______________________________", m, y);

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p += 1) {
      doc.setPage(p);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("Template only -- verify weights (SOLAS VGM) and package dimensions before dispatch.", m, 288);
      doc.text(`Page ${p} of ${totalPages}`, 196, 288, { align: "right" });
    }

    const safeFile = sanitizePdfFilename(`packing-list-${invoiceRef || "zaftys"}`, "packing-list");
    doc.save(`${safeFile}.pdf`);
  };

  return (
    <GlobalToolShell
      slug="packing-list-generator"
      name="Packing List Generator"
      seoTitle="Free Export Packing List Generator PDF | ZAFTYS"
      seoDescription="Generate customs-ready Export Packing Lists with auto-calculated CBM, net & gross weights, shipping marks, and 1-click import from your Commercial Invoice."
      h1="Free Export Packing List Generator (Auto CBM & PDF)"
      subtitle="Build clean customs Packing Lists with automatic row-by-row CBM and net/gross weight totals, 100% browser-local with zero watermarks."
      unitSystem={unitSystem}
      onUnitSystemChange={handleUnitChange}
      guideSections={[
        {
          heading: "Why Customs & Port Terminals Require Exact Packing Lists",
          paragraphs: [
            "Freight forwarders, customs brokers, and SOLAS VGM terminals rely on your Packing List to verify package counts, net vs. gross weights, and total CBM. Any discrepancy between the Packing List and Bill of Lading can delay container gate-in or trigger customs inspection.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How is CBM auto-calculated per package row?",
          answer: "Each row computes (Length × Width × Height × Qty) in cubic meters (CBM) automatically, whether you enter dimensions in centimeters or inches.",
        },
      ]}
      relatedLinks={[
        { label: "Commercial Invoice Generator", to: paths.globalToolsMap.commercialInvoiceGenerator, kind: "Tool" },
        { label: "Container & Pallet Load Tool", to: paths.globalToolsMap.containerPalletLoadCalculator, kind: "Tool" },
        { label: "CBM & DIM Weight Tool", to: paths.globalToolsMap.cbmDimWeightCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-5 text-slate-100">
        {importedBanner ? (
          <div className="flex items-center justify-between rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs text-emerald-200">
            <span>Imported header &amp; items from your Commercial Invoice draft.</span>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem(EXIM_DOC_DRAFT_KEY);
                setImportedBanner(false);
              }}
              className="underline"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Shipper</div>
            <Input aria-label="Shipper company name" placeholder="Shipper company name" value={shipperName} onChange={(e) => setShipperName(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input aria-label="Shipper address" placeholder="Shipper street, city, country" value={shipperAddress} onChange={(e) => setShipperAddress(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Consignee</div>
            <Input aria-label="Consignee company name" placeholder="Consignee company name" value={consigneeName} onChange={(e) => setConsigneeName(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input aria-label="Consignee address" placeholder="Consignee street, city, country" value={consigneeAddress} onChange={(e) => setConsigneeAddress(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Invoice Ref #</span>
            <Input value={invoiceRef} onChange={(e) => setInvoiceRef(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">PO Reference</span>
            <Input value={poNumber} onChange={(e) => setPoNumber(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Packing Date</span>
            <Input type="date" value={packingDate} onChange={(e) => setPackingDate(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Port of Loading</span>
            <Input value={portLoading} onChange={(e) => setPortLoading(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Port of Discharge</span>
            <Input value={portDischarge} onChange={(e) => setPortDischarge(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Shipping Marks</span>
            <Input value={shippingMarks} onChange={(e) => setShippingMarks(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Package Rows ({unitSystem === "metric" ? "cm & kg" : "in & lbs"})
            </span>
            <button type="button" onClick={addRow} className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-200">
              <Plus size={13} /> Add Package Row
            </button>
          </div>
          {rows.map((r) => {
            const invalidWeight = r.grossWt + 1e-6 < r.netWt;
            const rowNetKg = Math.max(0, r.netWt) * Math.max(0, r.qty);
            const rowGrossKg = Math.max(0, r.grossWt) * Math.max(0, r.qty);
            const rowCbm = (Math.max(0, r.length) * Math.max(0, r.width) * Math.max(0, r.height) * Math.max(0, r.qty)) / 1_000_000;
            return (
              <div key={r.id} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-12">
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Pkg # / Marks</span>
                    <Input value={r.pkgRange} onChange={(e) => updateRow(r.id, { pkgRange: e.target.value })} placeholder="CTN 1-20" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Pkg Type</span>
                    <select value={r.pkgType} onChange={(e) => updateRow(r.id, { pkgType: e.target.value })} className="h-8 w-full rounded-md border border-white/15 bg-slate-900/70 px-2 text-xs text-white">
                      <option value="Carton">Carton</option>
                      <option value="Pallet">Pallet</option>
                      <option value="Crate">Wooden Crate</option>
                      <option value="Drum">Steel Drum</option>
                      <option value="Bag">Bag</option>
                      <option value="IBC">IBC Tote</option>
                    </select>
                  </label>
                  <label className="block col-span-2 sm:col-span-5">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Description</span>
                    <Input value={r.description} onChange={(e) => updateRow(r.id, { description: e.target.value })} placeholder="Cargo description" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <div className="flex items-end gap-1.5 col-span-2 sm:col-span-3">
                    <label className="block flex-1">
                      <span className="mb-1 block text-[10px] uppercase text-slate-400">Pkg Qty</span>
                      <ToolNumberInput min={1} integer emptyFallback={1} value={r.qty} onValueChange={(v) => updateRow(r.id, { qty: v })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                    </label>
                    <button type="button" aria-label="Remove row" disabled={rows.length <= 1} onClick={() => removeRow(r.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:text-red-300 disabled:opacity-40">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Net Wt/Pkg ({unitSystem === "metric" ? "kg" : "lbs"})</span>
                    <ToolNumberInput min={0} value={round2(kgToDisp(r.netWt, unitSystem))} onValueChange={(v) => updateRow(r.id, { netWt: dispToKg(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Gross Wt/Pkg ({unitSystem === "metric" ? "kg" : "lbs"})</span>
                    <ToolNumberInput min={0} value={round2(kgToDisp(r.grossWt, unitSystem))} onValueChange={(v) => updateRow(r.id, { grossWt: dispToKg(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">L ({unitSystem === "metric" ? "cm" : "in"})</span>
                    <ToolNumberInput min={0} value={round2(cmToDisp(r.length, unitSystem))} onValueChange={(v) => updateRow(r.id, { length: dispToCm(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">W ({unitSystem === "metric" ? "cm" : "in"})</span>
                    <ToolNumberInput min={0} value={round2(cmToDisp(r.width, unitSystem))} onValueChange={(v) => updateRow(r.id, { width: dispToCm(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">H ({unitSystem === "metric" ? "cm" : "in"})</span>
                    <ToolNumberInput min={0} value={round2(cmToDisp(r.height, unitSystem))} onValueChange={(v) => updateRow(r.id, { height: dispToCm(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-1.5 text-[11px] text-slate-300">
                  <span>
                    Row Total: <strong className="text-white">{round2(rowNetKg)} kg</strong> net ·{" "}
                    <strong className="text-white">{round2(rowGrossKg)} kg</strong> gross ·{" "}
                    <strong className="text-sky-300">{round3(rowCbm)} CBM</strong>
                  </span>
                  {r.grossWt <= 0 ? (
                    <span className="font-semibold text-amber-300">Enter package weight &amp; dims</span>
                  ) : null}
                </div>
                {invalidWeight ? (
                  <p className="text-[11px] font-semibold text-amber-300">
                    Warning: Gross weight ({round2(kgToDisp(r.grossWt, unitSystem))}) is less than Net weight ({round2(kgToDisp(r.netWt, unitSystem))}), customs/SOLAS VGM will reject this.
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {exportBlockMsg ? (
          <p className="rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200">
            {exportBlockMsg}
          </p>
        ) : null}

        <div className="grid gap-3 rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:grid-cols-4">
          <div>
            <div className="text-[11px] text-slate-400">Total Packages</div>
            <div className="text-xl font-bold text-white">{totals.totalPkgs}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Total Net Weight</div>
            <div className="text-xl font-bold text-white">{round2(totals.totalNetKg)} kg</div>
            {unitSystem === "imperial" && (
              <div className="text-xs text-slate-400">{round2(totals.totalNetLbs)} lbs</div>
            )}
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Total Gross Weight</div>
            <div className="text-xl font-bold text-white">{round2(totals.totalGrossKg)} kg</div>
            {unitSystem === "imperial" && (
              <div className="text-xs text-slate-400">{round2(totals.totalGrossLbs)} lbs</div>
            )}
          </div>
          <div>
            <div className="text-[11px] text-sky-200">Total Volume</div>
            <div className="text-xl font-bold text-sky-300">{round3(totals.totalCbm)} CBM</div>
            {unitSystem === "imperial" && (
              <div className="text-xs text-slate-400">{round2(totals.totalCft)} cu ft</div>
            )}
          </div>
        </div>

        <ToolActionBar
          toolSlug="packing-list-generator"
          summaryText={`Packing List (Inv ${invoiceRef}) | ${totals.totalPkgs} packages | Net: ${round2(totals.totalNetKg)} kg | Gross: ${round2(totals.totalGrossKg)} kg | Volume: ${round3(totals.totalCbm)} CBM`}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download Packing List PDF"
          extraActions={
            <Link to={paths.globalToolsMap.containerPalletLoadCalculator} className="inline-flex items-center gap-1 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25">
              Check Container Fit <ArrowRight size={13} />
            </Link>
          }
        />
      </div>
    </GlobalToolShell>
  );
};

export default PackingListGenerator;
