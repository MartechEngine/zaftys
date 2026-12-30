import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MonochromeSelect } from "@/components/ui/monochrome-select";
import { whatsappUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type QuoteMode = "spot" | "contract";

const BODY_TYPES = [
  "20ft / 40ft Port Container",
  "32ft Container (SXL / MXL)",
  "40ft Flatbed / Trailer (Steel / Coils)",
  "Open Body / High-Side (10W - 18W)",
  "Tipper / Bulker (Mining / Cement)",
  "LCV (Regional / Feeder)",
] as const;

export function FreightQuoteDesk({
  defaultOrigin = "",
  defaultDestination = "",
  defaultBodyType = BODY_TYPES[0],
  defaultMode = "spot",
  className,
}: {
  defaultOrigin?: string;
  defaultDestination?: string;
  defaultBodyType?: string;
  defaultMode?: QuoteMode;
  className?: string;
}) {
  const [mode, setMode] = useState<QuoteMode>(defaultMode);
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);
  const [bodyType, setBodyType] = useState<string>(defaultBodyType);
  const [material, setMaterial] = useState("");
  const [cargoWeight, setCargoWeight] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const prefilledWhatsapp = `Hi ZAFTYS, I need a ${mode === "contract" ? "Monthly Contract RFQ" : "Spot FTL"} quote.\nOrigin: ${origin || "-"}\nDestination: ${destination || "-"}\nVehicle Class: ${bodyType}\nMaterial: ${material || "-"}\n${mode === "contract" ? "Trips / Month" : "Weight (MT)"}: ${cargoWeight || "-"}\nContact: ${contact || "-"}`;

  function handleWhatsappDispatch(placement: string) {
    if (!origin.trim() || !destination.trim() || !material.trim() || !cargoWeight.trim()) {
      setError(
        `Please fill Origin, Destination, Material, and ${
          mode === "contract" ? "Trips / Month" : "Weight (MT)"
        } before sending to WhatsApp.`,
      );
      return;
    }
    setError(null);
    trackEvent("cta_whatsapp", {
      placement,
      origin: origin.trim(),
      destination: destination.trim(),
    });
    window.open(whatsappUrl(prefilledWhatsapp), "_blank", "noopener,noreferrer");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const isEmail = contact.includes("@");
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Freight Quote Request",
          email: isEmail ? contact.trim() : "",
          phone: !isEmail ? contact.trim() : "",
          interest: "freight_rfq",
          city: origin.trim(),
          pin: "",
          website,
          message: [
            `Mode: ${mode === "contract" ? "Monthly Contract / Dedicated RFQ" : "Spot FTL Load"}`,
            `Origin: ${origin.trim()}`,
            `Destination: ${destination.trim()}`,
            `Vehicle Class: ${bodyType}`,
            `Material: ${material.trim()}`,
            `Trips / Month: ${cargoWeight.trim()}`,
            `Contact: ${contact.trim()}`,
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { success?: boolean };
      if (!json.success) throw new Error("Failed");
      trackEvent("form_freight_quote", { mode, origin: origin.trim(), destination: destination.trim() });
      setSubmitted(true);
    } catch {
      setError("Could not submit via web right now. Use the WhatsApp option below for fast dispatch.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={cn("rounded-xl border border-border bg-white p-6 shadow-sm sm:p-7", className)}>
      {submitted ? (
        <div className="space-y-3 py-4">
          <CheckCircle2 className="h-7 w-7 text-emerald-600" />
          <h3 className="font-heading text-lg font-bold text-navy">Quote request logged</h3>
          <p className="text-sm text-muted-foreground">
            Our India freight desk received your lane details ({origin} to {destination}). For urgent same-day placement, send the pre-filled details on WhatsApp below.
          </p>
          <Button asChild variant="outline-brand" size="sm">
            <a href={whatsappUrl(prefilledWhatsapp)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} className="mr-1.5" /> Open Pre-Filled on WhatsApp
            </a>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid grid-cols-2 rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setMode("spot")}
              className={cn(
                "rounded-md py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                mode === "spot"
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted-foreground hover:text-navy",
              )}
            >
              Spot FTL Load
            </button>
            <button
              type="button"
              onClick={() => setMode("contract")}
              className={cn(
                "rounded-md py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                mode === "contract"
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted-foreground hover:text-navy",
              )}
            >
              Monthly Contract RFQ
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="fq-origin" className="text-xs font-semibold text-navy">Origin City / Port *</Label>
              <Input
                id="fq-origin"
                required
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. Raipur, Hazira, JNPT"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="fq-dest" className="text-xs font-semibold text-navy">Destination City / Plant *</Label>
              <Input
                id="fq-dest"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Nagpur, Pune, Delhi NCR"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="fq-body" className="text-xs font-semibold text-navy">Vehicle Class</Label>
            <MonochromeSelect
              id="fq-body"
              value={bodyType}
              options={BODY_TYPES}
              onChange={setBodyType}
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="fq-material" className="text-xs font-semibold text-navy">
                Material *
              </Label>
              <Input
                id="fq-material"
                required
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="e.g. Steel coils, Ore, Grains"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="fq-cargo" className="text-xs font-semibold text-navy">
                {mode === "contract" ? "Trips / Month *" : "Weight (MT) *"}
              </Label>
              <Input
                id="fq-cargo"
                required
                value={cargoWeight}
                onChange={(e) => setCargoWeight(e.target.value)}
                placeholder={mode === "contract" ? "e.g. 25 trips/mo" : "e.g. 28 MT"}
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="fq-contact" className="text-xs font-semibold text-navy">Phone / WhatsApp or Work Email *</Label>
            <Input
              id="fq-contact"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+91 98xxx xxxxx or logistics@company.com"
            />
          </div>

          {error ? (
            <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            {mode === "spot" ? (
              <Button
                type="button"
                variant="accent"
                className="w-full font-semibold"
                onClick={() => handleWhatsappDispatch("freight-quote-spot")}
              >
                <MessageCircle size={15} className="mr-1.5" /> Send Spot FTL to WhatsApp Desk
              </Button>
            ) : (
              <>
                <Button type="submit" variant="accent" className="flex-1 font-semibold" disabled={submitting}>
                  {submitting ? <Loader2 size={15} className="mr-1.5 animate-spin" /> : null}
                  Submit Contract RFQ
                </Button>
                <Button
                  type="button"
                  variant="outline-brand"
                  className="font-semibold"
                  onClick={() => handleWhatsappDispatch("freight-quote-contract")}
                >
                  <MessageCircle size={15} className="mr-1.5" /> WhatsApp Desk
                </Button>
              </>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

/**
 * Accessible slide-over freight quote drawer.
 */
export function FreightQuoteDrawer({
  open,
  onClose,
  defaultOrigin = "",
  defaultDestination = "",
  defaultBodyType = BODY_TYPES[0],
  defaultMode = "spot",
}: {
  open: boolean;
  onClose: () => void;
  defaultOrigin?: string;
  defaultDestination?: string;
  defaultBodyType?: string;
  defaultMode?: QuoteMode;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-navy/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Request Industrial Freight Quote"
    >
      <button
        type="button"
        aria-label="Close quote drawer backdrop"
        onClick={onClose}
        className="flex-1 cursor-default"
      />
      <div className="relative h-full w-full max-w-lg overflow-y-auto border-l border-border bg-surface p-6 text-navy shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
              ZAFTYS Logistics · India Freight Desk
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy">
              Request a freight quote
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Heavy FTL, port containers (14 Indian ports), and SLA contract programs backed by owned fleet and verified capacity.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close freight quote drawer"
            className="rounded-md border border-border bg-white p-2 text-navy hover:border-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={16} />
          </button>
        </div>
        <FreightQuoteDesk
          key={`${defaultOrigin}-${defaultDestination}-${defaultBodyType}-${defaultMode}`}
          defaultOrigin={defaultOrigin}
          defaultDestination={defaultDestination}
          defaultBodyType={defaultBodyType}
          defaultMode={defaultMode}
        />
      </div>
    </div>
  );
}
