import { getLrGstMeta, numberToIndianWords, type LrGstMode } from "@/lib/tools/lr-helpers";

export type LrCargoRow = {
  id: string;
  packages: string;
  packingType: string;
  description: string;
  actualWeight: string;
  chargedWeight: string;
};

export type LrFormData = {
  // Transporter profile (persisted locally)
  transporterName: string;
  transporterAddress: string;
  transporterPhone: string;
  transporterEmail: string;
  transporterGstin: string;
  transporterPan: string;
  transporterTagline?: string;
  jurisdictionCity?: string;
  logoDataUrl: string;
  // Document meta
  lrNumber: string;
  lrDate: string;
  copyLabel: string;
  printLayout: "single" | "three-copy" | "two-up";
  template: "classic" | "modern";
  // Parties & route
  consignorName: string;
  consignorAddress: string;
  consignorGstin: string;
  consignorPhone: string;
  consigneeName: string;
  consigneeAddress: string;
  consigneeGstin: string;
  consigneePhone: string;
  fromCity: string;
  toCity: string;
  deliveryType: "Door Delivery" | "Godown Delivery";
  billingParty: "Consignor" | "Consignee";
  // Vehicle & driver
  truckNumber: string;
  vehicleType: string;
  driverName: string;
  driverPhone: string;
  // Cargo & statutory refs
  weightUnit: "MT" | "kg";
  cargoItems: LrCargoRow[];
  invoiceNo: string;
  invoiceDate: string;
  declaredValue: string;
  ewayBillNo: string;
  ewayBillExpiry: string;
  // Freight & GST
  freightBasis: "TBB (To Be Billed)" | "To Pay" | "Paid";
  basicFreight: string;
  loadingCharges: string;
  unloadingCharges: string;
  biltyCharges: string;
  otherCharges: string;
  advancePaid: string;
  gstMode: LrGstMode;
  supplyType: "intra" | "inter";
  hideFreightOnPrint: boolean;
  // Risk & Insurance
  riskMode: "At Owner's Risk" | "At Carrier's Risk";
  insured: boolean;
  insurerName: string;
  policyNo: string;
  remarks: string;
};

type LrDocumentSheetProps = {
  form: LrFormData;
  copyBadge: string;
  compact?: boolean;
};

export function LrDocumentSheet({ form, copyBadge, compact = false }: LrDocumentSheetProps) {
  const basic = Number(form.basicFreight) || 0;
  const loading = Number(form.loadingCharges) || 0;
  const unloading = Number(form.unloadingCharges) || 0;
  const bilty = Number(form.biltyCharges) || 0;
  const other = Number(form.otherCharges) || 0;
  const advance = Number(form.advancePaid) || 0;
  const subtotal = basic + loading + unloading + bilty + other;

  const gstPayableBy =
    form.gstMode === "rcm_5"
      ? form.billingParty
      : form.gstMode === "exempt"
        ? "Consignor"
        : "GTA";

  const gst = getLrGstMeta({
    mode: form.gstMode,
    subtotal,
    supplyType: form.supplyType,
    gstPayableBy,
  });

  const balancePayable = Math.max(0, gst.grandTotal - advance);
  const totalPackages = form.cargoItems.reduce((sum, r) => sum + (Number(r.packages) || 0), 0);
  const totalActualWt = form.cargoItems.reduce((sum, r) => sum + (Number(r.actualWeight) || 0), 0);
  const totalChargedWt = form.cargoItems.reduce((sum, r) => sum + (Number(r.chargedWeight) || 0), 0);
  const declaredValNum = Number(form.declaredValue) || 0;

  const isClassic = form.template === "classic";
  const showPodBox = /driver|pod|consignee/i.test(copyBadge);
  const hideAmounts = form.hideFreightOnPrint;

  return (
    <div
      className={`lr-print-page preserve-light bg-white text-navy ${
        isClassic
          ? "border-2 border-navy/85 rounded-none"
          : "border border-navy/25 rounded-lg overflow-hidden"
      } ${compact ? "p-3 text-[10px]" : "p-4 md:p-5 text-[11px]"}`}
    >
      {/* Structured 2-Row Header Band: Top Statutory Strip + 3-Zone Identity/Meta Grid */}
      <div
        className={
          isClassic
            ? "border-b-2 border-navy pb-2.5"
            : "-mx-4 -mt-4 mb-3 bg-navy px-4 pb-3 pt-2.5 text-white md:-mx-5 md:-mt-5 md:px-5"
        }
      >
        {/* Row 1: Full-width Document Type + Copy Badge */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b ${
            isClassic ? "border-navy/20" : "border-white/15"
          }`}
        >
          <p
            className={`text-[9px] font-bold uppercase tracking-widest ${
              isClassic ? "text-primary" : "text-cyan"
            }`}
          >
            CONSIGNMENT NOTE / LORRY RECEIPT (BILTY) · GST RULE 54(3)
          </p>
          <span
            className={`inline-block shrink-0 rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
              isClassic ? "bg-navy text-white" : "bg-accent text-white"
            }`}
          >
            {copyBadge}
          </span>
        </div>

        {/* Row 2: Dedicated Logo Frame + Company Details + Structured LR Meta Box */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {form.logoDataUrl && (
              <div
                className={`flex shrink-0 items-center justify-center overflow-hidden rounded border bg-white p-1.5 ${
                  compact ? "h-12 w-16" : "h-16 w-20"
                } ${isClassic ? "border-navy/20" : "border-white/25 shadow-sm"}`}
              >
                <img
                  src={form.logoDataUrl}
                  alt="Company Logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
            <div className="min-w-0 flex-1 space-y-0.5">
              <h3
                className={`font-heading font-bold uppercase leading-tight break-words ${
                  compact ? "text-sm" : "text-base md:text-lg"
                } ${isClassic ? "text-navy" : "text-white"}`}
              >
                {form.transporterName || "TRANSPORT COMPANY NAME"}
              </h3>
              {form.transporterTagline && (
                <p
                  className={`text-[9.5px] font-semibold tracking-wide break-words ${
                    isClassic ? "text-primary" : "text-cyan"
                  }`}
                >
                  {form.transporterTagline}
                </p>
              )}
              {form.transporterAddress && (
                <p
                  className={`text-[10px] leading-snug break-words ${
                    isClassic ? "text-navy/80" : "text-white/80"
                  }`}
                >
                  {form.transporterAddress}
                </p>
              )}
              {(form.transporterPhone || form.transporterEmail) && (
                <p
                  className={`text-[10px] leading-snug break-words ${
                    isClassic ? "text-navy/80" : "text-white/80"
                  }`}
                >
                  {form.transporterPhone ? `Ph: ${form.transporterPhone}` : ""}
                  {form.transporterPhone && form.transporterEmail ? " · " : ""}
                  {form.transporterEmail || ""}
                </p>
              )}
              <p
                className={`pt-0.5 text-[10px] font-semibold ${
                  isClassic ? "text-navy" : "text-white/95"
                }`}
              >
                GSTIN: {form.transporterGstin || "Unregistered"}
                {form.transporterPan ? ` · PAN: ${form.transporterPan}` : ""}
                {" · "}SAC: 996511
              </p>
            </div>
          </div>

          {/* Right: Fixed-width Structured LR Meta Card */}
          <div
            className={`shrink-0 rounded border px-2.5 py-2 text-[10px] ${
              compact ? "sm:w-[152px]" : "sm:w-[172px]"
            } ${
              isClassic
                ? "border-navy/25 bg-slate-50/90 text-navy"
                : "border-white/20 bg-white/10 text-white"
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className={isClassic ? "text-muted-foreground" : "text-white/70"}>LR No:</span>
              <span className="font-bold">{form.lrNumber || "-"}</span>
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className={isClassic ? "text-muted-foreground" : "text-white/70"}>Date:</span>
              <span className="font-medium">{form.lrDate || "-"}</span>
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className={isClassic ? "text-muted-foreground" : "text-white/70"}>Truck:</span>
              <span className="font-bold">{form.truckNumber || "-"}</span>
            </div>
            {form.vehicleType && (
              <p
                className={`mt-0.5 text-right text-[9px] ${
                  isClassic ? "text-muted-foreground" : "text-white/75"
                }`}
              >
                {form.vehicleType}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Route & Driver Strip */}
      <div className="mt-2 grid grid-cols-2 gap-2 border-b border-navy/20 pb-2 text-[10px] sm:grid-cols-4">
        <div>
          <span className="text-[9px] font-bold uppercase text-muted-foreground">From (Origin)</span>
          <p className="font-bold text-navy">{form.fromCity || "-"}</p>
        </div>
        <div>
          <span className="text-[9px] font-bold uppercase text-muted-foreground">To (Destination)</span>
          <p className="font-bold text-navy">{form.toCity || "-"}</p>
        </div>
        <div>
          <span className="text-[9px] font-bold uppercase text-muted-foreground">Delivery / Risk</span>
          <p className="font-semibold text-navy">
            {form.deliveryType} · {form.riskMode}
          </p>
        </div>
        <div>
          <span className="text-[9px] font-bold uppercase text-muted-foreground">Driver Details</span>
          <p className="font-semibold text-navy">
            {form.driverName || "-"}
            {form.driverPhone ? ` (${form.driverPhone})` : ""}
          </p>
        </div>
      </div>

      {/* Consignor & Consignee Boxes */}
      <div className="mt-2 grid grid-cols-2 gap-2.5 border-b border-navy/20 pb-2.5">
        <div className="rounded border border-navy/15 bg-slate-50/70 p-2">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            Consignor (Sender)
          </p>
          <p className="mt-0.5 font-bold text-navy">{form.consignorName || "-"}</p>
          {form.consignorAddress && (
            <p className="text-[10px] leading-snug text-navy/75">{form.consignorAddress}</p>
          )}
          <p className="mt-0.5 text-[10px] font-medium text-navy/90">
            GSTIN: {form.consignorGstin || "Unregistered"}
            {form.consignorPhone ? ` · Ph: ${form.consignorPhone}` : ""}
          </p>
        </div>

        <div className="rounded border border-navy/15 bg-slate-50/70 p-2">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            Consignee (Receiver)
          </p>
          <p className="mt-0.5 font-bold text-navy">{form.consigneeName || "-"}</p>
          {form.consigneeAddress && (
            <p className="text-[10px] leading-snug text-navy/75">{form.consigneeAddress}</p>
          )}
          <p className="mt-0.5 text-[10px] font-medium text-navy/90">
            GSTIN: {form.consigneeGstin || "Unregistered"}
            {form.consigneePhone ? ` · Ph: ${form.consigneePhone}` : ""}
          </p>
        </div>
      </div>

      {/* Cargo & Freight Grid */}
      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Left: Cargo Table + Invoice/e-Way Refs */}
        <div>
          <table className="w-full border-collapse border border-navy/25 text-[10px]">
            <thead>
              <tr className="bg-slate-100 text-left text-[9px] uppercase text-navy">
                <th className="border border-navy/25 p-1">Pkgs</th>
                <th className="border border-navy/25 p-1">Description &amp; Packing</th>
                <th className="border border-navy/25 p-1 text-right">Actual ({form.weightUnit})</th>
                <th className="border border-navy/25 p-1 text-right">Charged ({form.weightUnit})</th>
              </tr>
            </thead>
            <tbody>
              {form.cargoItems.map((item) => (
                <tr key={item.id}>
                  <td className="border border-navy/25 p-1 font-medium">
                    {item.packages || "0"} {item.packingType}
                  </td>
                  <td className="border border-navy/25 p-1">{item.description || "-"}</td>
                  <td className="border border-navy/25 p-1 text-right">{item.actualWeight || "-"}</td>
                  <td className="border border-navy/25 p-1 text-right font-semibold">
                    {item.chargedWeight || "-"}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold">
                <td className="border border-navy/25 p-1">Total: {totalPackages}</td>
                <td className="border border-navy/25 p-1 text-right text-[9px] uppercase text-muted-foreground">
                  Total Weight
                </td>
                <td className="border border-navy/25 p-1 text-right">
                  {totalActualWt.toFixed(form.weightUnit === "MT" ? 2 : 0)}
                </td>
                <td className="border border-navy/25 p-1 text-right">
                  {totalChargedWt.toFixed(form.weightUnit === "MT" ? 2 : 0)}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-2 grid grid-cols-2 gap-1.5 rounded border border-navy/15 bg-slate-50/70 p-2 text-[10px]">
            <div>
              <span className="text-[9px] font-bold uppercase text-muted-foreground">Invoice No &amp; Date</span>
              <p className="font-semibold text-navy">
                {form.invoiceNo || "-"}
                {form.invoiceDate ? ` (${form.invoiceDate})` : ""}
              </p>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase text-muted-foreground">Declared Value</span>
              <p className="font-semibold text-navy">
                {declaredValNum > 0 ? `₹${declaredValNum.toLocaleString("en-IN")}` : "-"}
              </p>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase text-muted-foreground">e-Way Bill No.</span>
              <p className="font-semibold text-navy">{form.ewayBillNo || "-"}</p>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase text-muted-foreground">e-Way Expiry</span>
              <p className="font-semibold text-navy">{form.ewayBillExpiry || "-"}</p>
            </div>
          </div>

          {form.insured && (
            <p className="mt-1.5 text-[9.5px] text-navy/80">
              <strong>Transit Insurance:</strong> Insured with {form.insurerName || "Insurer"} · Policy No:{" "}
              {form.policyNo || "-"}
            </p>
          )}
        </div>

        {/* Right: Freight & GST Breakdown */}
        <div>
          <table className="w-full border-collapse border border-navy/25 text-[10px]">
            <thead>
              <tr className="bg-slate-100 text-left text-[9px] uppercase text-navy">
                <th className="border border-navy/25 p-1">Freight ({form.freightBasis})</th>
                <th className="border border-navy/25 p-1 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {hideAmounts ? (
                <tr>
                  <td colSpan={2} className="border border-navy/25 p-3 text-center font-semibold text-navy/80">
                    Freight As Agreed ({form.freightBasis})
                  </td>
                </tr>
              ) : (
                <>
                  <tr>
                    <td className="border border-navy/25 p-1">Basic Freight</td>
                    <td className="border border-navy/25 p-1 text-right">
                      {basic.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  {loading > 0 && (
                    <tr>
                      <td className="border border-navy/25 p-1">Loading / Hamali</td>
                      <td className="border border-navy/25 p-1 text-right">
                        {loading.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  )}
                  {unloading > 0 && (
                    <tr>
                      <td className="border border-navy/25 p-1">Unloading</td>
                      <td className="border border-navy/25 p-1 text-right">
                        {unloading.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  )}
                  {bilty > 0 && (
                    <tr>
                      <td className="border border-navy/25 p-1">Bilty / Stat. Charges</td>
                      <td className="border border-navy/25 p-1 text-right">
                        {bilty.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  )}
                  {other > 0 && (
                    <tr>
                      <td className="border border-navy/25 p-1">Other / Detention</td>
                      <td className="border border-navy/25 p-1 text-right">
                        {other.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="border border-navy/25 p-1">Subtotal</td>
                    <td className="border border-navy/25 p-1 text-right">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  {(() => {
                    const cgstAmt = Math.round(gst.cgst);
                    const sgstAmt = Math.round(gst.sgst);
                    const igstAmt = Math.round(gst.igst);
                    const isFcm = form.gstMode === "fcm_5" || form.gstMode === "fcm_18";
                    const displayGrandTotal = Math.round(subtotal) + (isFcm ? cgstAmt + sgstAmt + igstAmt : 0);
                    const displayBalance = Math.max(0, displayGrandTotal - advance);
                    return (
                      <>
                        {cgstAmt > 0 && (
                          <>
                            <tr>
                              <td className="border border-navy/25 p-1">CGST ({gst.ratePct / 2}%)</td>
                              <td className="border border-navy/25 p-1 text-right">
                                {cgstAmt.toLocaleString("en-IN")}
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-navy/25 p-1">SGST ({gst.ratePct / 2}%)</td>
                              <td className="border border-navy/25 p-1 text-right">
                                {sgstAmt.toLocaleString("en-IN")}
                              </td>
                            </tr>
                          </>
                        )}
                        {igstAmt > 0 && (
                          <tr>
                            <td className="border border-navy/25 p-1">IGST ({gst.ratePct}%)</td>
                            <td className="border border-navy/25 p-1 text-right">
                              {igstAmt.toLocaleString("en-IN")}
                            </td>
                          </tr>
                        )}
                        <tr className="bg-navy/5 font-bold">
                          <td className="border border-navy/25 p-1">Grand Total</td>
                          <td className="border border-navy/25 p-1 text-right">
                            ₹{displayGrandTotal.toLocaleString("en-IN")}
                          </td>
                        </tr>
                        {advance > 0 && (
                          <>
                            <tr>
                              <td className="border border-navy/25 p-1">Less: Advance Paid</td>
                              <td className="border border-navy/25 p-1 text-right text-emerald-700">
                                −₹{advance.toLocaleString("en-IN")}
                              </td>
                            </tr>
                            <tr className="bg-amber-50 font-bold">
                              <td className="border border-navy/25 p-1">Balance Payable</td>
                              <td className="border border-navy/25 p-1 text-right">
                                ₹{displayBalance.toLocaleString("en-IN")}
                              </td>
                            </tr>
                          </>
                        )}
                      </>
                    );
                  })()}
                </>
              )}
            </tbody>
          </table>

          {!hideAmounts && (
            <p className="mt-1.5 text-[9.5px] italic text-navy/85">
              <strong>{advance > 0 ? "Balance in Words:" : "In Words:"}</strong>{" "}
              {numberToIndianWords(advance > 0 ? balancePayable : gst.grandTotal)}
            </p>
          )}
        </div>
      </div>

      {/* GST Declaration & Remarks */}
      <div className="mt-2.5 rounded border border-navy/20 bg-slate-50/80 p-2 text-[9.5px] leading-relaxed text-navy/85">
        <p>
          <strong>GST Declaration (CGST Rule 54 / SAC 996511):</strong> {gst.declaration}
        </p>
        {form.remarks && (
          <p className="mt-1">
            <strong>Remarks:</strong> {form.remarks}
          </p>
        )}
      </div>

      {/* POD Acknowledgement Box on Driver / Consignee copies */}
      {showPodBox && (
        <div className="mt-2.5 rounded border border-dashed border-navy/40 p-2 text-[9.5px]">
          <p className="font-bold uppercase text-navy">
            Proof of Delivery (POD) Acknowledgement - To Be Filled at Unloading
          </p>
          <p className="mt-0.5 text-navy/75">
            Received the above goods in good order &amp; condition (or remarks below):
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2 pt-2 text-[9px] text-navy/75">
            <span className="border-t border-navy/35 pt-0.5">Receiver Name &amp; Mobile</span>
            <span className="border-t border-navy/35 pt-0.5">Unloading Date &amp; Time</span>
            <span className="border-t border-navy/35 pt-0.5">Receiver Signature &amp; Stamp</span>
          </div>
        </div>
      )}

      {/* Signatures & Terms */}
      <div className={`flex items-end justify-between gap-4 ${compact ? "mt-3 pt-2" : "mt-5 pt-3"} text-[9.5px]`}>
        <div className="max-w-[48%] text-[8.5px] leading-snug text-muted-foreground">
          1. Goods carried {form.riskMode.toLowerCase()}. 2. Demurrage/detention extra if unloading exceeds free
          hours. 3. Subject to {form.jurisdictionCity?.trim() || "origin city"} jurisdiction.
        </div>
        <div className="flex shrink-0 gap-6 font-semibold text-navy/85">
          <span className="border-t border-navy/45 pt-1">Consignor / Driver Sign</span>
          <span className="border-t border-navy/45 pt-1">
            For {form.transporterName || "Transporter"}
          </span>
        </div>
      </div>
    </div>
  );
}
