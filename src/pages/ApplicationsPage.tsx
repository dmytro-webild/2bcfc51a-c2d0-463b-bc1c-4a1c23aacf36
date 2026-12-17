import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Cpu, ShieldAlert, Sparkles, Layers, Award, ArrowRight } from "lucide-react";

export default function ApplicationsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Footwear Raw Material Applications",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Thermoplastic Rubber (TPR) Outsole Compounding" },
        { "@type": "ListItem", "position": 2, "name": "Microcellular EVA Injection & Compression Midsoles" },
        { "@type": "ListItem", "position": 3, "name": "High-Abrasion Vulcanized Rubber Outsoles (DVP)" },
        { "@type": "ListItem", "position": 4, "name": "Polyurethane (PU) Direct Injection Safety Footwear" },
        { "@type": "ListItem", "position": 5, "name": "Lightweight High-Rebound Cushioning (POE & SBS Modified)" },
        { "@type": "ListItem", "position": 6, "name": "Microcellular EVA Expansion Sheets & Flip-Flops" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://aspolychem.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://aspolychem.org/applications"
        }
      ]
    }
  ];

  const applications = [
    {
      icon: Cpu,
      title: "1. Thermoplastic Rubber (TPR) Unit Outsoles",
      subtitle: "Casual, dress & fashion shoe unit soles",
      description: "TPR compounds formulated with SBS block copolymers, plasticizers, and mineral fillers provide excellent rubber-like elasticity, clear translucency, superior wet slip resistance, and easy injection molding processability.",
      keyStats: "Hardness: 50–75 Shore A | High Slip Resistance | 100% Recyclable",
      recommended: ["SBS Dry & Transparent", "KLJ Plasticizers", "Titanium Dioxide", "Pass Microns Anti-Moisture Powder"]
    },
    {
      icon: Layers,
      title: "2. Microcellular EVA Foamed Midsoles & Soles",
      tagline: "Athletic, running & comfort footwear midsoles",
      description: "Cross-linked EVA foam formulations using EVA with 18% VA or EVA with 28% VA blended with Polyolefin Elastomers (POE) deliver feather-light cushioning, low compression set, and high energy return.",
      keyStats: "Density: 0.15–0.35 g/cm³ | High Bounce Resilience | Low Shrinkage",
      recommended: ["EVA with 18% VA & EVA with 28% VA", "POE 8150 / POE 8200", "ADC Blowing Agent", "Zinc Stearate & Stearic Acid"]
    },
    {
      icon: Award,
      title: "3. High-Abrasion Vulcanized Rubber Outsoles",
      tagline: "Work boots, outdoor hiking & DVP vulcanized shoes",
      description: "Compounded SBR/PBR/RMA rubber matrices reinforced with high-purity Precipitated Silica and Carbon Black for maximum DIN abrasion endurance, flex resistance, and tear strength.",
      keyStats: "DIN Abrasion: <100 mm³ | Flex Life: >150,000 Cycles | Oil Resistance",
      recommended: ["SBR 1502 / PBR 1220", "Precipitated Silica", "Carbon Black N330", "Sulfur & CBS / MBTS Accelerators"]
    },
    {
      icon: ShieldAlert,
      title: "4. Polyurethane (PU) Direct Injection Safety Footwear",
      tagline: "Industrial work boots & ergonomic ergonomic soles",
      description: "Dual-density polyurethane polyol and isocyanate systems engineered for high oil, chemical, and electric hazard resistance in industrial safety footwear.",
      keyStats: "Dual Density Systems | Hydrolysis Resistance | High Impact Absorption",
      recommended: ["Rymbal PU Polyol & Isocyanate Systems", "Wacker Silicone Release", "Anti-Static Additives"]
    },
    {
      icon: Sparkles,
      title: "5. Microcellular EVA Sheets & Flip-Flop Soles",
      tagline: "Slipper sheets, sandals & beachwear soles",
      description: "Expanded foam sheets produced via compression press lines utilizing precise blowing agent activation and anti-moisture desiccant powder to guarantee pinhole-free smooth skin surfaces.",
      keyStats: "Pinhole-Free Surface | Consistent Thickness | Bright Color Pigmentation",
      recommended: ["EVA with 18% VA", "Pass Microns Anti-Moisture Powder", "DNPT / ADC Blowing Agents", "Color Masterbatches"]
    }
  ];

  return (
    <>
      <SEO
        title="Footwear & Compounding Applications | Shoe Soles, EVA & Rubber | AS Polychem"
        description="Discover application-specific raw material solutions for TPR soles, EVA midsoles, Rubber outsoles, PU footwear systems, safety shoes, and microcellular sheets."
        canonical="https://aspolychem.org/applications"
        keywords="footwear applications, TPR outsole compound, EVA midsole raw materials, rubber outsole compounding, PU safety footwear chemicals, AS Polychem applications"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu className="w-4 h-4" />
            <span>End-Use Footwear Compounding Applications</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            Raw Material Applications for Footwear & Elastomers
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Matching the right polymer ratio, curative system, and filler particle size to specific footwear manufacturing processes (Injection, Compression, Extrusion, or Direct Vulcanization).
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/products" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">Match Raw Materials by Product</span>
            </a>
            <a href="/contact-us" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Consult Compounding Team</span>
            </a>
          </div>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applications.map((app, idx) => {
              const IconComp = app.icon;
              return (
                <div key={idx} className="card p-6 md:p-8 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center text-accent shrink-0">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold block">
                          {app.tagline || app.subtitle}
                        </span>
                        <h2 className="text-[length:var(--text-h3)] font-bold text-foreground">{app.title}</h2>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{app.description}</p>

                    <div className="p-3 rounded-lg bg-background/80 border border-border/50 text-xs font-mono font-medium text-accent mb-4">
                      🎯 Key Metrics: {app.keyStats}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/40">
                    <h3 className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                      Recommended AS Polychem Raw Materials:
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {app.recommended.map((rec, rIdx) => (
                        <span key={rIdx} className="px-2.5 py-1 rounded-md bg-accent/10 text-accent font-mono text-[0.7rem] font-semibold border border-accent/20">
                          {rec}
                        </span>
                      ))}
                    </div>
                    <a href="/contact-us" className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-accent hover:underline">
                      Request Technical Datasheet <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Custom Application Formulation Assistance"
          title="Connect with AS Polychem Technical Application Desk"
          description="Troubleshoot sole defects, optimize density, or adjust Shore A hardness with our compounding specialists. Agra Office & Kanpur Office."
        />
      </div>
    </>
  );
}
