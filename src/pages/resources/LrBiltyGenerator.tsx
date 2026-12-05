import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  BookmarkPlus,
  Building2,
  Download,
  FileText,
  ImageDown,
  IndianRupee,
  Loader2,
  Plus,
  Printer,
  Scissors,
  Trash2,
  Truck,
  Upload,
  X,
} from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import {
  LrDocumentSheet,
  type LrCargoRow,
  type LrFormData,
} from "@/components/resources/LrDocumentSheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { trackEvent } from "@/lib/analytics";
import { paths } from "@/lib/site-paths";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import {
  extractGstinStateCode,
  getLrGstMeta,
  incrementLrNumber,
  isValidEwayBill,
  isValidGstin,
  type LrGstMode,
} from "@/lib/tools/lr-helpers";
import {
  downloadLrAsPdf,
  downloadLrAsPng,
  sanitizeLrFilename,
} from "@/lib/tools/lr-export";
import { lrVehicleTypeSuggestions } from "@/lib/tools/indian-trucks-master";

type SavedParty = {
  name: string;
  address: string;
  gstin: string;
  phone: string;
};

const defaultForm: LrFormData = {
  transporterName: "SHREE GANESH ROADLINES",
  transporterAddress: "Plot 42, Transport Nagar, Nagpur, Maharashtra 440026",
  transporterPhone: "+91-98220-00000",
  transporterEmail: "dispatch@shreeganeshroadlines.in",
  transporterGstin: "27AAAAA0000A1Z5",
  transporterPan: "AAAAA0000A",
  logoDataUrl: "",
  lrNumber: "LR-2026-0104",
  lrDate: new Date().toISOString().slice(0, 10),
  copyLabel: "Original - Consignor Copy",
  printLayout: "single",
  template: "classic",
  consignorName: "Vidarbha Steel Rolling Mills Pvt Ltd",
  consignorAddress: "MIDC Hingna Industrial Area, Nagpur, MH 440016",
  consignorGstin: "27BBBBB1111B1Z2",
  consignorPhone: "+91-712-2401100",
  consigneeName: "Chakan Auto Components Ltd",
  consigneeAddress: "MIDC Phase II, Chakan, Pune, MH 410501",
  consigneeGstin: "27CCCCC2222C1Z9",
  consigneePhone: "+91-2135-660200",
  fromCity: "Nagpur, MH",
  toCity: "Pune (Chakan), MH",
  deliveryType: "Door Delivery",
  billingParty: "Consignee",
  truckNumber: "MH-27-BX-4821",
  vehicleType: "12W Taurus",
  driverName: "Rajesh Yadav",
  driverPhone: "+91-98901-12345",
  weightUnit: "MT",
  cargoItems: [
    {
      id: "row-1",
      packages: "4",
      packingType: "Coils",
      description: "HR Steel Coils (Tarpaulin & Wooden Chock Secured)",
      actualWeight: "24.5",
      chargedWeight: "25.0",
    },
  ],
  invoiceNo: "INV/26-27/0892",
  invoiceDate: new Date().toISOString().slice(0, 10),
  declaredValue: "1850000",
  ewayBillNo: "271009845120",
  ewayBillExpiry: "",
  freightBasis: "TBB (To Be Billed)",
  basicFreight: "52000",
  loadingCharges: "1500",
  unloadingCharges: "0",
  biltyCharges: "200",
  otherCharges: "0",
  advancePaid: "15000",
  gstMode: "rcm_5",
  supplyType: "intra",
  hideFreightOnPrint: false,
  riskMode: "At Owner's Risk",
  insured: false,
  insurerName: "",
  policyNo: "",
  remarks: "",
};

type FormTab = "transporter" | "parties" | "cargo" | "freight";

export default function LrBiltyGenerator() {
  const [searchParams] = useSearchParams();
  const [form, setForm, clearForm] = useToolStorage<LrFormData>(
    "zaftys_tool_lr_bilty_v2",
    defaultForm,
  );
  const [savedParties, setSavedParties] = useToolStorage<SavedParty[]>(
    "zaftys_tool_lr_parties_v2",
    [],
  );
  const [activeTab, setActiveTab] = useState<FormTab>("transporter");
  const [exportingMode, setExportingMode] = useState<"pdf" | "png" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const exportStageRef = useRef<HTMLDivElement | null>(null);

  // Support deep-link pre-fill from GTA GST Checker or e-Way Bill Calculator
  useEffect(() => {
    const qGst = searchParams.get("gstMode") as LrGstMode | null;
    const qFreight = searchParams.get("freight");
    const qExpiry = searchParams.get("ewayExpiry");
    if (!qGst && !qFreight && !qExpiry) return;
    setForm((prev) => ({
      ...prev,
      ...(qGst && ["rcm_5", "fcm_5", "fcm_18", "exempt"].includes(qGst) ? { gstMode: qGst } : {}),
      ...(qFreight && !Number.isNaN(Number(qFreight)) ? { basicFreight: qFreight } : {}),
      ...(qExpiry ? { ewayBillExpiry: qExpiry } : {}),
    }));
  }, [searchParams, setForm]);

  // Auto-detect Intra-State vs Inter-State whenever GSTINs change
  const transporterState = extractGstinStateCode(form.transporterGstin);
  const billingGstin =
    form.billingParty === "Consignor" ? form.consignorGstin : form.consigneeGstin;
  const billingState = extractGstinStateCode(billingGstin);

  useEffect(() => {
    if (transporterState && billingState) {
      const detected = transporterState === billingState ? "intra" : "inter";
      setForm((prev) => (prev.supplyType === detected ? prev : { ...prev, supplyType: detected }));
    }
  }, [transporterState, billingState, setForm]);

  const update = <K extends keyof LrFormData>(key: K, value: LrFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateCargoRow = (id: string, key: keyof LrCargoRow, value: string) => {
    setForm((prev) => ({
      ...prev,
      cargoItems: prev.cargoItems.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
    }));
  };

  const addCargoRow = () => {
    if (form.cargoItems.length >= 5) return;
    setForm((prev) => ({
      ...prev,
      cargoItems: [
        ...prev.cargoItems,
        {
          id: `row-${Date.now()}`,
          packages: "1",
          packingType: "Cartons",
          description: "",
          actualWeight: "",
          chargedWeight: "",
        },
      ],
    }));
  };

  const removeCargoRow = (id: string) => {
    if (form.cargoItems.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      cargoItems: prev.cargoItems.filter((r) => r.id !== id),
    }));
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 220;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        update("logoDataUrl", canvas.toDataURL("image/png", 0.85));
      };
      if (typeof reader.result === "string") img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const saveCurrentParty = (role: "consignor" | "consignee") => {
    const party: SavedParty =
      role === "consignor"
        ? {
            name: form.consignorName.trim(),
            address: form.consignorAddress.trim(),
            gstin: form.consignorGstin.trim(),
            phone: form.consignorPhone.trim(),
          }
        : {
            name: form.consigneeName.trim(),
            address: form.consigneeAddress.trim(),
            gstin: form.consigneeGstin.trim(),
            phone: form.consigneePhone.trim(),
          };
    if (!party.name) return;
    setSavedParties((prev) => {
      const filtered = prev.filter((p) => p.name.toLowerCase() !== party.name.toLowerCase());
      return [party, ...filtered].slice(0, 5);
    });
  };

  const applySavedParty = (role: "consignor" | "consignee", party: SavedParty) => {
    if (role === "consignor") {
      setForm((prev) => ({
        ...prev,
        consignorName: party.name,
        consignorAddress: party.address,
        consignorGstin: party.gstin,
        consignorPhone: party.phone,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        consigneeName: party.name,
        consigneeAddress: party.address,
        consigneeGstin: party.gstin,
        consigneePhone: party.phone,
      }));
    }
  };

  const handlePrint = () => {
    trackEvent("tool_pdf_download", {
      tool_slug: "lr-bilty-generator",
      export_format: "print",
      print_layout: form.printLayout,
      template: form.template,
    });
    const prevTitle = document.title;
    document.title = sanitizeLrFilename(form.lrNumber, form.fromCity, form.toCity);
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  const handleDirectExport = async (format: "pdf" | "png") => {
    setExportError(null);
    setExportingMode(format);
    trackEvent("tool_pdf_download", {
      tool_slug: "lr-bilty-generator",
      export_format: format,
      print_layout: form.printLayout,
      template: form.template,
    });

    // Wait a frame so the fixed-A4 off-screen export stage mounts cleanly
    await new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 60)));

    try {
      const stage = exportStageRef.current;
      if (!stage) throw new Error("Export preview not ready.");
      const pages = Array.from(stage.querySelectorAll<HTMLElement>("[data-lr-export-page]"));
      if (pages.length === 0) throw new Error("No LR sheet found to export.");

      const filenameBase = sanitizeLrFilename(form.lrNumber, form.fromCity, form.toCity);
      if (format === "png") {
        await downloadLrAsPng(pages[0], filenameBase);
      } else {
        await downloadLrAsPdf(pages, filenameBase);
      }
    } catch {
      setExportError(
        "Could not generate the file directly in this browser. Please use the Print button and choose 'Save as PDF'.",
      );
    } finally {
      setExportingMode(null);
    }
  };

  const summaryText = useMemo(() => {
    const subtotal =
      (Number(form.basicFreight) || 0) +
      (Number(form.loadingCharges) || 0) +
      (Number(form.unloadingCharges) || 0) +
      (Number(form.biltyCharges) || 0) +
      (Number(form.otherCharges) || 0);
    const gst = getLrGstMeta({
      mode: form.gstMode,
      subtotal,
      supplyType: form.supplyType,
      gstPayableBy: form.gstMode === "rcm_5" ? form.billingParty : "GTA",
    });
    const totalWt = form.cargoItems.reduce((s, r) => s + (Number(r.chargedWeight) || 0), 0);
    return [
      `LR / Bilty Dispatch Summary (${form.transporterName})`,
      `LR No: ${form.lrNumber} | Date: ${form.lrDate}`,
      `Route: ${form.fromCity} → ${form.toCity}`,
      `Truck: ${form.truckNumber}${form.vehicleType ? ` (${form.vehicleType})` : ""}`,
      form.driverName ? `Driver: ${form.driverName} (${form.driverPhone || "-"})` : "",
      `Consignor: ${form.consignorName}`,
      `Consignee: ${form.consigneeName}`,
      `Charged Weight: ${totalWt} ${form.weightUnit} | e-Way Bill: ${form.ewayBillNo || "-"}`,
      form.hideFreightOnPrint
        ? `Freight: ${form.freightBasis}`
        : `Total (${form.freightBasis}): ₹${Math.round(gst.grandTotal).toLocaleString("en-IN")} | Advance: ₹${(Number(form.advancePaid) || 0).toLocaleString("en-IN")}`,
      `Generated free via ZAFTYS: https://zaftys.com${paths.tools.lrBiltyGenerator}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [form]);

  const invalidTransporterGstin = !isValidGstin(form.transporterGstin);
  const invalidConsignorGstin = !isValidGstin(form.consignorGstin);
  const invalidConsigneeGstin = !isValidGstin(form.consigneeGstin);
  const invalidEwb = !isValidEwayBill(form.ewayBillNo);

  const tabs: { id: FormTab; label: string; icon: typeof Building2 }[] = [
    { id: "transporter", label: "1. Transporter", icon: Building2 },
    { id: "parties", label: "2. Parties", icon: FileText },
    { id: "cargo", label: "3. Truck & Cargo", icon: Truck },
    { id: "freight", label: "4. Freight & GST", icon: IndianRupee },
  ];

  return (
    <ToolPageLayout
      slug="lr-bilty-generator"
      name="Free Online LR / Bilty PDF Maker"
      seoTitle="Free Online LR / Bilty Maker PDF India (No Login) | ZAFTYS"
      seoDescription="Create and print GST-ready Lorry Receipt (LR / Bilty / GR) PDFs online for free without login. 3-copy sets, 2-up A5, company logo, POD box & RCM/FCM toggle."
      h1="Free Online LR / Bilty PDF Generator (India)"
      subtitle="Create and print GST Rule 54(3) compliant Lorry Receipts (LR / Bilty / GR) with your company logo, multi-item cargo, Indian amount in words, CGST/SGST vs. IGST split, 3-copy or 2-up A5 printing, and POD box, 100% browser-local with zero login."
      conversionText="Want multi-branch auto LR series, unlimited cloud party ledger, ePOD mobile capture & 1-click GST freight billing? Run Print Studio inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore Print Studio"
      conversionCtaTo={paths.documents}
      guideSections={[
        {
          heading: "What Makes a Lorry Receipt (LR / Bilty) Valid Under GST Rule 54(3)?",
          paragraphs: [
            "In India, a Goods Transport Agency (GTA) must issue a serially numbered Consignment Note, commonly called a Lorry Receipt (LR), Bilty, Builty, or Goods Receipt (GR), under CGST Rule 54(3). Without a compliant consignment note containing GSTINs, truck registration, weights, and tax liability, corporate shippers risk losing Input Tax Credit (ITC) or facing RCM audit objections.",
            "Every compliant Indian LR must clearly state: (1) serial LR number and date, (2) transporter name, address, and GSTIN, (3) consignor and consignee names, addresses, and GSTINs, (4) truck registration number, (5) actual/charged weight and package count, (6) origin and destination, (7) person liable to pay GST (5% RCM vs 5%/18% Forward Charge under SAC 996511), and (8) freight basis (Paid, To-Pay, or TBB).",
          ],
        },
        {
          heading: "Worked Indian Example: Nagpur to Pune Steel Dispatch (3-Copy Set)",
          paragraphs: [
            "Suppose a transporter dispatches 4 HR Steel Coils (24.5 MT actual / 25.0 MT charged) from Nagpur to Pune (Chakan) on truck MH-27-BX-4821 at ₹52,000 basic freight plus ₹1,500 hamali and ₹200 bilty charges (₹53,700 subtotal), with ₹15,000 advance paid to the driver. Under 5% Reverse Charge Mechanism (RCM), ₹0 GST is added on the LR face and the consignee pays 5% GST (₹2,685) directly via RCM.",
            "If the GTA has elected 18% Forward Charge (Annexure V filed) and both parties are in Maharashtra (state code 27), the LR splits 9% CGST (₹4,833) + 9% SGST (₹4,833) = ₹9,666 for a ₹63,366 gross total. Printing a clean 3-copy set (Consignor, Consignee, and Driver/POD copy with unloading acknowledgement box) prevents the 45-day billing lag caused by illegible handwritten biltys.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is my company logo, party list, or GSTIN uploaded to ZAFTYS servers?",
          answer:
            "No. This free LR / Bilty generator runs 100% locally in your browser. Your company profile, logo, and up to 5 recent parties are stored only in your own browser's localStorage so you don't have to re-type them next time, and you can clear them in one click.",
        },
        {
          question: "How do I print a 3-Copy Bilty Set or 2 Copies on One A4 Page?",
          answer:
            "In Tab 1 (Transporter), choose '3-Copy Set (3 A4 Pages)' to print Consignor, Consignee, and Driver/POD copies in one click, or choose '2-Up Half-A4' to print two compact copies on a single A4 page with a cut line to save paper.",
        },
        {
          question: "Can I hide freight rates on the Driver or Consignee copy?",
          answer:
            "Yes. In Tab 4 (Freight & GST), toggle 'Hide Freight Amounts on Print'. The LR will display 'Freight As Agreed (TBB / Paid / To Pay)' instead of rupee figures, ideal when shippers don't want confidential contract rates printed on driver copies.",
        },
        {
          question: "Does the tool automatically split CGST + SGST vs. IGST?",
          answer:
            "Yes. When you enter the Transporter GSTIN and Consignor/Consignee GSTIN, the tool compares the first 2 state-code digits to auto-select Intra-State (CGST + SGST) or Inter-State (IGST) for 5% and 18% Forward Charge LRs.",
        },
        {
          question: "How is ZAFTYS Print Studio (TMS) different from this free LR maker?",
          answer:
            "This free tool is built for quick single-LR printing with browser-local storage. Print Studio inside ZAFTYS TMS (₹2,999/mo for 5 seats) adds multi-branch automatic LR series, unlimited cloud party masters, mobile ePOD photo capture, FASTag/e-Way sync, and 1-click conversion of LRs into GST party freight invoices.",
        },
      ]}
      relatedLinks={[
        { label: "Documents & Print Studio in ZAFTYS TMS", to: paths.documents, kind: "Platform" },
        { label: "GTA GST RCM vs. 18% Forward Charge Checker", to: paths.tools.gtaGstRcmCalculator, kind: "Tool" },
        { label: "e-Way Bill Validity Calculator (Normal & ODC)", to: paths.tools.ewayBillValidityCalculator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] print:block">
        {/* Left: Interactive 4-Tab Form (Hidden on Print) */}
        <div className="space-y-4 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-lg font-bold text-navy">1. Configure LR / Bilty</h2>
              <p className="text-[11px] text-muted-foreground">
                Auto-saved locally in your browser · Zero server upload
              </p>
            </div>
            <ToolActionBar
              toolSlug="lr-bilty-generator"
              summaryText={summaryText}
              onReset={clearForm}
              resetLabel="Reset Sample"
              copyLabel="Copy Text"
              whatsappLabel="WhatsApp"
            />
          </div>

          {/* 4-Tab Navigation */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 sm:grid-cols-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-navy text-white shadow-sm"
                      : "text-navy/75 hover:bg-white/80 hover:text-navy"
                  }`}
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: TRANSPORTER & PRINT OPTIONS */}
          {activeTab === "transporter" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Transport Company / GTA Name
                </label>
                <Input
                  value={form.transporterName}
                  onChange={(e) => update("transporterName", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-navy">
                  <span>Transporter GSTIN</span>
                  {invalidTransporterGstin && (
                    <span className="flex items-center gap-0.5 text-[10px] text-red-600">
                      <AlertCircle size={11} /> 15-char format
                    </span>
                  )}
                </label>
                <Input
                  value={form.transporterGstin}
                  maxLength={15}
                  onChange={(e) => update("transporterGstin", e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">PAN (Optional)</label>
                <Input
                  value={form.transporterPan}
                  maxLength={10}
                  onChange={(e) => update("transporterPan", e.target.value.toUpperCase())}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">Branch / Office Address</label>
                <Input
                  value={form.transporterAddress}
                  onChange={(e) => update("transporterAddress", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Phone / Mobile</label>
                <Input
                  value={form.transporterPhone}
                  onChange={(e) => update("transporterPhone", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Email (Optional)</label>
                <Input
                  value={form.transporterEmail}
                  onChange={(e) => update("transporterEmail", e.target.value)}
                />
              </div>

              {/* Company Logo Upload (Browser-Local) */}
              <div className="sm:col-span-2 rounded-lg border border-dashed border-navy/25 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-navy">Company Logo (Browser-Local Only)</p>
                    <p className="text-[10px] text-muted-foreground">
                      PNG/JPG resized locally - stays on your device.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-input bg-white px-2.5 py-1.5 text-xs font-semibold text-navy hover:bg-slate-100">
                      <Upload size={13} /> {form.logoDataUrl ? "Change Logo" : "Upload Logo"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={handleLogoUpload}
                      />
                    </label>
                    {form.logoDataUrl && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-xs text-red-600"
                        onClick={() => update("logoDataUrl", "")}
                      >
                        <X size={13} />
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-navy">
                  <span>LR / Bilty Number</span>
                  <button
                    type="button"
                    onClick={() => update("lrNumber", incrementLrNumber(form.lrNumber))}
                    className="text-[10px] font-bold text-primary hover:underline"
                  >
                    +1 Next Serial
                  </button>
                </label>
                <Input value={form.lrNumber} onChange={(e) => update("lrNumber", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">LR Date</label>
                <Input type="date" value={form.lrDate} onChange={(e) => update("lrDate", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Print Mode</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={form.printLayout}
                  onChange={(e) =>
                    update("printLayout", e.target.value as LrFormData["printLayout"])
                  }
                >
                  <option value="single">Single Copy (Full A4)</option>
                  <option value="three-copy">3-Copy Set (3 A4 Pages)</option>
                  <option value="two-up">2-Up Half-A4 (2 Copies / Sheet)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Visual Template</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={form.template}
                  onChange={(e) => update("template", e.target.value as LrFormData["template"])}
                >
                  <option value="classic">Classic Indian Bilty (Ink-Saver)</option>
                  <option value="modern">Modern Corporate Navy</option>
                </select>
              </div>
              {form.printLayout === "single" && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-navy">Copy Label</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={form.copyLabel}
                    onChange={(e) => update("copyLabel", e.target.value)}
                  >
                    <option>Original - Consignor Copy</option>
                    <option>Duplicate - Consignee Copy</option>
                    <option>Triplicate - Driver / POD Copy</option>
                    <option>Quadruplicate - Office Copy</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PARTIES & ROUTE */}
          {activeTab === "parties" && (
            <div className="space-y-4">
              {savedParties.length > 0 && (
                <div className="rounded-lg border border-border bg-slate-50 p-2.5">
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Saved Local Parties (Click to Fill)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {savedParties.map((p) => (
                      <div key={p.name} className="inline-flex items-center gap-1 rounded bg-white px-2 py-1 text-[11px] border border-border">
                        <span className="font-medium text-navy">{p.name}</span>
                        <button
                          type="button"
                          onClick={() => applySavedParty("consignor", p)}
                          className="rounded bg-slate-100 px-1 text-[10px] font-bold text-primary hover:bg-primary hover:text-white"
                        >
                          From
                        </button>
                        <button
                          type="button"
                          onClick={() => applySavedParty("consignee", p)}
                          className="rounded bg-slate-100 px-1 text-[10px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white"
                        >
                          To
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">From City (Origin)</label>
                  <Input value={form.fromCity} onChange={(e) => update("fromCity", e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">To City (Destination)</label>
                  <Input value={form.toCity} onChange={(e) => update("toCity", e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Delivery Type</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={form.deliveryType}
                    onChange={(e) =>
                      update("deliveryType", e.target.value as LrFormData["deliveryType"])
                    }
                  >
                    <option>Door Delivery</option>
                    <option>Godown Delivery</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Billing / RCM Party</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={form.billingParty}
                    onChange={(e) =>
                      update("billingParty", e.target.value as LrFormData["billingParty"])
                    }
                  >
                    <option>Consignee</option>
                    <option>Consignor</option>
                  </select>
                </div>
              </div>

              {/* Consignor */}
              <div className="rounded-lg border border-border p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-navy">Consignor (Sender)</span>
                  <button
                    type="button"
                    onClick={() => saveCurrentParty("consignor")}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                  >
                    <BookmarkPlus size={12} /> Save Locally
                  </button>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Input
                    placeholder="Consignor Name"
                    value={form.consignorName}
                    onChange={(e) => update("consignorName", e.target.value)}
                  />
                  <div>
                    <Input
                      placeholder="Consignor GSTIN (15 chars)"
                      maxLength={15}
                      value={form.consignorGstin}
                      onChange={(e) => update("consignorGstin", e.target.value.toUpperCase())}
                    />
                    {invalidConsignorGstin && (
                      <p className="mt-0.5 text-[10px] text-red-600">Check 15-char GSTIN format</p>
                    )}
                  </div>
                  <Input
                    placeholder="Consignor Address"
                    value={form.consignorAddress}
                    onChange={(e) => update("consignorAddress", e.target.value)}
                  />
                  <Input
                    placeholder="Consignor Phone"
                    value={form.consignorPhone}
                    onChange={(e) => update("consignorPhone", e.target.value)}
                  />
                </div>
              </div>

              {/* Consignee */}
              <div className="rounded-lg border border-border p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-navy">Consignee (Receiver)</span>
                  <button
                    type="button"
                    onClick={() => saveCurrentParty("consignee")}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                  >
                    <BookmarkPlus size={12} /> Save Locally
                  </button>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Input
                    placeholder="Consignee Name"
                    value={form.consigneeName}
                    onChange={(e) => update("consigneeName", e.target.value)}
                  />
                  <div>
                    <Input
                      placeholder="Consignee GSTIN (15 chars)"
                      maxLength={15}
                      value={form.consigneeGstin}
                      onChange={(e) => update("consigneeGstin", e.target.value.toUpperCase())}
                    />
                    {invalidConsigneeGstin && (
                      <p className="mt-0.5 text-[10px] text-red-600">Check 15-char GSTIN format</p>
                    )}
                  </div>
                  <Input
                    placeholder="Consignee Address"
                    value={form.consigneeAddress}
                    onChange={(e) => update("consigneeAddress", e.target.value)}
                  />
                  <Input
                    placeholder="Consignee Phone"
                    value={form.consigneePhone}
                    onChange={(e) => update("consigneePhone", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VEHICLE, DRIVER & MULTI-LINE CARGO */}
          {activeTab === "cargo" && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Truck Reg. Number</label>
                  <Input
                    value={form.truckNumber}
                    onChange={(e) => update("truckNumber", e.target.value.toUpperCase())}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Vehicle Type</label>
                  <Input
                    list="lr-vehicle-types"
                    placeholder="Select or type e.g. 32ft MXL, 55T Trailer"
                    value={form.vehicleType}
                    onChange={(e) => update("vehicleType", e.target.value)}
                  />
                  <datalist id="lr-vehicle-types">
                    {lrVehicleTypeSuggestions.map((vt) => (
                      <option key={vt} value={vt} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Driver Name</label>
                  <Input value={form.driverName} onChange={(e) => update("driverName", e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Driver Mobile</label>
                  <Input value={form.driverPhone} onChange={(e) => update("driverPhone", e.target.value)} />
                </div>
              </div>

              {/* Multi-Line Cargo Rows */}
              <div className="rounded-lg border border-border p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-navy">
                    Cargo Items ({form.cargoItems.length}/5)
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      className="h-7 rounded border border-input bg-background px-2 text-xs"
                      value={form.weightUnit}
                      onChange={(e) => update("weightUnit", e.target.value as "MT" | "kg")}
                    >
                      <option value="MT">Weight in MT</option>
                      <option value="kg">Weight in kg</option>
                    </select>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      disabled={form.cargoItems.length >= 5}
                      onClick={addCargoRow}
                    >
                      <Plus size={12} className="mr-1" /> Add Item
                    </Button>
                  </div>
                </div>

                {form.cargoItems.map((row, idx) => (
                  <div
                    key={row.id}
                    className="grid gap-2 rounded-md border border-border/70 bg-slate-50 p-2.5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-2">
                      <label className="text-[10px] font-semibold text-muted-foreground">Pkgs</label>
                      <Input
                        className="h-8 text-xs"
                        value={row.packages}
                        onChange={(e) => updateCargoRow(row.id, "packages", e.target.value)}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="text-[10px] font-semibold text-muted-foreground">Packing</label>
                      <select
                        className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
                        value={row.packingType}
                        onChange={(e) => updateCargoRow(row.id, "packingType", e.target.value)}
                      >
                        <option>Coils</option>
                        <option>Cartons</option>
                        <option>Bags</option>
                        <option>Pallets</option>
                        <option>Drums</option>
                        <option>Bundles</option>
                        <option>Loose</option>
                      </select>
                    </div>
                    <div className="sm:col-span-7 flex items-end gap-1.5">
                      <div className="flex-1">
                        <label className="text-[10px] font-semibold text-muted-foreground">
                          Item #{idx + 1} Description &amp; Marks
                        </label>
                        <Input
                          className="h-8 text-xs"
                          value={row.description}
                          onChange={(e) => updateCargoRow(row.id, "description", e.target.value)}
                        />
                      </div>
                      {form.cargoItems.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-red-600"
                          onClick={() => removeCargoRow(row.id)}
                        >
                          <Trash2 size={13} />
                        </Button>
                      )}
                    </div>
                    <div className="sm:col-span-6">
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Actual Weight ({form.weightUnit})
                      </label>
                      <Input
                        className="h-8 text-xs"
                        value={row.actualWeight}
                        onChange={(e) => updateCargoRow(row.id, "actualWeight", e.target.value)}
                      />
                    </div>
                    <div className="sm:col-span-6">
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Charged Weight ({form.weightUnit})
                      </label>
                      <Input
                        className="h-8 text-xs"
                        value={row.chargedWeight}
                        onChange={(e) => updateCargoRow(row.id, "chargedWeight", e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Party Invoice No.</label>
                  <Input value={form.invoiceNo} onChange={(e) => update("invoiceNo", e.target.value)} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Invoice Date</label>
                  <Input
                    type="date"
                    value={form.invoiceDate}
                    onChange={(e) => update("invoiceDate", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Declared Goods Value (₹)</label>
                  <Input
                    type="number"
                    min={0}
                    value={form.declaredValue}
                    onChange={(e) => update("declaredValue", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center justify-between text-xs font-semibold text-navy">
                    <span>e-Way Bill No.</span>
                    {invalidEwb && (
                      <span className="text-[10px] text-red-600">12 digits required</span>
                    )}
                  </label>
                  <Input
                    maxLength={12}
                    value={form.ewayBillNo}
                    onChange={(e) => update("ewayBillNo", e.target.value.replace(/\D/g, ""))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    e-Way Bill Expiry Date (Optional)
                  </label>
                  <Input
                    type="date"
                    value={form.ewayBillExpiry}
                    onChange={(e) => update("ewayBillExpiry", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FREIGHT, GST & INSURANCE */}
          {activeTab === "freight" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Freight Basis</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={form.freightBasis}
                  onChange={(e) =>
                    update("freightBasis", e.target.value as LrFormData["freightBasis"])
                  }
                >
                  <option>TBB (To Be Billed)</option>
                  <option>To Pay</option>
                  <option>Paid</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Basic Freight (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.basicFreight}
                  onChange={(e) => update("basicFreight", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Loading / Hamali (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.loadingCharges}
                  onChange={(e) => update("loadingCharges", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Unloading Charges (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.unloadingCharges}
                  onChange={(e) => update("unloadingCharges", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Bilty / Stat. Charges (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.biltyCharges}
                  onChange={(e) => update("biltyCharges", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Other / Detention (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.otherCharges}
                  onChange={(e) => update("otherCharges", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Advance Paid (₹)</label>
                <Input
                  type="number"
                  min={0}
                  value={form.advancePaid}
                  onChange={(e) => update("advancePaid", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Risk / Liability</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={form.riskMode}
                  onChange={(e) => update("riskMode", e.target.value as LrFormData["riskMode"])}
                >
                  <option>At Owner's Risk</option>
                  <option>At Carrier's Risk</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">GST Mode (SAC 996511)</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={form.gstMode}
                  onChange={(e) => update("gstMode", e.target.value as LrGstMode)}
                >
                  <option value="rcm_5">5% RCM - Consignor / Consignee Pays GST (No ITC to GTA)</option>
                  <option value="fcm_5">5% Forward Charge - GTA Pays GST (No ITC)</option>
                  <option value="fcm_18">18% Forward Charge - GTA Pays GST (Full ITC)</option>
                  <option value="exempt">Exempt / Unregistered GTA</option>
                </select>
              </div>

              {(form.gstMode === "fcm_5" || form.gstMode === "fcm_18") && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Tax Split (Auto-detected from GSTIN State Code)
                  </label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={form.supplyType === "intra" ? "default" : "outline"}
                      onClick={() => update("supplyType", "intra")}
                    >
                      Intra-State (CGST + SGST)
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={form.supplyType === "inter" ? "default" : "outline"}
                      onClick={() => update("supplyType", "inter")}
                    >
                      Inter-State (IGST)
                    </Button>
                  </div>
                </div>
              )}

              <label className="sm:col-span-2 flex items-center gap-2.5 rounded-lg border border-border bg-slate-50 p-2.5 text-xs font-medium text-navy">
                <input
                  type="checkbox"
                  checked={form.hideFreightOnPrint}
                  onChange={(e) => update("hideFreightOnPrint", e.target.checked)}
                  className="h-4 w-4"
                />
                Hide Freight Rupee Amounts on Print (shows &ldquo;Freight As Agreed&rdquo;)
              </label>

              <label className="sm:col-span-2 flex items-center gap-2.5 rounded-lg border border-border bg-slate-50 p-2.5 text-xs font-medium text-navy">
                <input
                  type="checkbox"
                  checked={form.insured}
                  onChange={(e) => update("insured", e.target.checked)}
                  className="h-4 w-4"
                />
                Cargo Covered by Transit Insurance
              </label>

              {form.insured && (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy">Insurer Name</label>
                    <Input
                      value={form.insurerName}
                      onChange={(e) => update("insurerName", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy">Policy Number</label>
                    <Input
                      value={form.policyNo}
                      onChange={(e) => update("policyNo", e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Special Remarks (Optional)
                </label>
                <Input
                  placeholder="e.g. Deliver only against original consignee stamp"
                  value={form.remarks}
                  onChange={(e) => update("remarks", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Primary Export & Print Actions: Direct PDF, Direct PNG, and Print */}
          <div className="space-y-2 pt-2">
            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                type="button"
                variant="accent"
                size="lg"
                className="w-full font-semibold"
                disabled={exportingMode !== null}
                onClick={() => handleDirectExport("pdf")}
              >
                {exportingMode === "pdf" ? (
                  <Loader2 size={16} className="mr-2 animate-spin" />
                ) : (
                  <Download size={16} className="mr-2" />
                )}
                {exportingMode === "pdf"
                  ? "Generating PDF..."
                  : form.printLayout === "three-copy"
                    ? "Download 3-Copy PDF"
                    : form.printLayout === "two-up"
                      ? "Download 2-Up PDF"
                      : "Download PDF"}
              </Button>
              <Button
                type="button"
                variant="default"
                size="lg"
                className="w-full font-semibold"
                disabled={exportingMode !== null}
                onClick={() => handleDirectExport("png")}
              >
                {exportingMode === "png" ? (
                  <Loader2 size={16} className="mr-2 animate-spin" />
                ) : (
                  <ImageDown size={16} className="mr-2" />
                )}
                {exportingMode === "png" ? "Saving PNG..." : "Download PNG Image"}
              </Button>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full font-semibold text-navy"
              onClick={handlePrint}
            >
              <Printer size={15} className="mr-2" />
              Print Directly (Laser / Thermal / Save as PDF)
            </Button>
            {exportError && (
              <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {exportError}
              </p>
            )}
          </div>
        </div>

        {/* Right: Live Printable Preview (Only this prints cleanly!) */}
        <div id="lr-print-sheet" className="space-y-4 print:space-y-0">
          <div className="flex items-center justify-between print:hidden">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Live A4 Print Preview
            </h2>
            <Badge variant="outline" className="text-[11px]">
              {form.printLayout === "three-copy"
                ? "3-Page Set (Consignor + Consignee + Driver/POD)"
                : form.printLayout === "two-up"
                  ? "2-Up Half-A4 Sheet"
                  : form.copyLabel}
            </Badge>
          </div>

          {form.printLayout === "single" && (
            <LrDocumentSheet form={form} copyBadge={form.copyLabel} />
          )}

          {form.printLayout === "two-up" && (
            <div className="space-y-3">
              <LrDocumentSheet form={form} copyBadge="Original - Consignor Copy" compact />
              <div className="flex items-center gap-2 py-0.5 text-[10px] text-muted-foreground">
                <Scissors size={12} />
                <div className="flex-1 border-t border-dashed border-navy/40" />
                <span>Cut Along Dotted Line</span>
                <div className="flex-1 border-t border-dashed border-navy/40" />
              </div>
              <LrDocumentSheet form={form} copyBadge="Triplicate - Driver / POD Copy" compact />
            </div>
          )}

          {form.printLayout === "three-copy" && (
            <div className="space-y-4 print:space-y-0">
              <div className="lr-page-break">
                <LrDocumentSheet form={form} copyBadge="Original - Consignor Copy" />
              </div>
              <div className="lr-page-break hidden print:block">
                <LrDocumentSheet form={form} copyBadge="Duplicate - Consignee Copy" />
              </div>
              <div className="lr-page-break hidden print:block">
                <LrDocumentSheet form={form} copyBadge="Triplicate - Driver / POD Copy" />
              </div>
              <p className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-navy/85 print:hidden">
                <strong>3-Copy Set Ready:</strong> Clicking Download 3-Copy PDF or Print will output all 3
                full-page A4 copies (Consignor, Consignee, and Driver/POD copy with unloading acknowledgement
                box).
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Fixed A4-width (794px) off-screen export stage - mounted only while generating PDF/PNG */}
      {exportingMode !== null && (
        <div
          ref={exportStageRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-[-9999px] top-0 z-[-1] w-[794px] bg-white p-4"
        >
          {form.printLayout === "single" && (
            <div data-lr-export-page className="bg-white">
              <LrDocumentSheet form={form} copyBadge={form.copyLabel} />
            </div>
          )}

          {form.printLayout === "two-up" && (
            <div data-lr-export-page className="space-y-3 bg-white">
              <LrDocumentSheet form={form} copyBadge="Original - Consignor Copy" compact />
              <div className="flex items-center gap-2 py-0.5 text-[10px] text-muted-foreground">
                <Scissors size={12} />
                <div className="flex-1 border-t border-dashed border-navy/40" />
                <span>Cut Along Dotted Line</span>
                <div className="flex-1 border-t border-dashed border-navy/40" />
              </div>
              <LrDocumentSheet form={form} copyBadge="Triplicate - Driver / POD Copy" compact />
            </div>
          )}

          {form.printLayout === "three-copy" && (
            <>
              <div data-lr-export-page className="bg-white">
                <LrDocumentSheet form={form} copyBadge="Original - Consignor Copy" />
              </div>
              <div data-lr-export-page className="bg-white">
                <LrDocumentSheet form={form} copyBadge="Duplicate - Consignee Copy" />
              </div>
              <div data-lr-export-page className="bg-white">
                <LrDocumentSheet form={form} copyBadge="Triplicate - Driver / POD Copy" />
              </div>
            </>
          )}
        </div>
      )}
    </ToolPageLayout>
  );
}
