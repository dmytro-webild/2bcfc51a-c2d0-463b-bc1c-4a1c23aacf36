import { useState } from "react";
import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import EnquiryModal from "@/components/ui/EnquiryModal";
import { Footprints, ArrowRight, Send } from "lucide-react";

export default function FootwearManufacturingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleEnquire = (prod: string) => {
    setSelectedProduct(prod);
    setModalOpen(true);
  };

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "name": "Footwear Sole Manufacturing Raw Materials & Polymers | AS Polychem",
      "description": "Leading supply of EVA with 18% VA / 28% VA, POE, TPR compounds, TPU granules, PU systems, Pass Microns Anti-Moisture Powder, and silicone mould release agents for shoe sole moulders across India.",
      "url": "https://aspolychem.org/industries/footwear-manufacturing"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aspolychem.org/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://aspolychem.org/industries" },
        { "@type": "ListItem", "position": 3, "name": "Footwear Manufacturing", "item": "https://aspolychem.org/industries/footwear-manufacturing" }
      ]
    }
  ];

  const footwearMaterials = [
    {
      name: "EVA Compound 18% & 28% Vinyl Acetate",
      category: "Foam Midsole & Sole Matrix",
      description: "Prime Ethylene Vinyl Acetate copolymers supplying high elasticity, light weight, and uniform cross-linked cell expansion for athletic midsoles and casual unit soles.",
      keySpecs: "VA Content: 18% / 28% | Melt Flow Index: 2.5–25 g/10min",
      applications: "Running Midsoles, Compression Sheets, Flip-Flops"
    },
    {
      name: "Polyolefin Elastomers (POE 8150 / 8200)",
      category: "Bounce & Impact Modifier",
      description: "Ethylene-octene copolymers used to modify EVA and PP compounds to significantly enhance bounce resilience, low-temperature flexibility, and compression set.",
      keySpecs: "Density: 0.868–0.870 g/cm³ | High Energy Return",
      applications: "Athletic Shoe Soles, Comfort Footwear, High-Bounce Pads"
    },
    {
      name: "Pass Microns Anti-Moisture Desiccant Powder",
      category: "Moisture Eliminator & Defect Fix",
      description: "Active calcium oxide anti-moisture desiccant powder designed to chemically neutralize humidity in mineral fillers, preventing surface blisters and micro-voids during molding.",
      keySpecs: "Active CaO Content: >85% | Eliminates Pre-Drying Needs",
      applications: "EVA Soles, Rubber Outsoles, TPR Compounds, PVC Sheets"
    },
    {
      name: "TPU Granules & Thermoplastic Rubber (TPR)",
      category: "High-Wear Soles & Studs",
      description: "Polyester and polyether TPU granules offering high clarity, oil resistance, and supreme flex life alongside SBS-based TPR unit sole compounds.",
      keySpecs: "Hardness Range: 65 Shore A – 75 Shore D",
      applications: "Safety Boot Outsoles, Cleats, Fashion Shoe Unit Soles"
    },
    {
      name: "Polyurethane (PU) Systems (Polyol & Isocyanate)",
      category: "Direct Injection Systems",
      description: "Dual-component PU systems formulation for direct injection safety footwear, high-density ergonomic outsoles, and soft footbeds.",
      keySpecs: "Free Isocyanate NCO %: 18%–24% | High Hydrolysis Resistance",
      applications: "Safety Boots, Ergonomic Insoles, Executive Soles"
    },
    {
      name: "Wacker Silicone Release Emulsions & Mould Care",
      category: "Demolding Auxiliaries",
      description: "Water-based silicone release emulsions (35% & 60% active content) for effortless demolding of EVA foam, PU soles, and TPR unit soles without build-up.",
      keySpecs: "Non-Ionic Silicone Emulsion | Dilutable 1:50 in Water",
      applications: "EVA Compression Moulds, PU Direct Injection Aluminum Moulds"
    }
  ];

  return (
    <>
      <SEO
        title="Footwear Sole Manufacturing Raw Materials | EVA, TPR, PU & Rubber | AS Polychem"
        description="Premier supplier of footwear raw materials in India: EVA with 18% VA / 28% VA, POE modifiers, TPR, TPU, PU systems, Pass Microns Anti-Moisture Powder, and Silicone release emulsions. Agra & Kanpur."
        canonical="https://aspolychem.org/industries/footwear-manufacturing"
        keywords="Footwear raw materials supplier India, EVA compound supplier India, TPR supplier India, TPU supplier India, Pass Microns anti moisture powder, footwear chemical distributor, AS Polychem footwear"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] mb-4">
            <Footprints className="w-4 h-4" />
            <span>Core Focus Sector • Footwear Compounding & Sole Moulders</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] [font-family:var(--font-heading)] font-bold leading-[1.02] tracking-[-0.04em] max-w-[17em] text-foreground">
            Footwear Sole Manufacturing Raw Materials
          </h1>
          <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            As our foundational core specialization since 1998, AS Polychem supplies 78 catalogue product lines encompassing over 350+ material grades engineered specifically for footwear sole manufacturers across Pan India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleEnquire("Footwear Raw Material Sample Package")}
              className="btn-primary min-h-[3rem] px-6"
            >
              <span className="btn-label flex items-center gap-2">
                <Send className="w-4 h-4" />
                Inquire Footwear Raw Material Bulk Quote
              </span>
            </button>
            <a href="/products" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">View Footwear Catalogue</span>
            </a>
          </div>
        </div>
      </section>

      {/* Material Breakdown */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-2">
              Primary Footwear Polymer Solutions
            </span>
            <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] font-bold tracking-[-0.04em] text-foreground">
              Complete Raw Material Range for Footwear Sole Producers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {footwearMaterials.map((mat, idx) => (
              <div key={idx} className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card border border-border">
                <div>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-1">
                    {mat.category}
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-2 [font-family:var(--font-heading)] tracking-[-0.03em]">{mat.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{mat.description}</p>
                  <div className="p-3 rounded-[var(--radius)] bg-background border border-border font-mono text-[0.7rem] text-accent mb-3">
                    ⚙️ Technical Spec: {mat.keySpecs}
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[0.7rem] text-muted-foreground font-mono">Uses: {mat.applications}</span>
                  <button
                    onClick={() => handleEnquire(mat.name)}
                    className="inline-flex items-center gap-1 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent hover:underline cursor-pointer"
                  >
                    Enquire This Grade <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Direct Footwear Technical Consultation"
          title="Discuss Footwear Compounding with AS Polychem Engineers"
          description="Request sample bags, melt flow specifications, or custom color matching for EVA, TPR, and PU compounding. Agra Office & Kanpur Office."
        />
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProduct={selectedProduct}
        title={`Inquire About ${selectedProduct || "Footwear Raw Materials"}`}
        subtitle="Our footwear compounding team in Agra & Kanpur will provide specifications, bulk pricing, and COA datasheets."
      />
    </>
  );
}
