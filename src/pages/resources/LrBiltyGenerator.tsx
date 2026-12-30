import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  ImageDown,
  ImagePlus,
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
import { Input } from "@/components/ui/input";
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
import { getIstDateIso } from "@/lib/tools/ist-date";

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
  transporterTagline: "All India FTL, ODC & Container Fleet",
  jurisdictionCity: "Nagpur",
  logoDataUrl: "",
  lrNumber: "LR-2026-0104",
  lrDate: getIstDateIso(),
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
  invoiceDate: getIstDateIso(),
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

const THREE_COPY_BADGES = [
  "Original - Consignor Copy",
  "Duplicate - Consignee Copy",
  "Triplicate - Driver / POD Copy",
] as const;

const LR_CHARGE_KEYS = new Set<keyof LrFormData>([
  "basicFreight",
  "loadingCharges",
  "unloadingCharges",
  "biltyCharges",
  "otherCharges",
  "advancePaid",
  "declaredValue",
]);

const CARGO_NUMERIC_KEYS = new Set<keyof LrCargoRow>([
  "packages",
  "actualWeight",
  "chargedWeight",
]);

function clampLrCharge(raw: string): string {
  if (raw.trim() === "") return raw;
  const n = Number(raw);
  if (!Number.isFinite(n) || n >= 0) return raw;
  return "0";
}

function lrChargeAmount(raw: string): number {
  return Math.max(0, Number(raw) || 0);
}

export default function LrBiltyGenerator() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm, clearForm] = useToolStorage<LrFormData>(
    "zaftys_tool_lr_bilty_v2",
    defaultForm,
  );
  const [savedParties, setSavedParties] = useToolStorage<SavedParty[]>(
    "zaftys_tool_lr_parties_v2",
    [],
  );
  const [activeTab, setActiveTab] = useState<FormTab>("transporter");
  const [previewCopyIndex, setPreviewCopyIndex] = useState<0 | 1 | 2>(0);
  const [exportingMode, setExportingMode] = useState<"pdf" | "png" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  const exportStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const qGst = searchParams.get("gstMode") as LrGstMode | null;
    const qFreight = searchParams.get("freight");
    const qExpiry = searchParams.get("ewayExpiry");
    if (!qGst && !qFreight && !qExpiry) return;
    setForm((prev) => ({
      ...prev,
      ...(qGst && ["rcm_5", "fcm_5", "fcm_18", "exempt"].includes(qGst) ? { gstMode: qGst } : {}),
      ...(qFreight && !Number.isNaN(Number(qFreight)) ? { basicFreight: clampLrCharge(qFreight) } : {}),
      ...(qExpiry ? { ewayBillExpiry: qExpiry } : {}),
    }));
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("gstMode");
    nextParams.delete("freight");
    nextParams.delete("ewayExpiry");
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams, setForm]);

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
    const next =
      typeof value === "string" && LR_CHARGE_KEYS.has(key)
        ? (clampLrCharge(value) as LrFormData[K])
        : value;
    setForm((prev) => ({ ...prev, [key]: next }));
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 320;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        update("logoDataUrl", canvas.toDataURL("image/png", 0.9));
      };
      if (typeof reader.result === "string") img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const updateCargoRow = (id: string, key: keyof LrCargoRow, value: string) => {
    const nextVal = CARGO_NUMERIC_KEYS.has(key) ? clampLrCharge(value) : value;
    setForm((prev) => ({
      ...prev,
      cargoItems: prev.cargoItems.map((row) => (row.id === id ? { ...row, [key]: nextVal } : row)),
    }));
  };

  const handleClearBlankTrip = () => {
    setForm((prev) => ({
      ...prev,
      lrNumber: incrementLrNumber(prev.lrNumber),
      lrDate: getIstDateIso(),
      consignorName: "",
      consignorAddress: "",
      consignorGstin: "",
      consignorPhone: "",
      consigneeName: "",
      consigneeAddress: "",
      consigneeGstin: "",
      consigneePhone: "",
      fromCity: "",
      toCity: "",
      truckNumber: "",
      driverName: "",
      driverPhone: "",
      cargoItems: [
        {
          id: `row-${Date.now()}`,
          packages: "1",
          packingType: "Cartons",
          description: "",
          actualWeight: "",
          chargedWeight: "",
        },
      ],
      invoiceNo: "",
      invoiceDate: getIstDateIso(),
      declaredValue: "",
      ewayBillNo: "",
      ewayBillExpiry: "",
      basicFreight: "",
      loadingCharges: "0",
      unloadingCharges: "0",
      biltyCharges: "0",
      otherCharges: "0",
      advancePaid: "0",
      remarks: "",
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

  const filenameBase = useMemo(
    () => sanitizeLrFilename(form.lrNumber, form.fromCity, form.toCity),
    [form.lrNumber, form.fromCity, form.toCity],
  );

  const handleDirectExport = async (format: "pdf" | "png") => {
    setExportError(null);
    setExportSuccess(null);
    setExportingMode(format);
    trackEvent("tool_pdf_download", {
      tool_slug: "lr-bilty-generator",
      export_format: format,
      print_layout: form.printLayout,
      template: form.template,
    });

    await new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 60)));

    try {
      const stage = exportStageRef.current;
      if (!stage) throw new Error("Export preview not ready.");
      const pages = Array.from(stage.querySelectorAll<HTMLElement>("[data-lr-export-page]"));
      if (pages.length === 0) throw new Error("No LR sheet found to export.");

      if (format === "png") {
        const targetPage = pages[previewCopyIndex] ?? pages[0];
        const copySuffix =
          form.printLayout === "three-copy" ? `-copy-${previewCopyIndex + 1}` : "";
        await downloadLrAsPng(targetPage, `${filenameBase}${copySuffix}`);
        setExportSuccess(
          form.printLayout === "three-copy"
            ? `Saved ${filenameBase}${copySuffix}.png (${THREE_COPY_BADGES[previewCopyIndex]}).`
            : `Saved ${filenameBase}.png to your device.`,
        );
      } else {
        await downloadLrAsPdf(pages, filenameBase);
        setExportSuccess(`Saved ${filenameBase}.pdf (${pages.length} A4 page${pages.length > 1 ? "s" : ""}) to your device.`);
      }
    } catch {
      setExportError(
        "Could not generate the file directly in this browser. Please use the Print button and choose 'Save as PDF'.",
      );
    } finally {
      setExportingMode(null);
    }
  };

  const liveMetrics = useMemo(() => {
    const advance = lrChargeAmount(form.advancePaid);
    const subtotal =
      lrChargeAmount(form.basicFreight) +
      lrChargeAmount(form.loadingCharges) +
      lrChargeAmount(form.unloadingCharges) +
      lrChargeAmount(form.biltyCharges) +
      lrChargeAmount(form.otherCharges);
    const gst = getLrGstMeta({
      mode: form.gstMode,
      subtotal,
      supplyType: form.supplyType,
      gstPayableBy: form.gstMode === "rcm_5" ? form.billingParty : "GTA",
    });
    const totalWt = form.cargoItems.reduce((s, r) => s + Math.max(0, Number(r.chargedWeight) || 0), 0);
    // Align grand total and balance rounding with LrDocumentSheet (sum rounded tax components).
    const isFcm = form.gstMode === "fcm_5" || form.gstMode === "fcm_18";
    const displayTax = isFcm
      ? Math.round(gst.cgst) + Math.round(gst.sgst) + Math.round(gst.igst)
      : 0;
    const displayGrandTotal = Math.round(subtotal) + displayTax;
    const roundedAdvance = Math.round(advance);
    const balance =
      form.freightBasis === "Paid" ? 0 : Math.max(0, displayGrandTotal - roundedAdvance);
    return {
      subtotal,
      gst: { ...gst, grandTotal: displayGrandTotal },
      displayTax,
      totalWt,
      balance,
      advance: roundedAdvance,
    };
  }, [form]);

  const summaryText = useMemo(() => {
    return [
      `LR / Bilty Dispatch Summary (${form.transporterName})`,
      `LR No: ${form.lrNumber} | Date: ${form.lrDate}`,
      `Route: ${form.fromCity} → ${form.toCity}`,
      `Truck: ${form.truckNumber}${form.vehicleType ? ` (${form.vehicleType})` : ""}`,
      form.driverName ? `Driver: ${form.driverName} (${form.driverPhone || "-"})` : "",
      `Consignor: ${form.consignorName}`,
      `Consignee: ${form.consigneeName}`,
      `Charged Weight: ${liveMetrics.totalWt} ${form.weightUnit} | e-Way Bill: ${form.ewayBillNo || "-"}`,
      form.hideFreightOnPrint
        ? `Freight: ${form.freightBasis}`
        : `Total (${form.freightBasis}): ₹${Math.round(liveMetrics.gst.grandTotal).toLocaleString("en-IN")} | Advance: ₹${liveMetrics.advance.toLocaleString("en-IN")}`,
      `Generated free via ZAFTYS: https://zaftys.com${paths.tools.lrBiltyGenerator}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [form, liveMetrics]);

  const invalidTransporterGstin = !isValidGstin(form.transporterGstin);
  const invalidConsignorGstin = !isValidGstin(form.consignorGstin);
  const invalidConsigneeGstin = !isValidGstin(form.consigneeGstin);
  const invalidEwb = !isValidEwayBill(form.ewayBillNo);
  const missingEwbForValue =
    (Number(form.declaredValue) || 0) >= 50000 && !form.ewayBillNo.trim();
  const ewbExpiryBeforeLr = Boolean(
    form.ewayBillExpiry && form.lrDate && form.ewayBillExpiry < form.lrDate,
  );
  const chargedBelowActual = form.cargoItems.some((r) => {
    const act = Number(r.actualWeight) || 0;
    const chg = Number(r.chargedWeight) || 0;
    return act > 0 && chg > 0 && chg < act;
  });
  const advanceExceedsTotal =
    form.freightBasis !== "Paid" && liveMetrics.advance > liveMetrics.gst.grandTotal;
  const rcmUnregisteredParty = form.gstMode === "rcm_5" && !billingGstin.trim();

  const tabs: { id: FormTab; label: string; shortLabel: string; icon: typeof Building2; warn?: boolean }[] = [
    {
      id: "transporter",
      label: "1. Transporter & Settings",
      shortLabel: "1. GTA & Print",
      icon: Building2,
      warn: invalidTransporterGstin,
    },
    {
      id: "parties",
      label: "2. Parties & Route",
      shortLabel: "2. Parties",
      icon: FileText,
      warn: invalidConsignorGstin || invalidConsigneeGstin,
    },
    {
      id: "cargo",
      label: "3. Truck & Cargo",
      shortLabel: "3. Cargo",
      icon: Truck,
      warn: invalidEwb,
    },
    {
      id: "freight",
      label: "4. Freight & GST",
      shortLabel: "4. Freight",
      icon: IndianRupee,
    },
  ];

  const activeTabIndex = tabs.findIndex((t) => t.id === activeTab);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const canFillPanFromGstin =
    form.transporterGstin.trim().length >= 12 &&
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]/.test(form.transporterGstin.trim().toUpperCase());

  return (
    <ToolPageLayout
      slug="lr-bilty-generator"
      name="Free Online LR / Bilty PDF Maker"
      seoTitle="Free Online LR / Bilty Maker PDF India (No Login) | ZAFTYS"
      seoDescription="Create and print GST Lorry Receipt (LR/Bilty) PDFs free without login. 3-copy sets, 2-up A5, company logo, POD box & RCM/FCM toggle."
      h1="Free Online LR / Bilty PDF Generator (India)"
      subtitle="Create and print GST Rule 54(3) compliant Lorry Receipts (LR / Bilty / GR) with your custom company logo, multi-item cargo, Indian amount in words, CGST/SGST vs. IGST split, 3-copy or 2-up A5 printing, and POD box, 100% browser-local with zero login."
      conversionText="Want multi-branch auto LR series, unlimited cloud party ledger, ePOD mobile capture & 1-click GST freight billing? Run Print Studio inside ZAFTYS TMS ($0 Solo · $79/mo Team)."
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
            "Last verified: December 2026 against CGST Rule 54(3), SAC 996511, and Notification No. 15/2025-CT(R) (effective 22 September 2025: 5% RCM, 5% FCM without ITC, or 18% FCM with ITC).",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is my company logo, party list, or GSTIN uploaded to ZAFTYS servers?",
          answer:
            "No. This free LR / Bilty generator runs 100% locally in your browser. Your company profile, custom logo, and up to 5 recent parties are stored only in your own browser's localStorage so you don't have to re-type them next time, and you can clear them in one click.",
        },
        {
          question: "How do I print a 3-Copy Bilty Set or 2 Copies on One A4 Page?",
          answer:
            "In Tab 1 (Transporter & Logo), choose '3-Copy Set (3 A4 Pages)' to print Consignor, Consignee, and Driver/POD copies in one click, or choose '2-Up Half-A4' to print two compact copies on a single A4 page with a cut line to save paper.",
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
            "This free tool is built for quick single-LR printing with browser-local storage. Print Studio inside ZAFTYS TMS ($0 Solo · $79/mo Domestic Team) adds multi-branch automatic LR series, unlimited cloud party masters, mobile ePOD photo capture, FASTag/e-Way sync, and 1-click conversion of LRs into GST party freight invoices.",
        },
      ]}
      relatedLinks={[
        { label: "Read the Official Guide: Carriage by Road Act & GST Rule 54(3) Bilty Compliance", to: "/blog/lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3", kind: "Guide" },
        { label: "Documents & Print Studio in ZAFTYS TMS", to: paths.documents, kind: "Platform" },
        { label: "MoRTH ODC Permit & Trailer Matcher", to: paths.tools.odcPermitMatcher, kind: "Tool" },
        { label: "e-Way Bill Validity Calculator (Normal & ODC)", to: paths.tools.ewayBillValidityCalculator, kind: "Tool" },
      ]}
    >
      {/* Top Workspace Header + Quick Actions + Live KPI Strip */}
      <div className="mb-6 space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-100">LR / Bilty Workspace</h2>
            <p className="text-xs text-slate-300">
              1. Enter Details · 2. Live A4 Preview · 3. Download PDF / PNG · Browser-Local Auto-Save
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection("lr-print-sheet")}
              className="hw-key inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-100"
            >
              <ArrowDown size={13} className="text-slate-300" /> Live Preview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("lr-export-ctas")}
              className="hw-key inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-100"
            >
              <Download size={13} className="text-slate-300" /> Download PDF / PNG
            </button>
            <ToolActionBar
              toolSlug="lr-bilty-generator"
              summaryText={summaryText}
              onReset={clearForm}
              onClearBlank={handleClearBlankTrip}
              resetLabel="Reset Sample"
              clearBlankLabel="New Blank Trip"
              copyLabel="Copy Text"
              whatsappLabel="WhatsApp"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="hw-meter-orange rounded-2xl px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">LR Number</p>
            <p className="mt-0.5 truncate font-mono text-sm font-bold text-white tabular-nums">
              {form.lrNumber || "-"}
            </p>
          </div>
          <div className="hw-meter-sky rounded-2xl px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Charged Weight</p>
            <p className="mt-0.5 font-heading text-sm font-bold text-white tabular-nums">
              {liveMetrics.totalWt.toFixed(1)} {form.weightUnit}
            </p>
          </div>
          <div className="hw-meter-indigo rounded-2xl px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Gross Invoice Total</p>
            <p className="mt-0.5 font-heading text-sm font-bold text-white tabular-nums">
              {form.hideFreightOnPrint
                ? "As Agreed"
                : `₹${Math.round(liveMetrics.gst.grandTotal).toLocaleString("en-IN")}`}
            </p>
          </div>
          <div className="hw-meter-emerald rounded-2xl px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Balance Due</p>
            <p className="mt-0.5 font-heading text-sm font-bold text-white tabular-nums">
              {form.hideFreightOnPrint
                ? form.freightBasis
                : `₹${Math.round(liveMetrics.balance).toLocaleString("en-IN")}`}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 1 (TOP): HORIZONTAL DETAILS EDITOR BOX */}
      <section
        id="lr-details-editor"
        aria-label="LR and Bilty Details Editor"
        className="space-y-5 print:hidden"
      >
        {/* Horizontal 4-Step Segmented Navigation */}
        <div role="tablist" aria-label="LR Form Steps" className="hw-well grid grid-cols-2 gap-1.5 rounded-2xl p-1.5 md:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                  active
                    ? "hw-key-tone-orange text-white"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon size={14} className={active ? "text-white" : "text-slate-300"} />
                <span className="truncate">{tab.label}</span>
                {tab.warn && (
                  <span
                    title="Check GSTIN or e-Way Bill format"
                    className={`text-[11px] font-bold ${active ? "text-amber-100" : "text-rose-400"}`}
                  >
                    !
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: HORIZONTAL 2-PANEL TRANSPORTER DETAILS & PRINT/LOGO SETTINGS */}
        {activeTab === "transporter" && (
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Panel A: Transporter Identity & Statutory Details */}
            <div className="hw-module flex flex-col justify-between rounded-2xl p-4 sm:p-5 lg:col-span-7">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 pb-2.5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">Transporter &amp; Statutory Details</h3>
                    <p className="text-[11px] text-slate-300">
                      Printed on the consignment note header &amp; tax declaration
                    </p>
                  </div>
                  {transporterState && (
                    <span className="font-mono text-[11px] font-bold text-slate-300 tabular-nums">
                      State Code: {transporterState}
                    </span>
                  )}
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">
                      Transport Company / GTA Name
                    </span>
                    <Input
                      value={form.transporterName}
                      onChange={(e) => update("transporterName", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-200">
                      <span>Transporter GSTIN</span>
                      {invalidTransporterGstin && (
                        <span className="flex items-center gap-0.5 text-[10px] text-rose-300">
                          <AlertCircle size={11} /> 15-char format
                        </span>
                      )}
                    </span>
                    <Input
                      value={form.transporterGstin}
                      maxLength={15}
                      className="font-mono uppercase"
                      onChange={(e) => update("transporterGstin", e.target.value.toUpperCase())}
                    />
                  </label>

                  <div>
                    <label htmlFor="lr-transporter-pan" className="mb-1 block text-xs font-semibold text-slate-200">
                      PAN (Optional)
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="lr-transporter-pan"
                        value={form.transporterPan}
                        maxLength={10}
                        className="font-mono uppercase"
                        onChange={(e) => update("transporterPan", e.target.value.toUpperCase())}
                      />
                      {canFillPanFromGstin && (
                        <button
                          type="button"
                          onClick={() =>
                            update(
                              "transporterPan",
                              form.transporterGstin.trim().toUpperCase().slice(2, 12),
                            )
                          }
                          className="hw-key shrink-0 whitespace-nowrap rounded-xl px-2.5 py-2 text-[11px] font-bold text-slate-100 hover:text-white"
                        >
                          From GSTIN
                        </button>
                      )}
                    </div>
                  </div>

                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">
                      Branch / Office Address
                    </span>
                    <Input
                      value={form.transporterAddress}
                      onChange={(e) => update("transporterAddress", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Phone / Mobile</span>
                    <Input
                      type="tel"
                      value={form.transporterPhone}
                      onChange={(e) => update("transporterPhone", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Email (Optional)</span>
                    <Input
                      type="email"
                      value={form.transporterEmail}
                      onChange={(e) => update("transporterEmail", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">
                      Fleet Tagline (Optional)
                    </span>
                    <Input
                      placeholder="All India FTL & Container Fleet"
                      value={form.transporterTagline ?? ""}
                      onChange={(e) => update("transporterTagline", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">
                      Jurisdiction City
                    </span>
                    <Input
                      placeholder="e.g. Nagpur"
                      value={form.jurisdictionCity ?? ""}
                      onChange={(e) => update("jurisdictionCity", e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Panel B: Document Settings & Local Logo Upload */}
            <div className="hw-module flex flex-col justify-between gap-4 rounded-2xl p-4 sm:p-5 lg:col-span-5">
              <div className="space-y-3.5">
                <div className="border-b border-slate-700/80 pb-2.5">
                  <h3 className="text-sm font-bold text-slate-100">Document Settings &amp; Logo</h3>
                  <p className="text-[11px] text-slate-300">
                    Serial numbering, print layout &amp; browser-local logo upload
                  </p>
                </div>

                {/* Horizontal row for LR Number + Next Serial button */}
                <div>
                  <label htmlFor="lr-number-input" className="mb-1 block text-xs font-semibold text-slate-200">
                    LR / Bilty Number
                  </label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="lr-number-input"
                      className="font-mono font-semibold"
                      value={form.lrNumber}
                      onChange={(e) => update("lrNumber", e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => update("lrNumber", incrementLrNumber(form.lrNumber))}
                      className="hw-key-tone-orange shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-white"
                    >
                      +1 Next
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">LR Date</span>
                    <Input
                      type="date"
                      value={form.lrDate}
                      onChange={(e) => update("lrDate", e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Print Mode</span>
                    <select
                      className="flex h-10 w-full rounded-xl px-3 py-2 text-xs font-medium"
                      value={form.printLayout}
                      onChange={(e) =>
                        update("printLayout", e.target.value as LrFormData["printLayout"])
                      }
                    >
                      <option value="single">Single Copy (Full A4)</option>
                      <option value="three-copy">3-Copy Set (3 A4 Pages)</option>
                      <option value="two-up">2-Up Half-A4 (2 Copies)</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Visual Template</span>
                    <select
                      className="flex h-10 w-full rounded-xl px-3 py-2 text-xs font-medium"
                      value={form.template}
                      onChange={(e) => update("template", e.target.value as LrFormData["template"])}
                    >
                      <option value="classic">Classic Indian Bilty (Ink-Saver)</option>
                      <option value="modern">Modern Corporate Navy</option>
                    </select>
                  </label>

                  <div>
                    <label htmlFor="lr-copy-label" className="mb-1 block text-xs font-semibold text-slate-200">Copy Label</label>
                    {form.printLayout === "single" ? (
                      <select
                        id="lr-copy-label"
                        className="flex h-10 w-full rounded-xl px-3 py-2 text-xs font-medium"
                        value={form.copyLabel}
                        onChange={(e) => update("copyLabel", e.target.value)}
                      >
                        <option>Original - Consignor Copy</option>
                        <option>Duplicate - Consignee Copy</option>
                        <option>Triplicate - Driver / POD Copy</option>
                        <option>Quadruplicate - Office Copy</option>
                      </select>
                    ) : (
                      <div className="hw-well flex h-10 items-center rounded-xl px-3 text-[11px] font-medium text-slate-200">
                        {form.printLayout === "three-copy"
                          ? "Auto: 3 full A4 copies"
                          : "Auto: 2 half-A4 copies"}
                      </div>
                    )}
                  </div>
                </div>

                {/* Simple Browser-Local Company Logo Upload Row */}
                <div className="hw-well rounded-xl p-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="hw-paper-stage flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-slate-500 bg-white p-1.5">
                      {form.logoDataUrl ? (
                        <img
                          src={form.logoDataUrl}
                          alt="Company logo preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <ImagePlus size={20} className="text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <p className="text-xs font-bold text-slate-100">
                          Company Logo (Browser-Local Only)
                        </p>
                        <p className="text-[11px] text-slate-300">
                          PNG/JPG resized locally, stays on your device.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="hw-key inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold text-slate-100">
                          <Upload size={13} className="text-slate-300" />
                          {form.logoDataUrl ? "Replace Logo" : "Upload Logo"}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={handleLogoUpload}
                          />
                        </label>
                        {form.logoDataUrl && (
                          <button
                            type="button"
                            onClick={() => update("logoDataUrl", "")}
                            className="hw-key inline-flex min-h-[34px] items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-rose-300"
                          >
                            <X size={13} /> Clear
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ROW 1 FULL-WIDTH ROUTE BAR + ROW 2 CONSIGNOR & CONSIGNEE SIDE BY SIDE */}
        {activeTab === "parties" && (
          <div className="space-y-4">
            {savedParties.length > 0 && (
              <div className="hw-well rounded-2xl p-3.5">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  Saved Local Parties (Click to Fill)
                </p>
                <div className="flex flex-wrap gap-2">
                  {savedParties.map((p) => (
                    <div
                      key={p.name}
                      className="hw-module inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px]"
                    >
                      <span className="font-semibold text-slate-100">{p.name}</span>
                      <button
                        type="button"
                        onClick={() => applySavedParty("consignor", p)}
                        className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-slate-100 hover:bg-white/20"
                      >
                        From
                      </button>
                      <button
                        type="button"
                        onClick={() => applySavedParty("consignee", p)}
                        className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-slate-100 hover:bg-white/20"
                      >
                        To
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove saved party ${p.name}`}
                        onClick={() => setSavedParties((prev) => prev.filter((item) => item.name !== p.name))}
                        className="rounded-md p-0.5 text-slate-400 hover:bg-rose-500/20 hover:text-rose-200"
                      >
                        <X size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Row 1: Full-Width Route & Delivery Strip */}
            <div className="hw-module rounded-2xl p-4 sm:p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-100">
                Route &amp; Delivery Terms
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">From City (Origin)</span>
                  <Input value={form.fromCity} onChange={(e) => update("fromCity", e.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">To City (Destination)</span>
                  <Input value={form.toCity} onChange={(e) => update("toCity", e.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Delivery Type</span>
                  <select
                    className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                    value={form.deliveryType}
                    onChange={(e) =>
                      update("deliveryType", e.target.value as LrFormData["deliveryType"])
                    }
                  >
                    <option>Door Delivery</option>
                    <option>Godown Delivery</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Billing / RCM Party</span>
                  <select
                    className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                    value={form.billingParty}
                    onChange={(e) =>
                      update("billingParty", e.target.value as LrFormData["billingParty"])
                    }
                  >
                    <option>Consignee</option>
                    <option>Consignor</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Row 2: Wide 2-Column Consignor & Consignee */}
            <div className="grid items-stretch gap-4 lg:grid-cols-2">
              {/* Consignor */}
              <div className="hw-module space-y-3 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
                    Consignor (Sender)
                  </span>
                  <button
                    type="button"
                    onClick={() => saveCurrentParty("consignor")}
                    className="hw-key inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-1 text-[11px] font-semibold text-slate-100 hover:text-white"
                  >
                    <BookmarkPlus size={12} className="text-slate-300" /> Save Locally
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Name</span>
                    <Input
                      placeholder="Consignor Name"
                      value={form.consignorName}
                      onChange={(e) => update("consignorName", e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">GSTIN (15 chars)</span>
                    <Input
                      placeholder="Consignor GSTIN"
                      maxLength={15}
                      className="font-mono uppercase"
                      value={form.consignorGstin}
                      onChange={(e) => update("consignorGstin", e.target.value.toUpperCase())}
                    />
                    {invalidConsignorGstin && (
                      <span className="mt-0.5 block text-[10px] text-rose-300">Check 15-char GSTIN format &amp; valid state code</span>
                    )}
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Address</span>
                    <Input
                      placeholder="Consignor Address"
                      value={form.consignorAddress}
                      onChange={(e) => update("consignorAddress", e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Phone</span>
                    <Input
                      type="tel"
                      placeholder="Consignor Phone"
                      value={form.consignorPhone}
                      onChange={(e) => update("consignorPhone", e.target.value)}
                    />
                  </label>
                </div>
              </div>

              {/* Consignee */}
              <div className="hw-module space-y-3 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
                    Consignee (Receiver)
                  </span>
                  <button
                    type="button"
                    onClick={() => saveCurrentParty("consignee")}
                    className="hw-key inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-1 text-[11px] font-semibold text-slate-100 hover:text-white"
                  >
                    <BookmarkPlus size={12} className="text-slate-300" /> Save Locally
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Name</span>
                    <Input
                      placeholder="Consignee Name"
                      value={form.consigneeName}
                      onChange={(e) => update("consigneeName", e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">GSTIN (15 chars)</span>
                    <Input
                      placeholder="Consignee GSTIN"
                      maxLength={15}
                      className="font-mono uppercase"
                      value={form.consigneeGstin}
                      onChange={(e) => update("consigneeGstin", e.target.value.toUpperCase())}
                    />
                    {invalidConsigneeGstin && (
                      <span className="mt-0.5 block text-[10px] text-rose-300">Check 15-char GSTIN format &amp; valid state code</span>
                    )}
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Address</span>
                    <Input
                      placeholder="Consignee Address"
                      value={form.consigneeAddress}
                      onChange={(e) => update("consigneeAddress", e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold text-slate-200">Phone</span>
                    <Input
                      type="tel"
                      placeholder="Consignee Phone"
                      value={form.consigneePhone}
                      onChange={(e) => update("consigneePhone", e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ROW 1 VEHICLE & INVOICE (2-COL) + ROW 2 FULL-WIDTH CARGO LINES */}
        {activeTab === "cargo" && (
          <div className="space-y-4">
            <div className="grid items-stretch gap-4 lg:grid-cols-2">
              <div className="hw-module grid content-start gap-3 rounded-2xl p-4 sm:grid-cols-2 sm:p-5">
                <p className="border-b border-slate-700/80 pb-2 text-xs font-bold uppercase tracking-wider text-slate-100 sm:col-span-2">
                  Vehicle &amp; Driver
                </p>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Truck Reg. Number</span>
                  <Input
                    className="font-mono uppercase"
                    value={form.truckNumber}
                    onChange={(e) => update("truckNumber", e.target.value.toUpperCase())}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Vehicle Type</span>
                  <Input
                    list="lr-vehicle-types"
                    placeholder="Select or type e.g. 32ft MXL"
                    value={form.vehicleType}
                    onChange={(e) => update("vehicleType", e.target.value)}
                  />
                  <datalist id="lr-vehicle-types">
                    {lrVehicleTypeSuggestions.map((vt) => (
                      <option key={vt} value={vt} />
                    ))}
                  </datalist>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Driver Name</span>
                  <Input value={form.driverName} onChange={(e) => update("driverName", e.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Driver Mobile</span>
                  <Input type="tel" value={form.driverPhone} onChange={(e) => update("driverPhone", e.target.value)} />
                </label>
              </div>

              <div className="hw-module grid content-start gap-3 rounded-2xl p-4 sm:grid-cols-2 sm:p-5">
                <p className="border-b border-slate-700/80 pb-2 text-xs font-bold uppercase tracking-wider text-slate-100 sm:col-span-2">
                  Invoice &amp; e-Way Bill Refs
                </p>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Party Invoice No.</span>
                  <Input value={form.invoiceNo} onChange={(e) => update("invoiceNo", e.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Invoice Date</span>
                  <Input
                    type="date"
                    value={form.invoiceDate}
                    onChange={(e) => update("invoiceDate", e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">Declared Value (₹)</span>
                  <Input
                    type="number"
                    min={0}
                    value={form.declaredValue}
                    onChange={(e) => update("declaredValue", e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-200">
                    <span>e-Way Bill No.</span>
                    {invalidEwb && (
                      <span className="text-[10px] text-rose-300">12 digits</span>
                    )}
                  </span>
                  <Input
                    maxLength={12}
                    inputMode="numeric"
                    className="font-mono"
                    value={form.ewayBillNo}
                    onChange={(e) => update("ewayBillNo", e.target.value.replace(/\D/g, ""))}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">
                    e-Way Bill Expiry Date (Optional)
                  </span>
                  <Input
                    type="date"
                    value={form.ewayBillExpiry}
                    onChange={(e) => update("ewayBillExpiry", e.target.value)}
                  />
                </label>
                {missingEwbForValue && (
                  <p className="sm:col-span-2 rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-[11px] font-medium text-amber-200">
                    Declared value is ₹50,000 or above: an e-Way Bill (12 digits) is mandatory for interstate movement under CGST Rule 138.
                  </p>
                )}
                {ewbExpiryBeforeLr && (
                  <p className="sm:col-span-2 rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-medium text-rose-200">
                    e-Way Bill expiry date ({form.ewayBillExpiry}) is earlier than the LR date ({form.lrDate}).
                  </p>
                )}
              </div>
            </div>

            {/* Full-Width Multi-Line Cargo Rows */}
            <div className="hw-module space-y-3 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-100 tabular-nums">
                  Cargo Items ({form.cargoItems.length}/5)
                </span>
                <div className="flex items-center gap-2">
                  <select
                    className="h-9 rounded-xl px-2.5 text-xs font-semibold"
                    value={form.weightUnit}
                    onChange={(e) => update("weightUnit", e.target.value as "MT" | "kg")}
                  >
                    <option value="MT">Weight in MT</option>
                    <option value="kg">Weight in kg</option>
                  </select>
                  <button
                    type="button"
                    disabled={form.cargoItems.length >= 5}
                    onClick={addCargoRow}
                    className="hw-key-tone-orange inline-flex min-h-[36px] items-center whitespace-nowrap rounded-xl px-3.5 py-1 text-xs font-bold text-white disabled:opacity-50"
                  >
                    <Plus size={13} className="mr-1" /> Add Item
                  </button>
                </div>
              </div>

              {form.cargoItems.map((row, idx) => (
                <div
                  key={row.id}
                  className="hw-well grid gap-2.5 rounded-xl p-3 sm:grid-cols-12"
                >
                  <label className="block sm:col-span-1">
                    <span className="text-[11px] font-semibold text-slate-200">Pkgs</span>
                    <Input
                      type="number"
                      min={0}
                      className="mt-0.5 h-9 text-xs"
                      value={row.packages}
                      onChange={(e) => updateCargoRow(row.id, "packages", e.target.value)}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-[11px] font-semibold text-slate-200">Packing</span>
                    <select
                      className="mt-0.5 flex h-9 w-full rounded-lg px-2 text-xs"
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
                  </label>
                  <label className="block sm:col-span-5">
                    <span className="text-[11px] font-semibold text-slate-200">
                      Item #{idx + 1} Description &amp; Marks
                    </span>
                    <Input
                      className="mt-0.5 h-9 text-xs"
                      value={row.description}
                      onChange={(e) => updateCargoRow(row.id, "description", e.target.value)}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-[11px] font-semibold text-slate-200">
                      Actual ({form.weightUnit})
                    </span>
                    <Input
                      type="number"
                      min={0}
                      step="any"
                      className="mt-0.5 h-9 text-xs"
                      value={row.actualWeight}
                      onChange={(e) => updateCargoRow(row.id, "actualWeight", e.target.value)}
                    />
                  </label>
                  <div className="flex items-end gap-1.5 sm:col-span-2">
                    <label className="block flex-1">
                      <span className="text-[11px] font-semibold text-slate-200">
                        Charged ({form.weightUnit})
                      </span>
                      <Input
                        type="number"
                        min={0}
                        step="any"
                        className="mt-0.5 h-9 text-xs"
                        value={row.chargedWeight}
                        onChange={(e) => updateCargoRow(row.id, "chargedWeight", e.target.value)}
                      />
                    </label>
                    {form.cargoItems.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove item ${idx + 1}`}
                        className="hw-key flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-rose-300"
                        onClick={() => removeCargoRow(row.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {chargedBelowActual && (
                <p className="rounded-lg bg-amber-500/15 px-3 py-1.5 text-[11px] font-medium text-amber-200">
                  Note: Charged weight is lower than actual weight on one or more cargo rows. Verify billed weight before dispatch.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SPACIOUS 2-PANEL FREIGHT, GST & INSURANCE */}
        {activeTab === "freight" && (
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Panel 1: Freight & Charges */}
            <div className="hw-module grid content-start gap-3 rounded-2xl p-4 sm:grid-cols-2 sm:p-5 lg:col-span-5">
              <p className="border-b border-slate-700/80 pb-2 text-xs font-bold uppercase tracking-wider text-slate-100 sm:col-span-2">
                Freight &amp; Charges
              </p>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Freight Basis</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                  value={form.freightBasis}
                  onChange={(e) =>
                    update("freightBasis", e.target.value as LrFormData["freightBasis"])
                  }
                >
                  <option>TBB (To Be Billed)</option>
                  <option>To Pay</option>
                  <option>Paid</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Basic Freight (₹)</span>
                <Input
                  type="number"
                  min={0}
                  value={form.basicFreight}
                  onChange={(e) => update("basicFreight", e.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Loading / Hamali (₹)</span>
                <Input
                  type="number"
                  min={0}
                  value={form.loadingCharges}
                  onChange={(e) => update("loadingCharges", e.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Unloading (₹)</span>
                <Input
                  type="number"
                  min={0}
                  value={form.unloadingCharges}
                  onChange={(e) => update("unloadingCharges", e.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Bilty Charges (₹)</span>
                <Input
                  type="number"
                  min={0}
                  value={form.biltyCharges}
                  onChange={(e) => update("biltyCharges", e.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-200">Other / Detention (₹)</span>
                <Input
                  type="number"
                  min={0}
                  value={form.otherCharges}
                  onChange={(e) => update("otherCharges", e.target.value)}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1 block text-xs font-semibold text-slate-200">
                  Advance Paid to Driver (₹)
                  {form.freightBasis === "Paid" && (
                    <span className="ml-1.5 font-normal text-slate-400">(N/A when Paid)</span>
                  )}
                </span>
                <Input
                  type="number"
                  min={0}
                  disabled={form.freightBasis === "Paid"}
                  value={form.advancePaid}
                  onChange={(e) => update("advancePaid", e.target.value)}
                />
              </label>
              {advanceExceedsTotal && (
                <p className="sm:col-span-2 rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-[11px] font-medium text-amber-200">
                  Advance paid (₹{liveMetrics.advance.toLocaleString("en-IN")}) exceeds Grand Total (₹{liveMetrics.gst.grandTotal.toLocaleString("en-IN")}). Balance is capped at ₹0.
                </p>
              )}
            </div>

            {/* Panel 2: GST Regime, Live Balance OLED & Risk/Insurance */}
            <div className="hw-module flex flex-col justify-between gap-4 rounded-2xl p-4 sm:p-5 lg:col-span-7">
              <div className="space-y-3.5">
                <p className="border-b border-slate-700/80 pb-2 text-xs font-bold uppercase tracking-wider text-slate-100">
                  GST Regime (SAC 996511), Risk &amp; Insurance
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Tax Mode</span>
                    <select
                      className="flex h-10 w-full rounded-xl px-3 py-2 text-xs font-medium"
                      value={form.gstMode}
                      onChange={(e) => update("gstMode", e.target.value as LrGstMode)}
                    >
                      <option value="rcm_5">5% RCM - Party Pays GST</option>
                      <option value="fcm_5">5% Forward Charge (No ITC)</option>
                      <option value="fcm_18">18% Forward Charge (Full ITC)</option>
                      <option value="exempt">Exempt / Unregistered GTA</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-200">Risk / Liability</span>
                    <select
                      className="flex h-10 w-full rounded-xl px-3 py-2 text-xs font-medium"
                      value={form.riskMode}
                      onChange={(e) => update("riskMode", e.target.value as LrFormData["riskMode"])}
                    >
                      <option>At Owner's Risk</option>
                      <option>At Carrier's Risk</option>
                    </select>
                  </label>
                </div>

                {rcmUnregisteredParty && (
                  <p className="rounded-lg bg-amber-500/15 px-3 py-2 text-[11px] font-medium text-amber-200">
                    RCM Entry 21A Notice: {form.billingParty} GSTIN is blank. Under Notification 13/2017-CT(R), 5% RCM applies only to specified recipients (factory, society, company, partnership firm, or GST-registered person).
                  </p>
                )}

                {(form.gstMode === "fcm_5" || form.gstMode === "fcm_18") && (
                  <div>
                    <p className="mb-1 block text-xs font-semibold text-slate-200">
                      {transporterState && billingState
                        ? "Tax Split (Auto from GSTIN State Code)"
                        : "Tax Split (Manual - enter both GSTINs to auto-detect)"}
                    </p>
                    <div className="hw-well grid grid-cols-2 gap-1.5 rounded-xl p-1">
                      <button
                        type="button"
                        aria-pressed={form.supplyType === "intra"}
                        onClick={() => update("supplyType", "intra")}
                        className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          form.supplyType === "intra" ? "hw-key-navy text-white" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        CGST + SGST
                      </button>
                      <button
                        type="button"
                        aria-pressed={form.supplyType === "inter"}
                        onClick={() => update("supplyType", "inter")}
                        className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          form.supplyType === "inter" ? "hw-key-navy text-white" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        IGST
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="hw-well flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.hideFreightOnPrint}
                      onChange={(e) => update("hideFreightOnPrint", e.target.checked)}
                      className="h-4 w-4 accent-slate-400"
                    />
                    Hide Freight ₹ on Print
                  </label>

                  <label className="hw-well flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.insured}
                      onChange={(e) => update("insured", e.target.checked)}
                      className="h-4 w-4 accent-slate-400"
                    />
                    Transit Insurance Covered
                  </label>
                </div>

                {form.insured && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <Input
                      aria-label="Insurer Name"
                      placeholder="Insurer Name"
                      value={form.insurerName}
                      onChange={(e) => update("insurerName", e.target.value)}
                    />
                    <Input
                      aria-label="Policy Number"
                      placeholder="Policy Number"
                      value={form.policyNo}
                      onChange={(e) => update("policyNo", e.target.value)}
                    />
                  </div>
                )}

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-200">
                    Special Remarks (Optional)
                  </span>
                  <Input
                    placeholder="e.g. Deliver only against original consignee stamp"
                    value={form.remarks}
                    onChange={(e) => update("remarks", e.target.value)}
                  />
                </label>
              </div>

              <div className="hw-lcd-panel grid grid-cols-3 gap-3 rounded-xl p-3.5 text-xs tabular-nums text-white">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Subtotal</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-white">
                    ₹{liveMetrics.subtotal.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    {form.gstMode === "rcm_5"
                      ? "Tax (5% RCM)"
                      : `Tax (${liveMetrics.gst.ratePct}%)`}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-white">
                    {form.gstMode === "rcm_5"
                      ? "₹0 (RCM)"
                      : `₹${liveMetrics.displayTax.toLocaleString("en-IN")}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Balance</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-white">
                    ₹{Math.round(liveMetrics.balance).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Wizard Prev / Next Step Bar */}
        <div className="hw-well flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
          <button
            type="button"
            disabled={activeTabIndex <= 0}
            onClick={() => setActiveTab(tabs[activeTabIndex - 1].id)}
            className="hw-key inline-flex min-h-[40px] items-center whitespace-nowrap rounded-xl px-4 py-1.5 text-xs font-semibold text-slate-100 disabled:opacity-40"
          >
            <ArrowLeft size={13} className="mr-1.5" /> Previous
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-slate-300 tabular-nums">
              Step {activeTabIndex + 1} of {tabs.length}
            </span>
          </div>

          {activeTabIndex < tabs.length - 1 ? (
            <button
              type="button"
              onClick={() => setActiveTab(tabs[activeTabIndex + 1].id)}
              className="hw-key-tone-orange inline-flex min-h-[40px] items-center whitespace-nowrap rounded-xl px-4 py-1.5 text-xs font-bold text-white"
            >
              Next: {tabs[activeTabIndex + 1].shortLabel} <ArrowRight size={13} className="ml-1.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => scrollToSection("lr-print-sheet")}
              className="hw-key-tone-orange inline-flex min-h-[40px] items-center whitespace-nowrap rounded-xl px-4 py-1.5 text-xs font-bold text-white"
            >
              Preview &amp; Download <ArrowDown size={13} className="ml-1.5" />
            </button>
          )}
        </div>
      </section>

      {/* SECTION 2 (BELOW DETAILS): LIVE PRINTABLE A4 PREVIEW */}
      <div id="lr-print-sheet" className="mt-8 space-y-3 print:mt-0 print:space-y-0">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-100">
              Live A4 Document Preview
            </h2>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-semibold text-slate-200">
              {form.printLayout === "three-copy"
                ? "3-Page Set (Consignor + Consignee + Driver/POD)"
                : form.printLayout === "two-up"
                  ? "2-Up Half-A4 Sheet"
                  : form.copyLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Template Toggle right above the document image */}
            <div className="hw-well grid grid-cols-2 gap-1 rounded-xl p-1">
              <button
                type="button"
                onClick={() => update("template", "classic")}
                className={`min-h-[32px] whitespace-nowrap rounded-lg px-2.5 text-[11px] font-bold transition-all ${
                  form.template === "classic"
                    ? "hw-key-tone-orange text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Classic Ink-Saver
              </button>
              <button
                type="button"
                onClick={() => update("template", "modern")}
                className={`min-h-[32px] whitespace-nowrap rounded-lg px-2.5 text-[11px] font-bold transition-all ${
                  form.template === "modern"
                    ? "hw-key-navy text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Modern Navy
              </button>
            </div>

            {form.printLayout === "three-copy" && (
              <div className="hw-well grid grid-cols-3 gap-1 rounded-xl p-1">
                {THREE_COPY_BADGES.map((badge, i) => (
                  <button
                    key={badge}
                    type="button"
                    onClick={() => setPreviewCopyIndex(i as 0 | 1 | 2)}
                    className={`min-h-[32px] whitespace-nowrap rounded-lg px-2 text-[11px] font-bold transition-all ${
                      previewCopyIndex === i
                        ? "hw-key text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Copy {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hw-well rounded-2xl p-2.5 sm:p-4 lg:p-6 print:rounded-none print:border-0 print:bg-white print:p-0">
          <div className="mx-auto max-w-[840px] print:max-w-none">
            {form.printLayout === "single" && (
              <LrDocumentSheet form={form} copyBadge={form.copyLabel} />
            )}

            {form.printLayout === "two-up" && (
              <div className="space-y-3">
                <LrDocumentSheet form={form} copyBadge="Original - Consignor Copy" compact />
                <div className="flex items-center gap-2 py-0.5 text-[10px] text-slate-300 print:text-slate-600">
                  <Scissors size={12} />
                  <div className="flex-1 border-t border-dashed border-slate-500/70" />
                  <span>Cut Along Dotted Line</span>
                  <div className="flex-1 border-t border-dashed border-slate-500/70" />
                </div>
                <LrDocumentSheet form={form} copyBadge="Triplicate - Driver / POD Copy" compact />
              </div>
            )}

            {form.printLayout === "three-copy" && (
              <>
                <div className="space-y-4 print:space-y-0">
                  <div className={`lr-page-break ${previewCopyIndex === 0 ? "block" : "hidden print:block"}`}>
                    <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[0]} />
                  </div>
                  <div className={`lr-page-break ${previewCopyIndex === 1 ? "block" : "hidden print:block"}`}>
                    <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[1]} />
                  </div>
                  <div className={`lr-page-break ${previewCopyIndex === 2 ? "block" : "hidden print:block"}`}>
                    <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[2]} />
                  </div>
                </div>
                <p className="hw-module mt-4 rounded-xl p-3 text-xs text-slate-300 print:hidden">
                  <strong className="text-white">3-Copy Set Active:</strong> Use the Copy 1 / Copy 2 / Copy 3 buttons above to inspect each sheet. Exporting PDF or Printing outputs all 3 full-page A4 copies (including the POD box).
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 3 (BELOW DETAILS BOX): EXPORT & DOWNLOAD CTAs (PDF, PNG & PRINT) */}
      <section
        id="lr-export-ctas"
        aria-label="Download LR PDF or PNG"
        className="mt-6 print:hidden"
      >
        <div className="hw-module rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div>
              <h3 className="font-heading text-base font-bold text-slate-100">
                Download &amp; Print Ready LR / Bilty
              </h3>
              <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                {form.lrNumber || "LR"}
                <span aria-hidden="true"> · </span>
                {form.fromCity || "Origin"} → {form.toCity || "Destination"}
                <span aria-hidden="true"> · </span>
                {form.printLayout === "three-copy"
                  ? "3-Copy Set (3 A4 Pages)"
                  : form.printLayout === "two-up"
                    ? "2-Up Half-A4"
                    : form.copyLabel}
              </p>
            </div>
            <p className="font-mono text-[11px] font-semibold text-slate-300">
              {filenameBase}.pdf / .png
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-[1.35fr_1.1fr_0.9fr]">
            <button
              type="button"
              disabled={exportingMode !== null}
              onClick={() => handleDirectExport("pdf")}
              className="hw-key-tone-orange flex min-h-[56px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl px-5 py-3 text-left text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {exportingMode === "pdf" ? (
                <Loader2 size={18} className="shrink-0 animate-spin" />
              ) : (
                <Download size={18} className="shrink-0" />
              )}
              <span className="flex flex-col">
                <span className="text-sm font-bold leading-tight">
                  {exportingMode === "pdf"
                    ? "Generating PDF..."
                    : form.printLayout === "three-copy"
                      ? "Download 3-Copy PDF"
                      : form.printLayout === "two-up"
                        ? "Download 2-Up PDF"
                        : "Download PDF"}
                </span>
                <span className="text-[11px] font-medium text-slate-200">
                  A4 Print-Ready Consignment Note
                </span>
              </span>
            </button>

            <button
              type="button"
              disabled={exportingMode !== null}
              onClick={() => handleDirectExport("png")}
              className="hw-key-navy flex min-h-[56px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl px-5 py-3 text-left text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {exportingMode === "png" ? (
                <Loader2 size={18} className="shrink-0 animate-spin" />
              ) : (
                <ImageDown size={18} className="shrink-0" />
              )}
              <span className="flex flex-col">
                <span className="text-sm font-bold leading-tight">
                  {exportingMode === "png"
                    ? "Saving PNG..."
                    : form.printLayout === "three-copy"
                      ? `Download Copy ${previewCopyIndex + 1} PNG`
                      : "Download PNG Image"}
                </span>
                <span className="text-[11px] font-medium text-slate-200">
                  2.5x HD WhatsApp &amp; Email Ready
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="hw-key flex min-h-[56px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-4 py-3 text-left text-slate-100 transition-transform hover:-translate-y-0.5"
            >
              <Printer size={18} className="shrink-0 text-slate-300" />
              <span className="flex flex-col">
                <span className="text-sm font-bold leading-tight">Print Directly</span>
                <span className="text-[11px] font-medium text-slate-300">
                  Laser / Thermal / PDF
                </span>
              </span>
            </button>
          </div>

          {exportSuccess && (
            <p className="hw-meter-emerald mt-3 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-emerald-200">
              <CheckCircle2 size={15} className="shrink-0 text-emerald-300" />
              {exportSuccess}
            </p>
          )}
          {exportError && (
            <p className="hw-meter-rose mt-3 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs text-rose-200">
              <AlertCircle size={15} className="shrink-0 text-rose-300" />
              {exportError}
            </p>
          )}
        </div>
      </section>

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
                <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[0]} />
              </div>
              <div data-lr-export-page className="bg-white">
                <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[1]} />
              </div>
              <div data-lr-export-page className="bg-white">
                <LrDocumentSheet form={form} copyBadge={THREE_COPY_BADGES[2]} />
              </div>
            </>
          )}
        </div>
      )}
    </ToolPageLayout>
  );
}
