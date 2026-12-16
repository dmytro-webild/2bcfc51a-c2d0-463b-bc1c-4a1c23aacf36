import { useState } from "react";
import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import EnquiryModal from "@/components/ui/EnquiryModal";
import { Wrench, ArrowRight, Send } from "lucide-react";

export default function IndustrialManufacturingPage() {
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
      "name": "Industrial Manufacturing Raw Materials & Polymer Compounding | AS Polychem",
      "description": "B2B raw material supply for industrial manufacturing, cable sheathing, plastics masterbatch, adhesives, structural sealants, and heavy duty seals.",
      "url": "https://aspolychem.org/industries/industrial-manufacturing"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aspolychem.org/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://aspolychem.org/industries" },
        { "@type": "ListItem", "position": 3, "name": "Industrial Manufacturing", "item": "https://aspolychem.org/industries/industrial-manufacturing" }
      ]
    }
  ];

  const industrialMaterials = [
    {
      name: "PVC Resin (K-57 / K-67) & Plasticizers (DOP / DOTP)",
      category: "Vinyl & Sheathing Polymers",
      description: "High-purity suspension PVC resins paired with primary DOP and non-phthalate DOTP plasticizers for flexible cable extrusion and industrial tubing.",
      keySpecs: "K-Value: 57 / 67 | Plasticizer Absorption: High Efficiency",
      applications: "Cable Insulation, Industrial Hoses, Flexible PVC Profiles"
    },
    {
      name: "Coated & Uncoated Calcium Carbonate (CaCO3)",
      category: "Mineral Filler & Density Modifier",
      description: "Ultra-fine micronized calcium carbonate surface-treated with stearic acid for seamless dispersion in PP, PE, PVC, and EVA masterbatch formulations.",
      keySpecs: "Mesh Size: 800–2500 Mesh | Whiteness: >96%",
      applications: "Plastic Masterbatches, PVC Pipes, EVA Sheets, Rubber Compounds"
    },
    {
      name: "Rutile Titanium Dioxide (TiO2) & Pigments",
      category: "Opacifying & Colorant Pigments",
      description: "High-tinting strength Rutile TiO2 with excellent weatherability and dispersion for plastic masterbatches, footwear compounds, and coatings.",
      keySpecs: "TiO2 Content: >94% | Organic Surface Treatment",
      applications: "White Masterbatch, Footwear Soles, PVC Extrusions"
    },
    {
      name: "Polychloroprene & Synthetic Adhesive Resins",
      category: "Adhesives & Bonding Resins",
      description: "Synthetic polymers, SBS rubbers, and tackifying resins engineered for industrial rubber cement, footwear sole bonding adhesives, and PU contact glues.",
      keySpecs: "Solvent Solubility: High | Tackifying Resins Included",
      applications: "Footwear Cementing, Industrial Rubber Bonding, Lamination"
    }
  ];

  return (
    <>
      <SEO
        title="Industrial Manufacturing Raw Materials & Chemicals | AS Polychem India"
        description="Raw material supplier for industrial manufacturing: PVC resin, DOP/DOTP plasticizers, Calcium Carbonate, TiO2, TPU, NBR seals & adhesive resins. Agra & Kanpur."
        canonical="https://aspolychem.org/industries/industrial-manufacturing"
        keywords="Industrial manufacturing raw materials, PVC resin supplier India, Plasticizer supplier DOP DOTP, Calcium carbonate supplier, Titanium dioxide rutile, AS Polychem industrial"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] mb-4">
            <Wrench className="w-4 h-4" />
            <span>Industrial Manufacturing • Sheathing & Masterbatch Sectors</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] [font-family:var(--font-heading)] font-bold leading-[1.02] tracking-[-0.04em] max-w-[17em] text-foreground">
            Industrial Manufacturing Raw Material Solutions
          </h1>
          <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Supporting industrial plastic compounders, wire & cable extruders, masterbatch plants, and adhesive formulators with high-purity chemical and polymer raw materials across India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleEnquire("Industrial Manufacturing Raw Material Package")}
              className="btn-primary min-h-[3rem] px-6"
            >
              <span className="btn-label flex items-center gap-2">
                <Send className="w-4 h-4" />
                Inquire Industrial Raw Materials Bulk Quote
              </span>
            </button>
            <a href="/products" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">View Product Catalogue</span>
            </a>
          </div>
        </div>
      </section>

      {/* Material Breakdown */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-2">
              Industrial Chemical Solutions
            </span>
            <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] font-bold tracking-[-0.04em] text-foreground">
              Chemical & Polymer Sourcing for General Manufacturing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industrialMaterials.map((mat, idx) => (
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
          label="Custom Industrial Sourcing Consultation"
          title="Connect with AS Polychem Industrial Technical Desk"
          description="Inquire about contract supply, plasticizer drums, or bulk filler deliveries from our Agra & Kanpur distribution centers."
        />
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProduct={selectedProduct}
        title={`Inquire About ${selectedProduct || "Industrial Raw Materials"}`}
        subtitle="Our industrial chemical desk in Agra & Kanpur will provide specifications, bulk pricing, and delivery schedules."
      />
    </>
  );
}
