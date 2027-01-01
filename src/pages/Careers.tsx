import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MonochromeSelect } from "@/components/ui/monochrome-select";
import { Users, TrendingUp, Heart, Trophy, ArrowRight, Briefcase, Loader2 } from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import heroCareers from "@/assets/hero-careers.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { heroMailBodies, heroMailSubjects } from "@/lib/hero-ctas";
import { HeroEmailButton } from "@/components/HeroEmailButton";
import { CTAGroup } from "@/components/CTAGroup";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema } from "@/lib/schema";
import { pageHeroCopy } from "@/lib/page-hero-copy";
import { paths } from "@/lib/site-paths";
import { externalLinks } from "@/lib/constants";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  city: "",
  role: "General Application",
  resumeUrl: "",
  note: "",
  website: "",
};

const Careers = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/careers.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      let result: { success?: boolean; error?: string } = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok || !result.success) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      trackEvent("form_careers_success", { placement: "careers-form", role: formData.role });
      toast({
        title: "Application Submitted",
        description: "Our HR team will review your profile and reach out shortly.",
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      const msg =
        err instanceof Error && err.message && !err.message.startsWith("HTTP ")
          ? err.message
          : "Could not send your application right now. Please email info@zaftys.com or WhatsApp us.";
      toast({
        title: "Submission Failed",
        description: msg,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const positions = [
    {
      title: "Logistics & Supply Chain Executive",
      type: "Full-time",
      location: "Pan-India / Hybrid",
      requirements:
        "Manage FTL/container dispatches, lane planning, carrier coordination, and POD/GST close-outs across industrial corridors.",
      perks: ["Performance incentives", "Growth track", "TMS training"],
    },
    {
      title: "Dispatch & Operations Coordinator",
      type: "Full-time",
      location: "Amravati (HQ) / Hybrid",
      requirements:
        "Handle daily truck indents, weighbridge checks, e-Way Bill validity, and live trip tracking with plants and transporters.",
      perks: ["Shift stability", "Operations training", "Performance bonus"],
    },
    {
      title: "Business Development Manager (3PL & Enterprise)",
      type: "Full-time",
      location: "Mumbai / Pune / Remote",
      requirements:
        "Acquire manufacturing, steel, mining, cement, and EXIM accounts for contracted FTL/3PL lanes and ZAFTYS TMS.",
      perks: ["Uncapped commission", "Field allowance", "Leadership path"],
    },
    {
      title: "Sales Executive (TMS & Freight Solutions)",
      type: "Full-time",
      location: "Remote / Hybrid",
      requirements:
        "Drive demos and onboarding for transport offices, brokers, and SME fleets adopting ZAFTYS TMS and TranZfort.",
      perks: ["Incentive structure", "Flexible work", "Direct founder access"],
    },
    {
      title: "Marketing Intern (Paid Internship)",
      type: "Paid Internship",
      location: "Remote",
      requirements:
        "Work on B2B logistics content, LinkedIn/social campaigns, SEO research, email outreach, and growth experiments.",
      perks: ["Monthly stipend", "Certificate & LOR", "PPO opportunity"],
    },
    {
      title: "Supply Chain & BD Intern (Paid Internship)",
      type: "Paid Internship",
      location: "Remote / Hybrid",
      requirements:
        "Support lane pricing research, shipper lead generation, transporter onboarding, and live logistics operations.",
      perks: ["Monthly stipend", "Real ops exposure", "PPO opportunity"],
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.careers.title}
        description={pageSeo.careers.description}
        canonical="/careers"
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <PageHero
        badge={pageHeroCopy.careers.badge}
        title={pageHeroCopy.careers.h1}
        description={pageHeroCopy.careers.lead}
        imageSrc={heroCareers}
        imageAlt={pageHeroAlts.careers}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="accent">
            <a href="#open-positions">View Open Positions</a>
          </Button>
          <HeroEmailButton
            label="Email HR Team"
            variant="on-dark-outline"
            subject={heroMailSubjects.careers}
            body={heroMailBodies.careers}
          />
        </CTAGroup>
      </PageHero>

      {/* Why Join Us */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-6 text-navy">More than a job title.</h2>
            <p className="text-lg text-muted-foreground">
              Work on real industrial freight, supply chain growth, and pan-India B2B sales across major ports, manufacturing hubs, and transport networks.
            </p>
          </div>

          <div className="mb-12 rounded-2xl border border-accent/30 border-l-4 border-l-accent bg-white p-6 shadow-sm md:flex md:items-center md:justify-between md:gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                Commercial Truck &amp; Trailer Drivers · 100% Free
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                Looking for a Heavy Truck or Trailer Driver Job? Download TranZfort Free.
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-navy/80">
                No truck or RC verification required. Your optional Driving Licence upload is never public and only goes to the specific job owner you apply to.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 shrink-0 md:mt-0">
              <Button asChild size="lg" variant="accent">
                <a href={externalLinks.tranzfortPlayStore} target="_blank" rel="noopener noreferrer">
                  Download TranZfort App <ArrowRight className="ml-2" size={16} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline-brand">
                <Link to={paths.network.driverJobs}>Driver Jobs Guide</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Wellness", desc: "Health and safety support appropriate to role. Details during hiring." },
              { icon: TrendingUp, title: "Growth", desc: "Clear paths in supply chain operations, BD, sales, and growth marketing." },
              { icon: Trophy, title: "Rewards", desc: "Performance incentives, paid internship stipends, and recognition." },
              { icon: Users, title: "Culture", desc: "A supportive team rooted in ownership, speed, and operational discipline." },
            ].map((item, index) => (
              <Card
                key={index}
                className="rounded-xl border border-border bg-white text-center shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md"
              >
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface text-primary shadow-sm">
                    <item.icon size={22} />
                  </div>
                  <h3 className="mb-2 font-bold text-navy">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="section-padding bg-surface scroll-mt-28">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4 text-navy">Current openings</h2>
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
              Open roles across logistics operations, business development, B2B sales, and paid internships in marketing and supply chain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {positions.map((job) => (
              <Card
                key={job.title}
                className="flex h-full flex-col rounded-xl border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md"
              >
                <CardContent className="p-7 flex flex-col h-full">
                  <div className="mb-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                        job.type === "Paid Internship"
                          ? "bg-accent/10 text-accent"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      {job.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">{job.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
                    <Briefcase size={14} /> {job.location}
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {job.requirements}
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-navy">Perks:</p>
                    <div className="flex flex-wrap gap-2">
                      {job.perks.map((perk) => (
                        <span key={perk} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                          {perk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="accent"
                    className="mt-auto w-full"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, role: job.title }));
                      document.getElementById("careers-form")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="careers-form" className="section-padding scroll-mt-28 bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-heading font-bold mb-4">Apply to ZAFTYS</h2>
              <p className="text-gray-300">
                Select a role or submit a general application. Resume link is optional if you add a short note.
              </p>
            </div>

            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-8">
                <form className="space-y-5" onSubmit={handleSubmit}>
                  {/* Honeypot field - hidden from real users */}
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      id="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-200">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your full name"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-200">Phone / WhatsApp *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-200">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-gray-200">Current City</Label>
                      <Input
                        id="city"
                        placeholder="e.g. Mumbai, Pune, Delhi"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-gray-200">Role</Label>
                    <MonochromeSelect
                      id="role"
                      value={formData.role}
                      onChange={(value) => setFormData((prev) => ({ ...prev, role: value }))}
                      options={[
                        "General Application",
                        ...positions.map((pos) => `${pos.title} (${pos.type})`),
                      ]}
                      className="h-10 bg-navy border-white/20 text-white hover:bg-white/10"
                      ariaLabel="Select role"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resumeUrl" className="text-gray-200">
                      Resume / LinkedIn URL <span className="text-gray-400 font-normal">(optional)</span>
                    </Label>
                    <Input
                      id="resumeUrl"
                      type="url"
                      placeholder="https://linkedin.com/in/your-profile or Google Drive link"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      value={formData.resumeUrl}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="note" className="text-gray-200">
                      Brief Experience / Why ZAFTYS? <span className="text-gray-400 font-normal">(optional)</span>
                    </Label>
                    <Textarea
                      id="note"
                      rows={3}
                      placeholder="Share your background, availability, or internship goals."
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      value={formData.note}
                      onChange={handleChange}
                    />
                  </div>

                  <Button size="lg" variant="accent" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>Submitting... <Loader2 className="ml-2 h-4 w-4 animate-spin" /></>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
