import { useState } from "react";
import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import EnquiryModal from "@/components/ui/EnquiryModal";
import { Factory, ArrowRight, Send } from "lucide-react";

export default function RubberManufacturingPage() {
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
      "name": "Rubber Manufacturing Raw Materials & Compounding Solutions | AS Polychem",
      "description": "Comprehensive guide and raw material supply for rubber manufacturers, gasket producers, automotive moulders, and shoe outsole compounders in India.",
      "url": "https://aspolychem.org/industries/rubber-manufacturing"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aspolychem.org/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://aspolychem.org/industries" },
        { "@type": "ListItem", "position": 3, "name": "Rubber Manufacturing", "item": "https://aspolychem.org/industries/rubber-manufacturing" }
      ]
    }
  ];

  const rubberMaterials = [
    {
      name: "Styrene Butadiene Rubber (SBR 1502 / SBR 1712)",
      category: "Synthetic Rubber Matrix",
      description: "General purpose emulsion-polymerized SBR providing excellent tensile strength, abrasion resistance, and flex-crack endurance for footwear outsoles, automotive bushings, and conveyor belts.",
      keySpecs: "Styrene content: 23.5% | Mooney Viscosity ML 1+4 @ 100°C: 45–55",
      applications: "Shoe Outsoles, Gaskets, Hoses, Conveyor Belting, Tires"
    },
    {
      name: "Polybutadiene Rubber (PBR 9000 / High-Cis)",
      category: "Elastomeric Resilience Modifier",
      description: "High-cis 1,4-polybutadiene delivering superior resilience, low hysteresis loss, and low-temperature elasticity when blended with SBR or Natural Rubber.",
      keySpecs: "Cis-1,4 content: >96% | DIN Abrasion Reduction: up to 30%",
      applications: "High-Abrasion Soles, Industrial Mounts, Solid Tires"
    },
    {
      name: "Acrylonitrile Butadiene Rubber (NBR 3345 / 3350)",
      category: "Oil & Fuel Resistant Elastomer",
      description: "Medium and high-acrylonitrile rubber grade engineered for outstanding resistance to petroleum oils, greases, hydraulic fluids, and elevated thermal wear.",
      keySpecs: "ACN Content: 33%–45% | Superior Swell Resistance in Oils",
      applications: "Hydraulic Seals, Oil-Resistant Soles, O-Rings, Fuel Hoses"
    },
    {
      name: "EPDM Rubber (Ethylene Propylene Diene Monomer)",
      category: "Ozone & Weathering Elastomer",
      description: "Terpolymer rubber featuring extraordinary resistance to atmospheric weathering, UV radiation, ozone degradation, and steam aging.",
      keySpecs: "Ethylene content: 55%–70% | Mooney Viscosity: 40–80",
      applications: "Automotive Weatherstripping, Hose Covers, Roofing Sheets"
    },
    {
      name: "Furnace Carbon Black (N330 / N550 / N660)",
      category: "Reinforcing Filler",
      description: "High-structure reinforcing carbon black for increasing tensile modulus, tear resistance, and hardness in vulcanized rubber compounds.",
      keySpecs: "Iodine Absorption: 43–82 g/kg | NSA Surface Area: 35–80 m²/g",
      applications: "Tire Treads, Industrial Rubber Profiles, Black Soles"
    },
    {
      name: "Precipitated Silica & Silane Coupling Agents",
      category: "Non-Black Reinforcing Agent",
      description: "High-purity amorphous synthetic silica designed for non-black rubber compounding to achieve high tear resistance without color staining.",
      keySpecs: "BET Surface Area: 165–190 m²/g | SiO2 Purity: >98%",
      applications: "Translucent Soles, Color Rubber Articles, Footwear Outsoles"
    }
  ];

  return (
    <>
      <SEO
        title="Rubber Manufacturing Raw Materials & Compounding | AS Polychem India"
        description="Dedicated rubber manufacturing raw material solutions: SBR 1502/1712, PBR 9000, NBR, EPDM, Carbon Black, Zinc Oxide, Silica & Curatives. Agra & Kanpur hubs."
        canonical="https://aspolychem.org/industries/rubber-manufacturing"
        keywords="Rubber manufacturing raw materials, SBR rubber supplier India, NBR rubber supplier, EPDM rubber distributor India, Carbon black supplier India, Zinc oxide supplier India, Rubber compounding chemicals, AS Polychem rubber"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] mb-4">
            <Factory className="w-4 h-4" />
            <span>Dedicated Industry Deep-Dive • Rubber Compounding</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] [font-family:var(--font-heading)] font-bold leading-[1.02] tracking-[-0.04em] max-w-[17em] text-foreground">
            Rubber Manufacturing & Vulcanization Raw Materials
          </h1>
          <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            AS Polychem supplies certified synthetic rubbers (SBR, PBR, NBR, EPDM), carbon blacks, zinc oxides, precipitated silicas, sulfur curatives, and processing aids to rubber processors and shoe sole moulders across India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleEnquire("Rubber Manufacturing Raw Material Package")}
              className="btn-primary min-h-[3rem] px-6"
            >
              <span className="btn-label flex items-center gap-2">
                <Send className="w-4 h-4" />
                Inquire Rubber Materials Bulk Quote
              </span>
            </button>
            <a href="/products" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">View Rubber Catalogue</span>
            </a>
          </div>
        </div>
      </section>

      {/* Material Breakdown */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-2">
              Key Polymer & Filler Offerings
            </span>
            <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] font-bold tracking-[-0.04em] text-foreground">
              Essential Polymers & Chemicals for Rubber Moulders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rubberMaterials.map((mat, idx) => (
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
          label="Rubber Compounding Technical Consultation"
          title="Discuss Rubber Formulations with AS Polychem"
          description="Inquire about SBR 1502/1712, PBR 9000, Carbon Black grades (N330/N550), or Zinc Oxide test reports from our Agra & Kanpur technical desks."
        />
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProduct={selectedProduct}
        title={`Inquire About ${selectedProduct || "Rubber Raw Materials"}`}
        subtitle="Our elastomeric compounding team in Agra & Kanpur will provide specifications, bulk pricing, and COA datasheets."
      />
    </>
  );
}
