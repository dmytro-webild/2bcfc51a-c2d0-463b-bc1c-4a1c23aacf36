import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Factory, Footprints, Car, Layers, Flame, Cable, CheckCircle2, ArrowRight } from "lucide-react";

export default function IndustriesPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Industries Served by AS Polychem Raw Materials",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Footwear & Shoe Sole Manufacturing (TPR, EVA, Rubber, PU)" },
        { "@type": "ListItem", "position": 2, "name": "Industrial Molded Rubber Goods & Seals" },
        { "@type": "ListItem", "position": 3, "name": "Automotive Rubber Components & Bushings" },
        { "@type": "ListItem", "position": 4, "name": "Plastics, Masterbatches & Polymer Compounding" },
        { "@type": "ListItem", "position": 5, "name": "Adhesives, Sealants & Footwear Cementing" },
        { "@type": "ListItem", "position": 6, "name": "Cable & Wire Insulation Compounds" }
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
          "name": "Industries",
          "item": "https://aspolychem.org/industries"
        }
      ]
    }
  ];

  const industries = [
    {
      icon: Footprints,
      title: "1. Footwear & Shoe Sole Manufacturing",
      tagline: "Core Focus Sector (TPR, EVA, Rubber, PU, PVC)",
      description: "As our core specialization since 1998, we supply 78 core product categories covering 350+ material grades tailored specifically for footwear sole molders, compression sheet pressers, and unit sole manufacturers across Pan India.",
      materials: ["Natural & Synthetic Rubbers (SBR, PBR, NBR)", "EVA 18% / 28% & POE 8150/8200", "Polyurethane (PU) Systems", "Pass Microns Anti-Moisture Powder", "Silicone Emulsions & Mold Release Sprays"]
    },
    {
      icon: Factory,
      title: "2. Industrial Molded Rubber Goods & Seals",
      tagline: "Gaskets, Hoses, Conveyor Belts & Anti-Vibration Pads",
      description: "Extensive chemical inventory supporting industrial rubber compounders formulating durable hydraulic seals, anti-vibration mounts, gasket sheets, and heavy-duty conveyor belting.",
      materials: ["SBR, PBR, NBR & EPDM Rubbers", "High-Structure Carbon Black (N330, N550)", "Precipitated Silica & Silane Agents", "Sulfur & Accelerator Vulcanizing Systems", "Naphthenic Rubber Processing Oils"]
    },
    {
      icon: Car,
      title: "3. Automotive Rubber & Elastomeric Trim",
      tagline: "High-temperature bushings, weatherstrips & seals",
      description: "High-purity raw materials meeting rigorous automotive elastomeric specifications for compression set resistance, ozone endurance, and thermal stability.",
      materials: ["EPDM & Butyl Rubber", "Magnesium Oxide & Zinc Oxide", "Specialty Carbon Black & Fillers", "TMQ & Anti-Ozonants", "Peroxide & Sulfur Curatives"]
    },
    {
      icon: Layers,
      title: "4. Plastics & Masterbatch Compounding",
      tagline: "Color masterbatches, filler compounds & modifiers",
      description: "Chemical auxiliaries, titanium dioxide, high-tint pigments, and mineral fillers for plastic compounding plants producing color masterbatches, calcium carbonate masterbatches, and impact modifiers.",
      materials: ["Calcium Carbonate (Coated & Uncoated)", "Titanium Dioxide (Rutile)", "Organic & Inorganic Pigments", "Stearic Acid & Zinc Stearate Lubricants", "Polyethylene Waxes"]
    },
    {
      icon: Flame,
      title: "5. Adhesives, Sealants & Footwear Cementing",
      tagline: "PU Adhesives, polychloroprene cements & tackifiers",
      description: "Essential chemical ingredients for formulation of footwear cementing adhesives, contact rubber adhesives, structural PU sealants, and hot-melt adhesives.",
      materials: ["Synthetic Polymers (SBS, TPU, NBR)", "Petroleum & Coumarone Tackifying Resins", "Zinc Oxide & Magnesium Oxide Activators", "Solvent Modifiers & Anti-Aging Agents"]
    },
    {
      icon: Cable,
      title: "6. Wire, Cable & Hose Insulation Compounds",
      tagline: "Flexible PVC & Rubber Sheathing Materials",
      description: "Raw material options for extruders producing flame-retardant PVC cable compounds, rubber cable sheathing, and heavy industrial hoses.",
      materials: ["PVC Resin & Plasticizers (DOP, DOTP)", "Calcium Carbonate & Clay Fillers", "Zinc Stearate & Stabilizers", "Paraffin & MC Waxes"]
    }
  ];

  return (
    <>
      <SEO
        title="Industries Served | Footwear, Rubber & Polymer Compounding | AS Polychem"
        description="AS Polychem supplies raw materials to Footwear Sole Manufacturers, Rubber Goods Producers, Automotive Rubber Molders, Adhesives & Masterbatch Compounders across Pan India."
        canonical="https://aspolychem.org/industries"
        keywords="footwear industry raw materials, rubber goods chemicals, automotive rubber supplier, plastic compounding additives, footwear adhesive chemicals, AS Polychem industries"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Factory className="w-4 h-4" />
            <span>Industrial & Manufacturing Sectors</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            Industries & Sectors Powered by AS Polychem
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            While footwear sole manufacturing remains our foundational core expertise, AS Polychem delivers certified polymers, rubbers, and chemical raw materials to diverse B2B compounding industries across India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/raw-materials" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">Explore Raw Material Range</span>
            </a>
            <a href="/contact-us" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Consult Industry Specialist</span>
            </a>
          </div>
        </div>
      </section>

      {/* Industry Breakdown Grid */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <div key={idx} className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center text-accent mb-4">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold block mb-2">
                      {ind.tagline}
                    </span>
                    <h2 className="text-[length:var(--text-h3)] font-bold mb-3 text-foreground">{ind.title}</h2>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">{ind.description}</p>
                  </div>

                  <div className="pt-4 border-t border-border/40">
                    <h3 className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                      Primary Raw Materials Supplied:
                    </h3>
                    <ul className="space-y-1">
                      {ind.materials.map((mat, mIdx) => (
                        <li key={mIdx} className="flex items-center gap-1.5 text-xs text-foreground/90">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span className="truncate">{mat}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="/contact-us" className="mt-4 inline-flex items-center gap-1 text-xs font-mono font-semibold text-accent hover:underline">
                      Inquire Industry Solutions <ArrowRight className="w-3 h-3" />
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
          label="Custom Industry Compounding Consultation"
          title="Connect with AS Polychem Industry Specialists"
          description="Speak with our polymer engineers for custom raw material blending, volume contract pricing, and technical datasheets. Agra Office & Kanpur Office."
        />
      </div>
    </>
  );
}
