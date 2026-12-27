import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Loader2 } from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import heroContact from "@/assets/hero-contact.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";
import { CTAGroup } from "@/components/CTAGroup";
import {
  companyAddress,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_ALT_DISPLAY,
  CONTACT_FORM_EMAIL,
} from "@/lib/constants";
import { pageSeo } from "@/lib/page-seo";
import { pageHeroCopy } from "@/lib/page-hero-copy";
import { organizationSchema, localBusinessSchema, breadcrumbSchema } from "@/lib/schema";
import { paths } from "@/lib/site-paths";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link, useSearchParams } from "react-router-dom";

const Contact = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const initialIntent = searchParams.get("intent") || "";
  const initialPlan = searchParams.get("plan") || "";
  const initialSurface = searchParams.get("surface") || "";
  const initialTopic = searchParams.get("topic") || "";
  const initialUseCase = searchParams.get("useCase") || "";
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Controlled form state, including honeypot field "website"
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: initialIntent === "demo" || initialIntent === "pov" ? "demo" : initialIntent === "quote" ? "quote" : "",
    city: "",
    pin: "",
    role: "",
    fleetBand: "",
    currentTools: "",
    priorityPain:
      initialSurface === "desktop"
        ? "Desktop App & Local Print"
        : initialTopic === "nan-c"
          ? "NAN-C (OCR + Approvals)"
          : "",
    demoMode: "15-Min Zoom / Google Meet",
    message: initialPlan
      ? `Interested in ZAFTYS TMS (${initialPlan} plan). `
      : initialUseCase
        ? `Interested in ${initialUseCase} workflow. `
        : "",
    website: "",
  });

  useEffect(() => {
    const intent = searchParams.get("intent") || "";
    const plan = searchParams.get("plan") || "";
    const surface = searchParams.get("surface") || "";
    const topic = searchParams.get("topic") || "";
    const useCase = searchParams.get("useCase") || "";
    if (!intent && !plan && !surface && !topic && !useCase) return;

    setFormData((prev) => ({
      ...prev,
      interest:
        intent === "demo" || intent === "pov" ? "demo" : intent === "quote" ? "quote" : prev.interest,
      priorityPain:
        surface === "desktop"
          ? "Desktop App & Local Print"
          : topic === "nan-c"
            ? "NAN-C (OCR + Approvals)"
            : prev.priorityPain,
      message:
        !prev.message && plan
          ? `Interested in ZAFTYS TMS (${plan} plan). `
          : !prev.message && useCase
            ? `Interested in ${useCase} workflow. `
            : prev.message,
    }));
  }, [searchParams]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, interest: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const qualLines =
        formData.interest === "demo"
          ? [
              formData.role ? `Role: ${formData.role}` : "",
              formData.fleetBand ? `Fleet / Monthly Trips: ${formData.fleetBand}` : "",
              formData.currentTools ? `Current Tools: ${formData.currentTools}` : "",
              formData.priorityPain ? `Priority Pain: ${formData.priorityPain}` : "",
              formData.demoMode ? `Preferred Demo Mode: ${formData.demoMode}` : "",
            ]
              .filter(Boolean)
              .join("\n")
          : "";

      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        interest: formData.interest,
        city: formData.city,
        pin: formData.pin,
        website: formData.website,
        message: qualLines ? `${qualLines}\n\n${formData.message}` : formData.message,
      };

      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        trackEvent("form_contact_success", { intent: formData.interest || "general" });
        if (formData.interest === "demo") {
          trackEvent("form_demo_submit", { fleet_size: formData.fleetBand || "unspecified" });
        }
        toast({
          title: formData.interest === "demo" ? "Demo Request Received!" : "Message Sent!",
          description: "We've received your inquiry and will get back to you shortly.",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          interest: "",
          city: "",
          pin: "",
          role: "",
          fleetBand: "",
          currentTools: "",
          priorityPain: "",
          demoMode: "15-Min Zoom / Google Meet",
          message: "",
          website: "",
        });
      } else {
        throw new Error(result.error || "Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Headquarters",
      details: [companyAddress.line1, `${companyAddress.line2}, ${companyAddress.line3}`],
    },
    {
      icon: Phone,
      title: "Phone Support",
      details: [COMPANY_PHONE_DISPLAY, COMPANY_PHONE_ALT_DISPLAY],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [CONTACT_FORM_EMAIL],
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.contact.title}
        description={pageSeo.contact.description}
        canonical="/contact"
        schema={[
          organizationSchema,
          localBusinessSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <PageHero
        badge={pageHeroCopy.contact.badge}
        title={pageHeroCopy.contact.h1}
        description={pageHeroCopy.contact.lead}
        imageSrc={heroContact}
        imageAlt={pageHeroAlts.contact}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <WhatsAppButton label="Get a freight quote" placement="hero" intent="quote" />
          <Button asChild size="lg" variant="on-dark-outline">
            <a href="#contact-form">Send a message</a>
          </Button>
        </CTAGroup>
      </PageHero>

      {/* Contact Info Grid */}
      <section className="section-band bg-white">
        <div className="section-band-inner">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {contactInfo.map((info, index) => (
            <div key={index} className="border border-border bg-surface p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-border bg-white text-primary">
                <info.icon size={22} />
              </div>
              <h2 className="mb-2 font-heading text-lg font-bold text-navy">{info.title}</h2>
              {info.details.map((detail, dIndex) => {
                if (info.title === "Phone Support") {
                  const tel = detail.replace(/[^+\d]/g, "");
                  return (
                    <p key={dIndex} className="text-muted-foreground">
                      <a href={`tel:${tel}`} className="hover:text-primary hover:underline">
                        {detail}
                      </a>
                    </p>
                  );
                }
                if (info.title === "Email Us") {
                  return (
                    <p key={dIndex} className="text-muted-foreground">
                      <a href={`mailto:${detail}`} className="hover:text-primary hover:underline">
                        {detail}
                      </a>
                    </p>
                  );
                }
                return (
                  <p key={dIndex} className="text-muted-foreground">{detail}</p>
                );
              })}
            </div>
          ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-corridors-heading" className="border-b border-border bg-surface">
        <div className="container mx-auto container-padding py-12 md:py-14">
          <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                Routes we run
              </p>
              <h2
                id="contact-corridors-heading"
                className="mb-3 font-heading text-2xl font-bold text-navy md:text-3xl"
              >
                Major Industrial Hubs &amp; Pan-India Corridors
              </h2>
              <p className="text-muted-foreground">
                Surat and Hazira to Nagpur and Chandrapur, Pune round-trips, Mumbai long-haul,
                Haldia westbound, JNPT, Mundra, and South corridors. Owned fleet on core lanes;
                labeled TranZfort network for wider India cover.
              </p>
            </div>
            <Button asChild variant="outline-brand" className="shrink-0">
              <Link to={paths.logistics.corridors}>View routes & corridors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl">Find Us</h2>
              <p className="text-gray-300">
                {companyAddress.line1}, {companyAddress.line2}, {companyAddress.line3}
              </p>
            </div>
            <Card className="overflow-hidden border border-border bg-white">
              <div className="relative h-96 w-full bg-surface">
                <iframe
                  title="ZAFTYS Amravati office location"
                  src={companyAddress.mapsEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col items-center justify-between gap-4 border-t border-border bg-surface px-6 py-4 sm:flex-row">
                <div className="flex items-start gap-3 text-sm text-navy">
                  <MapPin className="mt-0.5 shrink-0 text-accent" size={18} />
                  <span>
                    {companyAddress.line1}
                    <br />
                    {companyAddress.line2}, {companyAddress.line3}
                  </span>
                </div>
                <Button asChild variant="outline-brand" className="shrink-0">
                  <a
                    href={companyAddress.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <section id="contact-form" className="section-padding bg-surface scroll-mt-28">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Form */}
            <Card className="border border-border bg-white">
              <CardContent className="p-8 md:p-10">
                <div className="mb-8">
                  <h2 className="text-3xl font-heading font-bold mb-2 text-navy">Send a Message</h2>
                  <p className="text-muted-foreground">Tell us what you need. The desk will follow up.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Honeypot field - hidden from real users */}
                  <div className="hidden">
                    <input
                      type="text"
                      id="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        className="h-12"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="h-12"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      className="h-12"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city">City (optional)</Label>
                      <Input
                        id="city"
                        placeholder="Pune"
                        className="h-12"
                        value={formData.city}
                        onChange={handleChange}
                        autoComplete="address-level2"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pin">PIN code (optional)</Label>
                      <Input
                        id="pin"
                        inputMode="numeric"
                        placeholder="411001"
                        className="h-12"
                        value={formData.pin}
                        onChange={handleChange}
                        autoComplete="postal-code"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interest">I'm interested in...</Label>
                    <Select value={formData.interest} onValueChange={handleSelectChange}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quote">Freight quote (any truck class)</SelectItem>
                        <SelectItem value="demo">ZAFTYS TMS demo</SelectItem>
                        <SelectItem value="network-partner">Network partner / fleet registration</SelectItem>
                        <SelectItem value="tranzfort-post">TranZfort (post loads)</SelectItem>
                        <SelectItem value="tranzfort-find">TranZfort (find loads)</SelectItem>
                        <SelectItem value="careers">Careers</SelectItem>
                        <SelectItem value="support">Support</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.interest === "demo" ? (
                    <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-navy">
                        Demo Qualification (Helps Us Tailor Your 15-Min Walkthrough)
                      </p>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-1.5">
                          <Label htmlFor="role" className="text-xs">Your Role</Label>
                          <select
                            id="role"
                            className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm"
                            value={formData.role}
                            onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                          >
                            <option value="">Select role</option>
                            <option>Owner / Managing Director</option>
                            <option>Dispatch / Ops Manager</option>
                            <option>Accounts / Billing Head</option>
                            <option>Shipper / Plant Logistics</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="fleetBand" className="text-xs">Fleet / Monthly Volume</Label>
                          <select
                            id="fleetBand"
                            className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm"
                            value={formData.fleetBand}
                            onChange={(e) => setFormData((p) => ({ ...p, fleetBand: e.target.value }))}
                          >
                            <option value="">Select size</option>
                            <option>1–10 Trucks</option>
                            <option>10–50 Trucks</option>
                            <option>50+ Trucks</option>
                            <option>Broker / 3PL / Multi-Branch</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="currentTools" className="text-xs">Current Tools</Label>
                          <select
                            id="currentTools"
                            className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm"
                            value={formData.currentTools}
                            onChange={(e) => setFormData((p) => ({ ...p, currentTools: e.target.value }))}
                          >
                            <option value="">Select current setup</option>
                            <option>WhatsApp + Excel</option>
                            <option>Tally + Paper Bilty</option>
                            <option>Existing TMS Software</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="priorityPain" className="text-xs">Priority Focus</Label>
                          <select
                            id="priorityPain"
                            className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-sm"
                            value={formData.priorityPain}
                            onChange={(e) => setFormData((p) => ({ ...p, priorityPain: e.target.value }))}
                          >
                            <option value="">Select priority</option>
                            <option>Bilty / LR Print Studio & Billing</option>
                            <option>Dispatch Board & Shipper Tracking</option>
                            <option>Desktop App & Local Print</option>
                            <option>NAN-C (OCR + Approvals)</option>
                            <option>Fleet Maintenance & Compliance</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your load requirements..."
                      className="min-h-[150px] resize-none p-4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" variant="accent" className="w-full h-14 text-lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        Sending...
                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message <Send className="ml-2" size={18} />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* FAQ / Additional Info */}
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6 text-navy">Frequently Asked Questions</h3>
                <div className="space-y-6">
                  <div className="border border-border bg-white p-6">
                    <h4 className="font-bold text-navy mb-2 flex items-center gap-2">
                      <Clock size={18} className="text-accent" /> What are your operating hours?
                    </h4>
                    <p className="text-muted-foreground">
                      Our pan-India dispatch desk is open Mon–Sat, 9:00 AM to 6:00 PM IST. Active contracted shipments have 24/7 dispatch coordination through your assigned desk contact.
                    </p>
                  </div>
                  <div className="border border-border bg-white p-6">
                    <h4 className="font-bold text-navy mb-2 flex items-center gap-2">
                      <MessageSquare size={18} className="text-accent" /> How quickly can I get a quote?
                    </h4>
                    <p className="text-muted-foreground">
                      For standard FTL corridors, we aim to respond within business hours (same or next business day, Mon–Sat IST). Specialized, multi-axle, or project cargo may require additional route and vehicle checks.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden border border-border bg-navy p-8 text-white">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <MessageSquare size={100} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">Need Urgent Support?</h3>
                <p className="text-gray-300 mb-6">
                  Existing clients with active shipments can reach our dispatch desk directly on WhatsApp or call +91-927-092-3581.
                </p>
                <WhatsAppButton label="WhatsApp Priority Line" className="w-full" placement="contact-priority" />
              </div>

              <div className="border border-border bg-surface p-6">
                <h3 className="text-lg font-heading font-bold text-navy mb-3">Explore ZAFTYS</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link to={paths.logistics.hub} className="text-primary hover:underline">Logistics and transportation</Link></li>
                  <li><Link to={paths.network.hub} className="text-primary hover:underline">Network and TranZfort</Link></li>
                  <li><Link to={paths.technology.tms} className="text-primary hover:underline">ZAFTYS TMS</Link></li>
                  <li><Link to={paths.partner} className="text-primary hover:underline">Become a partner</Link></li>
                  <li><Link to={paths.industries} className="text-primary hover:underline">Industries we serve</Link></li>
                  <li><Link to={paths.about} className="text-primary hover:underline">About ZAFTYS</Link></li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

