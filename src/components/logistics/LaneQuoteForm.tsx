import { useEffect, useState, type FormEvent } from "react";
import { Mail, MessageCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPANY_EMAIL, whatsappUrl } from "@/lib/constants";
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
  subheading = "Pre-qualify your exact origin, destination, and truck type. Send straight to our dispatch desk on WhatsApp or email.",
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
    const message = buildMessage();
    trackEvent("lane_quote_whatsapp", {
      placement,
      origin: origin || "unspecified",
      destination: destination || "unspecified",
      truck_class: truckClass,
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleEmailClick = () => {
    const subject = encodeURIComponent(
      `Lane Quote: ${origin || "India"} to ${destination || "Destination"} (${truckClass})`
    );
    const body = encodeURIComponent(buildMessage());
    trackEvent("lane_quote_email", {
      placement,
      origin: origin || "unspecified",
      destination: destination || "unspecified",
      truck_class: truckClass,
    });
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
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
              <select
                id={`${id}-truck`}
                value={truckClass}
                onChange={(e) => setTruckClass(e.target.value)}
                className="h-11 w-full rounded-md border border-white/20 bg-[#10203a] px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {TRUCK_CLASSES.map((tc) => (
                  <option key={tc} value={tc} className="bg-[#10203a] text-white">
                    {tc}
                  </option>
                ))}
              </select>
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
                Phone / WhatsApp
              </label>
              <Input
                id={`${id}-phone`}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-gray-400"
              />
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-3">
              <Button type="submit" size="lg" variant="accent" className="gap-2">
                <MessageCircle size={17} /> Send Quote on WhatsApp
              </Button>
              <Button
                type="button"
                size="lg"
                variant="on-dark-outline"
                className="gap-2"
                onClick={handleEmailClick}
              >
                <Mail size={17} /> Send via Email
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
