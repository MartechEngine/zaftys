import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MessageCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MonochromeSelect } from "@/components/ui/monochrome-select";
import { whatsappUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const TRUCK_CLASSES = [
  "32ft MXL / SXL Container (FTL)",
  "20ft / 40ft EXIM Container (FTL)",
  "40ft Flatbed / Coil Trailer (FTL)",
  "Semi-Low-Bed / ODC Multi-Axle (FTL)",
  "10W to 18W Open Body Truck (FTL)",
  "14ft to 24ft LCV / ICV Closed",
  "Part-Load (PTL) / Consolidated Load",
] as const;

type LaneQuoteFormProps = {
  id?: string;
  heading?: string;
  subheading?: string;
  defaultOrigin?: string;
  defaultDestination?: string;
  defaultTruckClass?: string;
  placement?: string;
};

export function LaneQuoteForm({
  id = "lane-quote",
  heading = "Get an Instant Pan-India Lane Quote",
  subheading = "Pre-qualify your exact origin, destination, and truck type. Send straight to our dispatch desk on WhatsApp or BD email.",
  defaultOrigin = "",
  defaultDestination = "",
  defaultTruckClass = TRUCK_CLASSES[0],
  placement = "corridors-hub",
}: LaneQuoteFormProps) {
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);
  const [truckClass, setTruckClass] = useState(defaultTruckClass);
  const [tonnage, setTonnage] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (defaultOrigin) setOrigin(defaultOrigin);
  }, [defaultOrigin]);

  useEffect(() => {
    if (defaultDestination) setDestination(defaultDestination);
  }, [defaultDestination]);

  useEffect(() => {
    if (defaultTruckClass) setTruckClass(defaultTruckClass);
  }, [defaultTruckClass]);

  const buildMessage = () => {
    const lines = [
      "Freight Quote Request (zaftys.com)",
      `Origin: ${origin || "To be confirmed"}`,
      `Destination: ${destination || "To be confirmed"}`,
      `Truck Class: ${truckClass}`,
      tonnage ? `Weight / Quantity: ${tonnage}` : null,
      company ? `Company / Name: ${company}` : null,
      phone ? `Phone / WhatsApp: ${phone}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) {
      setStatusMsg({ type: "err", text: "Please fill Origin and Destination before opening WhatsApp." });
      return;
    }
    setStatusMsg(null);
    const message = buildMessage();
    trackEvent("lane_quote_whatsapp", {
      placement,
      origin: origin || "unspecified",
      destination: destination || "unspecified",
      truck_class: truckClass,
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleBdDeskSubmit = async () => {
    if (!origin.trim() || !destination.trim() || !phone.trim()) {
      setStatusMsg({
        type: "err",
        text: "Please enter Origin, Destination, and Phone / Email to submit to our BD desk.",
      });
      return;
    }
    setSubmitting(true);
    setStatusMsg(null);
    const isEmail = phone.includes("@");
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: company.trim() || "Corridor Lane Quote",
          email: isEmail ? phone.trim() : "",
          phone: !isEmail ? phone.trim() : "",
          interest: "freight_rfq",
          city: origin.trim(),
          pin: "",
          message: buildMessage(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { success?: boolean };
      if (!json.success) throw new Error("Failed");
      trackEvent("lane_quote_email", {
        placement,
        origin: origin || "unspecified",
        destination: destination || "unspecified",
        truck_class: truckClass,
      });
      setStatusMsg({
        type: "ok",
        text: "Quote logged with our BD freight desk (bd@zaftys.com). We will respond shortly.",
      });
    } catch {
      setStatusMsg({
        type: "err",
        text: "Could not submit via web right now. Use Send Quote on WhatsApp for immediate dispatch.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-b border-border bg-navy py-14 text-white md:py-16">
      <div className="container mx-auto container-padding max-w-5xl">
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
                <Truck size={14} /> Direct Dispatch Desk
              </p>
              <h2 id={`${id}-heading`} className="font-heading text-2xl font-bold text-white md:text-3xl">
                {heading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-gray-300">{subheading}</p>
            </div>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${id}-origin`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Origin City / Port / MIDC *
              </label>
              <Input
                id={`${id}-origin`}
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. Mundra Port, Pune Chakan"
                required
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor={`${id}-destination`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Destination City / Port *
              </label>
              <Input
                id={`${id}-destination`}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Delhi NCR, Chennai, Haldia"
                required
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor={`${id}-truck`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Truck / Container Class
              </label>
              <MonochromeSelect
                id={`${id}-truck`}
                value={truckClass}
                options={TRUCK_CLASSES}
                onChange={setTruckClass}
              />
            </div>

            <div>
              <label htmlFor={`${id}-tonnage`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Approx. Weight / MT
              </label>
              <Input
                id={`${id}-tonnage`}
                value={tonnage}
                onChange={(e) => setTonnage(e.target.value)}
                placeholder="e.g. 22 MT, 1 x 40ft HC"
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor={`${id}-company`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Company / Name
              </label>
              <Input
                id={`${id}-company`}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your company or name"
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor={`${id}-phone`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Phone / WhatsApp or Email
              </label>
              <Input
                id={`${id}-phone`}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX or email"
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            {statusMsg ? (
              <div
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3 ${
                  statusMsg.type === "ok"
                    ? "border border-emerald-400/40 bg-emerald-950/60 text-emerald-200"
                    : "border border-amber-400/40 bg-amber-950/60 text-amber-200"
                }`}
              >
                {statusMsg.type === "ok" ? <CheckCircle2 size={15} className="shrink-0" /> : null}
                <span>{statusMsg.text}</span>
              </div>
            ) : null}

            <div className="mt-1 flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-3">
              <Button type="submit" size="lg" variant="accent" className="gap-2">
                <MessageCircle size={17} /> Send Quote on WhatsApp
              </Button>
              <Button
                type="button"
                size="lg"
                variant="on-dark-outline"
                className="gap-2"
                disabled={submitting}
                onClick={handleBdDeskSubmit}
              >
                {submitting ? <Loader2 size={17} className="animate-spin" /> : <Mail size={17} />}
                Submit to BD Desk
              </Button>
              <p className="text-xs text-gray-300 lg:ml-auto">
                Outside our 7 owned-fleet states? We source verified capacity at 0% commission via TranZfort.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
