import { useState } from "react";
import { Printer, RotateCcw } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";
import { paths } from "@/lib/site-paths";

const defaultState = {
  transporterName: "SHREE GANESH ROADLINES",
  transporterAddress: "Transport Nagar, Nagpur, Maharashtra 440026",
  transporterPhone: "+91-98XXX-XXXXX",
  transporterGstin: "27AAAAA0000A1Z5",
  lrNumber: "LR-2026-0104",
  lrDate: new Date().toISOString().slice(0, 10),
  copyType: "Consignor Copy",
  consignorName: "Vidarbha Steel Rolling Mills Pvt Ltd",
  consignorGstin: "27BBBBB1111B1Z2",
  consigneeName: "Chakan Auto Components Ltd",
  consigneeGstin: "27CCCCC2222C1Z9",
  fromCity: "Nagpur, MH",
  toCity: "Pune (Chakan), MH",
  truckNumber: "MH-27-BX-4821",
  packages: "4",
  cargoDesc: "HR Steel Coils (Tarpaulin Covered)",
  actualWeight: "24.5 MT",
  chargedWeight: "25.0 MT",
  invoiceNo: "INV/26-27/0892",
  declaredValue: "1850000",
  ewayBillNo: "271009845120",
  freightBasis: "TBB (To Be Billed)",
  basicFreight: "52000",
  loadingCharges: "1500",
  otherCharges: "0",
  gstMode: "5% RCM — Consignee / Recipient Pays GST",
  riskMode: "At Owner's Risk",
};

export default function LrBiltyGenerator() {
  const [form, setForm] = useState(defaultState);

  const basic = Number(form.basicFreight) || 0;
  const loading = Number(form.loadingCharges) || 0;
  const other = Number(form.otherCharges) || 0;
  const subtotal = basic + loading + other;
  const gstPct = form.gstMode.startsWith("18%") ? 18 : form.gstMode.startsWith("5% Forward") ? 5 : 0;
  const gstAmount = (subtotal * gstPct) / 100;
  const grandTotal = subtotal + gstAmount;

  const update = (key: keyof typeof defaultState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handlePrint = () => {
    trackEvent("tool_pdf_download", { tool_slug: "lr-bilty-generator" });
    window.print();
  };

  return (
    <ToolPageLayout
      slug="lr-bilty-generator"
      name="Free Online LR / Bilty PDF Maker"
      seoTitle="Free Online LR / Bilty Maker PDF India (No Login) | ZAFTYS"
      seoDescription="Create and print GST-ready Lorry Receipt (LR / Bilty / GR) PDFs online for free without login. Consignor, Consignee & Driver copies with RCM/FCM toggle."
      h1="Free Online LR / Bilty PDF Generator (India)"
      subtitle="Fill in your consignor, consignee, truck number, weight, and GST RCM/FCM option to preview and print a clean GST Rule 54 Lorry Receipt (LR / Bilty / GR) PDF instantly—zero login, 100% browser-local."
      conversionText="Want your own company logo, automatic branch LR number series, party ledger & 1-click GST invoicing? Run Print Studio inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore Print Studio"
      conversionCtaTo={paths.documents}
      guideSections={[
        {
          heading: "What Makes a Lorry Receipt (LR / Bilty) Valid Under GST Rule 54?",
          paragraphs: [
            "In India, a Goods Transport Agency (GTA) must issue a serially numbered Consignment Note—commonly called a Lorry Receipt (LR), Bilty, Builty, or Goods Receipt (GR)—under CGST Rule 54(3). Without a compliant consignment note, corporate shippers risk losing Input Tax Credit (ITC) or facing RCM audit objections.",
            "Every compliant Indian LR must clearly state: (1) serial LR number and date, (2) transporter name, address, and GSTIN (if registered), (3) consignor and consignee names and GSTINs, (4) truck registration number, (5) gross/charged weight and package count, (6) origin and destination, (7) person liable to pay GST (5% RCM vs 5%/18% Forward Charge under HSN 996511), and (8) freight basis (Paid, To-Pay, or TBB).",
          ],
        },
        {
          heading: "Worked Indian Example: Nagpur to Pune Steel Dispatch",
          paragraphs: [
            "Suppose a transporter dispatches 24.5 MT of HR Steel Coils from Nagpur to Pune (Chakan) on truck MH-27-BX-4821 at ₹52,000 basic freight plus ₹1,500 loading/hamali (₹53,500 subtotal). If the GTA operates under 5% Reverse Charge Mechanism (RCM), ₹0 GST is added on the LR face and the consignee/consignor pays 5% GST (₹2,675) directly to the government.",
            "If the GTA has elected 18% Forward Charge with ITC, 18% GST (₹9,630) is shown on the freight bill for a ₹63,130 gross total, and the shipper claims full 18% ITC in GSTR-2B. Printing 3 clean copies (Consignor, Consignee, and Driver/POD copy) prevents the 45-day billing lag caused by illegible handwritten biltys.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is my party or GSTIN data saved on ZAFTYS servers?",
          answer:
            "No. This free LR / Bilty generator runs 100% locally in your browser. Nothing you type is uploaded or stored on our servers.",
        },
        {
          question: "How do I save the generated LR / Bilty as a PDF?",
          answer:
            "Click 'Print / Save as PDF', then choose 'Save as PDF' as your printer destination in Chrome, Edge, or Safari (A4 portrait).",
        },
        {
          question: "Can I print Consignor, Consignee, and Driver copies?",
          answer:
            "Yes. Toggle the Copy Label dropdown between Consignor Copy, Consignee Copy, Driver Copy, and Office Copy before printing.",
        },
        {
          question: "How do I automate LR numbering and link biltys to party invoices?",
          answer:
            "Print Studio inside ZAFTYS TMS (₹2,999/mo for 5 seats) stores your party master, auto-generates branch LR series, attaches ePODs, and converts LRs to GST freight bills in one click.",
        },
      ]}
      relatedLinks={[
        { label: "Documents & Print Studio in ZAFTYS TMS", to: paths.documents, kind: "Platform" },
        { label: "GTA GST 2026: 5% RCM vs 18% Forward Charge Guide", to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide", kind: "Guide" },
        { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy">1. Enter LR / Bilty Details</h2>
            <Button variant="ghost" size="sm" onClick={() => setForm(defaultState)}>
              <RotateCcw size={14} className="mr-1.5" /> Reset Sample
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Transport Company Name</label>
              <Input value={form.transporterName} onChange={(e) => update("transporterName", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Transporter GSTIN</label>
              <Input value={form.transporterGstin} onChange={(e) => update("transporterGstin", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-navy">Office Address & Phone</label>
              <Input value={form.transporterAddress} onChange={(e) => update("transporterAddress", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">LR / Bilty Number</label>
              <Input value={form.lrNumber} onChange={(e) => update("lrNumber", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Date</label>
              <Input type="date" value={form.lrDate} onChange={(e) => update("lrDate", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Copy Type</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.copyType}
                onChange={(e) => update("copyType", e.target.value)}
              >
                <option>Consignor Copy</option>
                <option>Consignee Copy</option>
                <option>Driver / POD Copy</option>
                <option>Office Copy</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Truck Number</label>
              <Input value={form.truckNumber} onChange={(e) => update("truckNumber", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Consignor Name</label>
              <Input value={form.consignorName} onChange={(e) => update("consignorName", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Consignee Name</label>
              <Input value={form.consigneeName} onChange={(e) => update("consigneeName", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">From City</label>
              <Input value={form.fromCity} onChange={(e) => update("fromCity", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">To City</label>
              <Input value={form.toCity} onChange={(e) => update("toCity", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-navy">Cargo Description</label>
              <Input value={form.cargoDesc} onChange={(e) => update("cargoDesc", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Packages / Weight</label>
              <Input value={form.actualWeight} onChange={(e) => update("actualWeight", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">e-Way Bill No.</label>
              <Input value={form.ewayBillNo} onChange={(e) => update("ewayBillNo", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Basic Freight (₹)</label>
              <Input type="number" value={form.basicFreight} onChange={(e) => update("basicFreight", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Loading / Other (₹)</label>
              <Input type="number" value={form.loadingCharges} onChange={(e) => update("loadingCharges", e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Freight Basis</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.freightBasis}
                onChange={(e) => update("freightBasis", e.target.value)}
              >
                <option>TBB (To Be Billed)</option>
                <option>To Pay</option>
                <option>Paid</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">GST Mode (HSN 996511)</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.gstMode}
                onChange={(e) => update("gstMode", e.target.value)}
              >
                <option>5% RCM — Consignee / Recipient Pays GST</option>
                <option>18% Forward Charge — GTA Pays GST (With ITC)</option>
                <option>5% Forward Charge — GTA Pays GST (No ITC)</option>
                <option>Exempt / Unregistered</option>
              </select>
            </div>
          </div>

          <Button variant="accent" size="lg" className="w-full font-semibold" onClick={handlePrint}>
            <Printer size={16} className="mr-2" /> Print / Save Printable LR PDF
          </Button>
        </div>

        {/* Live Printable A4 Preview */}
        <div className="rounded-xl border-2 border-navy/20 bg-white p-5 text-xs text-navy shadow-inner print:border-0 print:shadow-none">
          <div className="flex items-start justify-between border-b-2 border-navy pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                CONSIGNMENT NOTE / LORRY RECEIPT (BILTY)
              </p>
              <h3 className="mt-0.5 font-heading text-lg font-bold uppercase text-navy">
                {form.transporterName || "TRANSPORT COMPANY"}
              </h3>
              <p className="text-[11px] text-navy/75">{form.transporterAddress}</p>
              <p className="text-[11px] font-medium">GSTIN: {form.transporterGstin || "N/A"}</p>
            </div>
            <div className="text-right">
              <span className="inline-block rounded bg-navy px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                {form.copyType}
              </span>
              <p className="mt-2 font-bold">LR No: {form.lrNumber}</p>
              <p>Date: {form.lrDate}</p>
              <p className="font-semibold">Truck: {form.truckNumber}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 border-b border-border pb-3">
            <div className="rounded bg-slate-50 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Consignor</p>
              <p className="mt-0.5 font-semibold">{form.consignorName}</p>
              <p className="text-[11px] text-navy/70">From: {form.fromCity}</p>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Consignee</p>
              <p className="mt-0.5 font-semibold">{form.consigneeName}</p>
              <p className="text-[11px] text-navy/70">To: {form.toCity}</p>
            </div>
          </div>

          <table className="mt-3 w-full border-collapse border border-border text-[11px]">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="border border-border p-1.5">Pkgs</th>
                <th className="border border-border p-1.5">Description of Goods</th>
                <th className="border border-border p-1.5">Weight</th>
                <th className="border border-border p-1.5 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-1.5">{form.packages}</td>
                <td className="border border-border p-1.5">
                  <p className="font-medium">{form.cargoDesc}</p>
                  <p className="text-[10px] text-muted-foreground">
                    Inv: {form.invoiceNo} · e-Way: {form.ewayBillNo || "—"}
                  </p>
                </td>
                <td className="border border-border p-1.5">{form.actualWeight}</td>
                <td className="border border-border p-1.5 text-right font-semibold">
                  ₹{subtotal.toLocaleString("en-IN")}
                </td>
              </tr>
              {gstPct > 0 && (
                <tr>
                  <td colSpan={3} className="border border-border p-1.5 text-right font-medium">
                    GST ({gstPct}% Forward Charge — HSN 996511)
                  </td>
                  <td className="border border-border p-1.5 text-right font-semibold">
                    ₹{gstAmount.toLocaleString("en-IN")}
                  </td>
                </tr>
              )}
              <tr className="bg-slate-50 font-bold">
                <td colSpan={3} className="border border-border p-1.5 text-right">
                  Total ({form.freightBasis})
                </td>
                <td className="border border-border p-1.5 text-right">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-3 rounded border border-border/80 bg-slate-50 p-2.5 text-[10px] leading-relaxed text-navy/80">
            <p>
              <strong>GST Declaration (Rule 54 / HSN 996511):</strong> {form.gstMode}. Liability: {form.riskMode}.
            </p>
          </div>

          <div className="mt-6 flex justify-between pt-4 text-[10px] font-semibold text-navy/75">
            <span className="border-t border-navy/40 pt-1">Consignor / Driver Signature</span>
            <span className="border-t border-navy/40 pt-1">For {form.transporterName}</span>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
