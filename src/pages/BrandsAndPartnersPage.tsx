import SEO from "@/components/SEO";
import PartnerLogos from "@/components/sections/partners/PartnerLogos";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { ShieldCheck, Award, Globe, Building, ArrowRight } from "lucide-react";

export default function BrandsAndPartnersPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "AS Polychem Authorized Brand Partners",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "KLJ Group (TPR, EVA & Plasticizers)" },
        { "@type": "ListItem", "position": 2, "name": "Rymbal (Polyurethane Systems)" },
        { "@type": "ListItem", "position": 3, "name": "Pass Microns (Calcium Carbonate & Anti-Moisture Powder)" },
        { "@type": "ListItem", "position": 4, "name": "APAR Industries (Specialty Oils)" },
        { "@type": "ListItem", "position": 5, "name": "Ajanta Group (Blowing Agents)" },
        { "@type": "ListItem", "position": 6, "name": "LG Chem (EVA, POE, SBS)" },
        { "@type": "ListItem", "position": 7, "name": "LOTTE Chemical (EVA)" },
        { "@type": "ListItem", "position": 8, "name": "PCBL Chemical (Carbon Black)" },
        { "@type": "ListItem", "position": 9, "name": "Wacker (Silicone Emulsion)" },
        { "@type": "ListItem", "position": 10, "name": "Godrej Industries (Stearic Acid)" },
        { "@type": "ListItem", "position": 11, "name": "Reliance Industries (LDPE, HDPE, LLDPE)" },
        { "@type": "ListItem", "position": 12, "name": "Pidilite Industries (Pigments)" }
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
          "name": "Brands & Partners",
          "item": "https://aspolychem.org/brands-and-partners"
        }
      ]
    }
  ];

  const brandHighlights = [
    {
      name: "KLJ Group",
      category: "TPR, EVA & Plasticizers",
      description: "India's premier plasticizer and polymer manufacturer. AS Polychem distributes genuine KLJ plasticizers, primary EVA grades, and TPR raw material compounds across footwear clusters.",
      website: "https://www.kljgroup.com/"
    },
    {
      name: "Rymbal",
      category: "Polyurethane (PU) Systems",
      description: "Leading specialist in high-performance polyurethane systems for direct injection safety footwear, casual PU soles, and ergonomic midsoles.",
      website: "https://rymbal.com/"
    },
    {
      name: "Pass Microns",
      category: "Calcium Carbonate & Anti-Moisture Powder",
      description: "Pioneering producer of active calcium oxide desiccant powders that eliminate moisture porosity, blisters, and surface imperfections in rubber and EVA molding.",
      website: "https://www.passmicrons.com/"
    },
    {
      name: "APAR Industries",
      category: "Specialty Oils & Rubber Process Oils",
      description: "Global producer of high-viscosity naphthenic and paraffinic rubber processing oils ensuring consistent filler dispersion and compound softness.",
      website: "https://apar.com/"
    },
    {
      name: "Ajanta Group - Ajanta Polymers",
      category: "Blowing Agents & Foaming Powders",
      description: "Leading manufacturer of Azodicarbonamide (ADC) and chemical blowing agents producing uniform microcellular foam structures in EVA sheets.",
      website: "https://www.ajantagroup.in/ajanta-polymers-limited.html"
    },
    {
      name: "LG Chem & LOTTE Chemical",
      category: "EVA & Polyolefin Elastomers (POE)",
      description: "World-class polymer giants supplying high-purity EVA resins (18% and 28% VA content) and POE modifiers for high-rebound cushioning soles.",
      website: "https://www.lgchem.com/"
    }
  ];

  return (
    <>
      <SEO
        title="Authorized Brand Partners & Global Manufacturers | AS Polychem"
        description="AS Polychem is an authorized distributor and partner for 26+ top chemical & polymer brands including KLJ Group, Rymbal, Pass Microns, APAR, Ajanta, LG Chem, Lotte, PCBL, Wacker, Pidilite, Godrej, and Reliance."
        canonical="https://aspolychem.org/brands-and-partners"
        keywords="AS Polychem partners, KLJ Group distributor, Rymbal PU, Pass Microns anti moisture, Apar specialty oils, LG Chem EVA, Wacker silicone emulsion, chemical partners India"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Globe className="w-4 h-4" />
            <span>26+ Authorized Brand Distributorships</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            Authorized Global Brand Partners & Supply Network
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            AS Polychem holds direct authorized distribution relationships with over 26 leading national and international chemical and polymer manufacturers. We guarantee 100% genuine products, batch consistency, and mill-direct pricing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#partners" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">View All 26+ Partners</span>
            </a>
            <a href="/contact-us" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Inquire Brand Datasheets</span>
            </a>
          </div>
        </div>
      </section>

      {/* Partner Values & Guarantees */}
      <section className="py-[var(--section-space)] bg-background/50 border-b border-border/30">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <ShieldCheck className="w-8 h-8 text-accent mb-4" />
              <h2 className="text-[length:var(--text-h3)] font-bold mb-2">100% Genuine Brand Assurance</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct plant shipments and original manufacturer packaging guarantee that every bag, drum, or lot of raw material is authentic and unadulterated.
              </p>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <Award className="w-8 h-8 text-accent mb-4" />
              <h2 className="text-[length:var(--text-h3)] font-bold mb-2">Batch-to-Batch Quality Certificates</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We supply complete Certificates of Analysis (COA), Technical Datasheets (TDS), and MSDS documentation for every batch distributed.
              </p>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <Building className="w-8 h-8 text-accent mb-4" />
              <h2 className="text-[length:var(--text-h3)] font-bold mb-2">Dual Distribution Logistics</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Buffer stock maintained at both Agra Office and Kanpur Office guarantees prompt dispatch across North India and all major national footwear clusters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Brand Logos Grid */}
      <div id="partners">
        <PartnerLogos
          label="Authorized National & International Network"
          title="Our Reliable Brand Partners"
          description="Click any brand partner below to learn more about their footwear chemical specialties or request official technical datasheets."
        />
      </div>

      {/* Key Partner Breakdown Cards */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Deep-Dive Distributorships
            </span>
            <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight">
              Featured Brand Distributorship Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandHighlights.map((brand, idx) => (
              <div key={idx} className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-[0.7rem] uppercase font-bold tracking-wider mb-3">
                    {brand.category}
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-bold mb-2 text-foreground">{brand.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{brand.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                  <a href="/contact-us" className="text-xs font-mono font-semibold text-accent hover:underline inline-flex items-center gap-1">
                    Inquire Brand Stock <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Inquire Authorized Brand Stock"
          title="Connect with AS Polychem Sales Desk"
          description="Request official brand datasheets, certificates of analysis (COA), or factory-direct pricing for any of our 26+ partner brands."
        />
      </div>
    </>
  );
}
