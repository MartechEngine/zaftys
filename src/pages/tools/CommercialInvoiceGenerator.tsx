import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

export const EXIM_DOC_DRAFT_KEY = "zaftys_exim_doc_draft";

type InvoiceItem = {
  id: string;
  sku: string;
  description: string;
  hsCode: string;
  origin: string;
  qty: number;
  unit: string;
  unitPrice: number;
};

const INCOTERMS = ["EXW", "FCA", "FAS", "FOB", "CFR", "CIF", "CPT", "CIP", "DAP", "DPU", "DDP"] as const;
const SYMBOLS: Record<GlobalCurrency, string> = { USD: "$", EUR: "€", GBP: "£", INR: "₹" };
const round2 = (n: number) => Math.round(n * 100) / 100;

type CommercialInvoiceState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  exporterName: string;
  exporterAddress: string;
  exporterTaxId: string;
  consigneeName: string;
  consigneeAddress: string;
  consigneeTaxId: string;
  invoiceNumber: string;
  invoiceDate: string;
  poNumber: string;
  incoterm: string;
  namedPlace: string;
  portLoading: string;
  portDischarge: string;
  reasonExport: string;
  freightCharge: number;
  insuranceCharge: number;
  items: InvoiceItem[];
};

const CommercialInvoiceGenerator = () => {
  const navigate = useNavigate();
  const [state, setState, clearState] = useToolStorage<CommercialInvoiceState>(
    "zaftys_global_commercial_invoice_v1",
    {
      unitSystem: "metric",
      currency: "USD",
      exporterName: "Apex Global Exports Ltd.",
      exporterAddress: "420 Harbor Industrial Park, Rotterdam, NL",
      exporterTaxId: "NL823456789B01",
      consigneeName: "Pacific Trade Imports LLC",
      consigneeAddress: "1800 Port Blvd, Long Beach, CA 90802, USA",
      consigneeTaxId: "EIN 94-3829104",
      invoiceNumber: "CI-2026-0842",
      invoiceDate: new Date().toISOString().slice(0, 10),
      poNumber: "PO-99412",
      incoterm: "CIF",
      namedPlace: "Port of Long Beach",
      portLoading: "Rotterdam (NLRTM)",
      portDischarge: "Los Angeles (USLAX)",
      reasonExport: "Commercial Sale",
      freightCharge: 1850,
      insuranceCharge: 120,
      items: [
        { id: "1", sku: "SKU-104", description: "Industrial Stainless Valves (DN50)", hsCode: "8481.80", origin: "NL", qty: 200, unit: "PCS", unitPrice: 48.5 },
        { id: "2", sku: "SKU-209", description: "EPDM Flange Gaskets (Set of 10)", hsCode: "4016.93", origin: "DE", qty: 100, unit: "SET", unitPrice: 14.0 },
      ],
    },
  );
  const {
    unitSystem,
    currency,
    exporterName,
    exporterAddress,
    exporterTaxId,
    consigneeName,
    consigneeAddress,
    consigneeTaxId,
    invoiceNumber,
    invoiceDate,
    poNumber,
    incoterm,
    namedPlace,
    portLoading,
    portDischarge,
    reasonExport,
    freightCharge,
    insuranceCharge,
    items,
  } = state;
  const setUnitSystem = (v: GlobalUnitSystem) => setState((p) => ({ ...p, unitSystem: v }));
  const setCurrency = (v: GlobalCurrency) => setState((p) => ({ ...p, currency: v }));
  const setExporterName = (v: string) => setState((p) => ({ ...p, exporterName: v }));
  const setExporterAddress = (v: string) => setState((p) => ({ ...p, exporterAddress: v }));
  const setExporterTaxId = (v: string) => setState((p) => ({ ...p, exporterTaxId: v }));
  const setConsigneeName = (v: string) => setState((p) => ({ ...p, consigneeName: v }));
  const setConsigneeAddress = (v: string) => setState((p) => ({ ...p, consigneeAddress: v }));
  const setConsigneeTaxId = (v: string) => setState((p) => ({ ...p, consigneeTaxId: v }));
  const setInvoiceNumber = (v: string) => setState((p) => ({ ...p, invoiceNumber: v }));
  const setInvoiceDate = (v: string) => setState((p) => ({ ...p, invoiceDate: v }));
  const setPoNumber = (v: string) => setState((p) => ({ ...p, poNumber: v }));
  const setIncoterm = (v: string) => setState((p) => ({ ...p, incoterm: v }));
  const setNamedPlace = (v: string) => setState((p) => ({ ...p, namedPlace: v }));
  const setPortLoading = (v: string) => setState((p) => ({ ...p, portLoading: v }));
  const setPortDischarge = (v: string) => setState((p) => ({ ...p, portDischarge: v }));
  const setReasonExport = (v: string) => setState((p) => ({ ...p, reasonExport: v }));
  const setFreightCharge = (v: number) => setState((p) => ({ ...p, freightCharge: v }));
  const setInsuranceCharge = (v: number) => setState((p) => ({ ...p, insuranceCharge: v }));
  const setItems = (v: InvoiceItem[] | ((prev: InvoiceItem[]) => InvoiceItem[])) =>
    setState((p) => ({ ...p, items: typeof v === "function" ? v(p.items) : v }));

  const sym = SYMBOLS[currency];

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, it) => s + Math.max(0, it.qty) * Math.max(0, it.unitPrice), 0);
    const grandTotal = subtotal + Math.max(0, freightCharge) + Math.max(0, insuranceCharge);
    return { subtotal, grandTotal };
  }, [items, freightCharge, insuranceCharge]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: String(Date.now()), sku: "", description: "New Line Item", hsCode: "", origin: "US", qty: 10, unit: "PCS", unitPrice: 25 },
    ]);
  };

  const updateItem = (id: string, patch: Partial<InvoiceItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));
  };

  const handleDownloadPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const m = 14;
    let y = 16;

    doc.setFillColor(13, 30, 58);
    doc.rect(0, 0, 210, 24, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("COMMERCIAL INVOICE", m, 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Invoice #: ${invoiceNumber}   |   Date: ${invoiceDate}`, 196, 14, { align: "right" });

    y = 32;
    doc.setTextColor(20, 30, 45);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("EXPORTER / SHIPPER", m, y);
    doc.text("IMPORTER / CONSIGNEE", 110, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(`${exporterName}\n${exporterAddress}\nTax / EORI / IEC: ${exporterTaxId}`, m, y + 5, { maxWidth: 88 });
    doc.text(`${consigneeName}\n${consigneeAddress}\nTax / EIN / EORI: ${consigneeTaxId}`, 110, y + 5, { maxWidth: 86 });

    y += 24;
    doc.setDrawColor(210, 218, 228);
    doc.line(m, y, 196, y);
    y += 6;
    doc.text(`PO #: ${poNumber}   |   Incoterms 2020: ${incoterm} ${namedPlace}   |   Reason: ${reasonExport}`, m, y);
    y += 5;
    doc.text(`Port of Loading: ${portLoading}   |   Port of Discharge: ${portDischarge}   |   Currency: ${currency}`, m, y);

    y += 8;
    const drawInvoiceTableHeader = () => {
      doc.setFillColor(241, 245, 249);
      doc.rect(m, y, 182, 7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text("Description / SKU", m + 2, y + 4.8);
      doc.text("HS Code", 98, y + 4.8);
      doc.text("Orig", 120, y + 4.8);
      doc.text("Qty", 135, y + 4.8);
      doc.text("Unit Price", 155, y + 4.8);
      doc.text("Total", 194, y + 4.8, { align: "right" });
      y += 10;
      doc.setFont("helvetica", "normal");
    };
    drawInvoiceTableHeader();

    const pdfCurr = currency === "INR" ? "INR " : sym;
    for (const it of items) {
      const safeQty = Math.max(0, Number(it.qty) || 0);
      const safePrice = Math.max(0, Number(it.unitPrice) || 0);
      const lineTotal = round2(safeQty * safePrice);
      const descText = `${it.description}${it.sku ? ` (${it.sku})` : ""}`;
      const descLines = doc.splitTextToSize(descText || "-", 78);
      const rowH = Math.max(7, descLines.length * 4.2 + 2.5);
      if (y + rowH > 268) {
        doc.addPage();
        y = 18;
        drawInvoiceTableHeader();
      }
      doc.text(descLines, m + 2, y);
      doc.text(it.hsCode || "-", 98, y);
      doc.text(it.origin || "-", 120, y);
      doc.text(`${safeQty} ${it.unit}`, 135, y);
      doc.text(`${pdfCurr}${round2(safePrice).toFixed(2)}`, 155, y);
      doc.text(`${pdfCurr}${lineTotal.toFixed(2)}`, 194, y, { align: "right" });
      y += rowH;
    }

    if (y + 42 > 280) {
      doc.addPage();
      y = 18;
    }
    const safeFreight = Math.max(0, Number(freightCharge) || 0);
    const safeInsurance = Math.max(0, Number(insuranceCharge) || 0);
    y += 4;
    doc.line(120, y, 196, y);
    y += 6;
    doc.text("Goods Subtotal:", 135, y);
    doc.text(`${pdfCurr}${round2(totals.subtotal).toFixed(2)}`, 194, y, { align: "right" });
    y += 5;
    doc.text("Freight:", 135, y);
    doc.text(`${pdfCurr}${round2(safeFreight).toFixed(2)}`, 194, y, { align: "right" });
    y += 5;
    doc.text("Insurance:", 135, y);
    doc.text(`${pdfCurr}${round2(safeInsurance).toFixed(2)}`, 194, y, { align: "right" });
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`TOTAL (${currency}):`, 135, y);
    doc.text(`${pdfCurr}${round2(totals.grandTotal).toFixed(2)}`, 194, y, { align: "right" });

    y += 14;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("I declare that the information contained in this invoice is true and correct to the best of my knowledge.", m, y);
    y += 12;
    doc.text("Authorized Signature & Company Stamp: _______________________________", m, y);

    const safeFile = (invoiceNumber || "zaftys").replace(/[^A-Za-z0-9_-]/g, "-");
    doc.save(`commercial-invoice-${safeFile}.pdf`);
  };

  const handleSendToPackingList = () => {
    try {
      sessionStorage.setItem(
        EXIM_DOC_DRAFT_KEY,
        JSON.stringify({
          exporterName,
          exporterAddress,
          consigneeName,
          consigneeAddress,
          invoiceNumber,
          items: items.map((it, idx) => ({
            pkgRange: `CTN ${idx + 1}`,
            description: `${it.description}${it.qty > 1 ? ` (${it.qty} ${it.unit})` : ""}`,
            qty: 1,
          })),
        }),
      );
    } catch {
      // Ignore storage errors
    }
    navigate(paths.globalToolsMap.packingListGenerator);
  };

  return (
    <GlobalToolShell
      slug="commercial-invoice-generator"
      name="Commercial Invoice Generator"
      seoTitle="Free Commercial Invoice Generator (Zero-Watermark PDF)"
      seoDescription="Create customs-ready international Commercial Invoices with HS codes, Incoterms 2020, EORI/EIN/IEC tax IDs, and instant zero-login PDF download."
      h1="Free Commercial Invoice Generator (Customs-Ready PDF)"
      subtitle="Build and download clean, zero-watermark export Commercial Invoices in seconds—then 1-click transfer your line items into a matching Packing List."
      unitSystem={unitSystem}
      onUnitSystemChange={setUnitSystem}
      showUnitSystem={false}
      currency={currency}
      onCurrencyChange={setCurrency}
      showCurrency
      guideSections={[
        {
          heading: "Mandatory Fields Customs Officers Check on Every Commercial Invoice",
          paragraphs: [
            "Most customs holds happen because of missing 6-digit or 8-digit HS/HTS codes, vague item descriptions (e.g., 'Parts' instead of 'Stainless Steel Valves DN50'), missing Incoterms 2020 + named place, or mismatching totals between the Commercial Invoice and Packing List.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is my invoice data uploaded to any server?",
          answer: "No. All PDF generation runs 100% locally inside your browser using jsPDF. Nothing is stored or transmitted.",
        },
        {
          question: "Can I auto-create a matching Packing List?",
          answer: "Yes—click 'Generate Matching Packing List' below to transfer your exporter, consignee, invoice reference, and line items directly into our Packing List Generator.",
        },
      ]}
      relatedLinks={[
        { label: "Packing List Generator", to: paths.globalToolsMap.packingListGenerator, kind: "Tool" },
        { label: "Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator, kind: "Tool" },
        { label: "All Global Tools", to: paths.globalTools, kind: "Tool" },
      ]}
    >
      <div className="space-y-5 text-slate-100">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Exporter / Shipper</div>
            <Input value={exporterName} onChange={(e) => setExporterName(e.target.value)} placeholder="Company Name" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input value={exporterAddress} onChange={(e) => setExporterAddress(e.target.value)} placeholder="Full Address" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input value={exporterTaxId} onChange={(e) => setExporterTaxId(e.target.value)} placeholder="Tax ID / EORI / IEC" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Importer / Consignee</div>
            <Input value={consigneeName} onChange={(e) => setConsigneeName(e.target.value)} placeholder="Company Name" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input value={consigneeAddress} onChange={(e) => setConsigneeAddress(e.target.value)} placeholder="Full Address" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
            <Input value={consigneeTaxId} onChange={(e) => setConsigneeTaxId(e.target.value)} placeholder="EIN / EORI / VAT ID" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Invoice #</label>
            <Input value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Date</label>
            <Input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Incoterms 2020</label>
            <select value={incoterm} onChange={(e) => setIncoterm(e.target.value)} className="h-8 w-full rounded-md border border-white/15 bg-slate-900/70 px-2 text-xs text-white">
              {INCOTERMS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Named Place</label>
            <Input value={namedPlace} onChange={(e) => setNamedPlace(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">PO #</label>
            <Input value={poNumber} onChange={(e) => setPoNumber(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Port of Loading</label>
            <Input value={portLoading} onChange={(e) => setPortLoading(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Port of Discharge</label>
            <Input value={portDischarge} onChange={(e) => setPortDischarge(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Reason for Export</label>
            <Input value={reasonExport} onChange={(e) => setReasonExport(e.target.value)} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Line Items</span>
            <button type="button" onClick={addItem} className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-200">
              <Plus size={13} /> Add Item
            </button>
          </div>
          {items.map((it) => (
            <div key={it.id} className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/5 p-3 sm:grid-cols-12">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">SKU / Part #</label>
                <Input value={it.sku} onChange={(e) => updateItem(it.id, { sku: e.target.value })} placeholder="SKU" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="col-span-2 sm:col-span-3">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">Description</label>
                <Input value={it.description} onChange={(e) => updateItem(it.id, { description: e.target.value })} placeholder="Description" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">HS Code</label>
                <Input value={it.hsCode} onChange={(e) => updateItem(it.id, { hsCode: e.target.value })} placeholder="HS Code" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="sm:col-span-1">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">Orig</label>
                <Input value={it.origin} onChange={(e) => updateItem(it.id, { origin: e.target.value })} placeholder="Origin" className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="sm:col-span-1">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">Qty</label>
                <Input type="number" min={1} value={it.qty} onChange={(e) => updateItem(it.id, { qty: Number(e.target.value) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="sm:col-span-1">
                <label className="mb-1 block text-[10px] uppercase text-slate-400">Unit</label>
                <Input value={it.unit} onChange={(e) => updateItem(it.id, { unit: e.target.value })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
              </div>
              <div className="flex items-end gap-1.5 sm:col-span-2">
                <div className="flex-1">
                  <label className="mb-1 block text-[10px] uppercase text-slate-400">Price ({sym})</label>
                  <Input type="number" min={0} step="0.01" value={it.unitPrice} onChange={(e) => updateItem(it.id, { unitPrice: Number(e.target.value) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                </div>
                <button type="button" aria-label="Remove item" onClick={() => removeItem(it.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:text-red-300">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Freight ({sym})</label>
            <Input type="number" min={0} value={freightCharge} onChange={(e) => setFreightCharge(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Insurance ({sym})</label>
            <Input type="number" min={0} value={insuranceCharge} onChange={(e) => setInsuranceCharge(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-2">
            <div className="text-[11px] text-sky-200">Invoice Total ({currency})</div>
            <div className="text-xl font-bold text-white">{sym}{round2(totals.grandTotal).toLocaleString()}</div>
          </div>
        </div>

        <ToolActionBar
          toolSlug="commercial-invoice-generator"
          summaryText={`Commercial Invoice ${invoiceNumber} | ${incoterm} ${namedPlace} | ${items.length} line items | Total: ${sym}${round2(totals.grandTotal).toLocaleString()} ${currency}`}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download Commercial Invoice PDF"
          extraActions={
            <Button type="button" variant="outline" onClick={handleSendToPackingList} className="border-white/20 bg-white/5 text-white hover:bg-white/10">
              Generate Matching Packing List <ArrowRight size={14} className="ml-1.5" />
            </Button>
          }
        />
      </div>
    </GlobalToolShell>
  );
};

export default CommercialInvoiceGenerator;
