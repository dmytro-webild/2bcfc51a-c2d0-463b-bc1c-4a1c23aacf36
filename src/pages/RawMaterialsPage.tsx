import SEO from "@/components/SEO";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Layers, FlaskConical, ShieldCheck, Droplet, Sparkles, Box, ArrowRight } from "lucide-react";

export default function RawMaterialsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "AS Polychem Footwear Raw Material Categories",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Natural & Synthetic Rubbers, Polymers (RMA, SBR, PBR, NBR, EVA, POE, SBS)",
          "url": "https://aspolychem.org/raw-materials#rubbers-polymers"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fillers, Activators & Colourants (Calcium Carbonate, Pass Microns Anti-Moisture Powder, Silica, Carbon Black)",
          "url": "https://aspolychem.org/raw-materials#fillers-colourants"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Curatives & Sulphur Systems (Sulphur, Accelerators, Zinc Stearate, Stearic Acid)",
          "url": "https://aspolychem.org/raw-materials#curatives"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Plasticizers, Tackifiers & Oils (RPO, Naphthenic, Paraffinic Oils)",
          "url": "https://aspolychem.org/raw-materials#plasticizers"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Silicone Emulsions & Mould Release Agents (Wacker Silicone, Mould Cleaners)",
          "url": "https://aspolychem.org/raw-materials#silicone-release"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Speciality Additives & Blowing Agents (DNPT, ADC, Cork Granules, UV Stabilizers)",
          "url": "https://aspolychem.org/raw-materials#specialty-additives"
        }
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
          "name": "Raw Materials",
          "item": "https://aspolychem.org/raw-materials"
        }
      ]
    }
  ];

  const categories = [
    {
      id: "rubbers-polymers",
      icon: Layers,
      title: "1. Natural & Synthetic Rubbers, Polymers",
      tagline: "High-grade polymer bases for outsoles, midsoles & unit soles",
      items: [
        "Natural Rubber (RMA 1 / RMA 3 / RMA 4 / RMA 5)",
        "Styrene Butadiene Rubber (SBR 1502 / SBR 1712)",
        "Polybutadiene Rubber (PBR 1220)",
        "Nitrile Rubber (NBR 3305 / NBR 3345)",
        "Ethylene Vinyl Acetate (EVA with 18% VA & EVA with 28% VA Content)",
        "Polyolefin Elastomers (POE 8150 / POE 8200)",
        "Styrene-Butadiene-Styrene Block Copolymers (SBS Dry & Transparent)",
        "TPR, TPU & TPE Ready-to-Mold Compounds",
        "PVC Resin & PVC Custom Compounds",
        "HIPS, GPPS, EPDM, Butyl Rubber & Silicone Rubbers"
      ],
      description: "Polymers form the structural backbone of footwear sole compounding. We supply certified polymers engineered for superior flex resistance, high abrasion stability, energy return, and lightweight cushioning across athletic, casual, and formal shoes."
    },
    {
      id: "fillers-colourants",
      icon: FlaskConical,
      title: "2. Fillers, Activators & Colourants",
      tagline: "Reinforcing fillers, anti-moisture desiccants & vivid pigments",
      items: [
        "Precipitated Silica (High-Structure & Standard Grades)",
        "Carbon Black (N330, N550, N660, Speciality Grades)",
        "Pass Microns Active Anti-Moisture Powder (Desiccant)",
        "Coated & Uncoated Calcium Carbonate",
        "Zinc Oxide (White Seal & Gold Seal Grades)",
        "China Clay & Micronized Talc Powder",
        "Stearic Acid & Zinc Stearate Lubricants",
        "Titanium Dioxide (Rutile & Anatase)",
        "High-Tint Organic & Inorganic Pigments / Masterbatches"
      ],
      description: "Reinforcing fillers dictate density, tensile strength, hardness (Shore A), and cost efficiency. Our Pass Microns Anti-Moisture Powder chemically absorbs trace humidity in mineral fillers to eliminate surface blistering and porosity during molding."
    },
    {
      id: "curatives",
      icon: ShieldCheck,
      title: "3. Curatives & Sulphur Vulcanization Systems",
      tagline: "Sulfur, accelerators & cross-linking agents for durable cures",
      items: [
        "Rubber Maker's Sulphur & Insoluble Sulphur",
        "S-80 Sulphur Masterbatch Granules",
        "Accelerators: MBT, MBTS, CBS, TBBS, TMTD, DPG",
        "Secondary Accelerators: ZDEC, ZMBT, Mercure F",
        "Antioxidants & Anti-Ozonants: TMQ, SP, Mernox 445, MernoX CPL",
        "Retarders: Retarder PVI"
      ],
      description: "Precise cross-linking systems guarantee consistent state of cure, rapid press cycle times, and high temperature endurance while preventing bloom and premature scorch during extrusion."
    },
    {
      id: "plasticizers",
      icon: Droplet,
      title: "4. Plasticizers, Tackifying Agents & Processing Oils",
      tagline: "Viscosity modifiers, softening oils & resin tackifiers",
      items: [
        "Rubber Processing Oils (RPO - Heavy & Light)",
        "Naphthenic Oils & Paraffinic Oils",
        "Dioctyl Phthalate (DOP), DBP, DINP, DOTP",
        "Epoxidized Soybean Oil (ESBO)",
        "Coumarone-Indene Resins & Petroleum Tackifying Resins",
        "Diethylene Glycol (DEG) & Polyethylene Glycol (PEG 4000)"
      ],
      description: "Processing oils improve filler dispersion, lower compound viscosity, reduce mixing energy consumption, and impart flexibility to footwear soles without oil migration or staining."
    },
    {
      id: "silicone-release",
      icon: Sparkles,
      title: "5. Silicone Emulsions & Mould Release Systems",
      tagline: "Eco-friendly mould care, release sprays & mould cleaners",
      items: [
        "Water-Based Silicone Emulsions (35% & 60% Concentration)",
        "Wacker High-Performance Silicone Fluids",
        "Sacrificial & Semi-Permanent Mould Release Sprays",
        "Industrial Mould Cleaners & Degreasers",
        "Anti-Tack Emulsions & Slab Dip Compounds"
      ],
      description: "Efficient demolding agent formulations extend mould life, eliminate pattern tearing, prevent heavy mould buildup, and produce immaculate surface finishes on EVA, PU, and TPR soles."
    },
    {
      id: "specialty-additives",
      icon: Box,
      title: "6. Speciality Chemicals, Blowing Agents & Modifiers",
      tagline: "Microcellular foaming agents, cork granules & performance aids",
      items: [
        "DNPT Blowing Agent (Dinitroso Pentamethylene Tetramine)",
        "ADC Blowing Agent (Azodicarbonamide Foaming Powders)",
        "Cork Granules & Natural Cork Powder (Various Mesh Sizes)",
        "Microcellular EVA Expansion Compounds",
        "UV Stabilizers & Heat Modifiers",
        "Paraffin Wax & Microcrystalline Wax (M.C. Wax)"
      ],
      description: "Specialized foaming agents produce consistent cell structure in microcellular EVA sheets and feather-light outsoles. Natural cork granules add premium aesthetic texture and shock absorption."
    }
  ];

  return (
    <>
      <SEO
        title="Polymer Raw Material Supplier & Rubber Chemicals Distributor | AS Polychem"
        description="India's leading polymer raw material supplier & rubber chemicals distributor: EVA compound supplier India, SBR rubber, TPU, NBR, EPDM, Carbon black, Zinc oxide, Precipitated silica & PVC resin."
        canonical="https://aspolychem.org/raw-materials"
        keywords="EVA compound supplier India, SBR rubber supplier India, TPU supplier India, NBR rubber supplier, EPDM rubber distributor India, Carbon black supplier India, Zinc oxide supplier India, Precipitated silica supplier, PVC resin supplier India, Polymer raw material supplier India, Rubber chemicals distributor India, AS Polychem raw materials"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <span>78 Catalogue Products • 350+ Material Grades • Pan India Supply</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            Polymer Raw Material & Rubber Chemicals Solutions
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            AS Polychem supplies complete raw material portfolios to footwear compounders and rubber processors across Pan India. Featuring <strong className="text-foreground">78 listed catalogue product categories</strong> representing <strong className="text-foreground">350+ specialized material grades and formulations</strong>.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/products" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">View 78 Product Catalogue</span>
            </a>
            <a href="/contact-us" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Request Technical Datasheets</span>
            </a>
          </div>
        </div>
      </section>

      {/* Expand Cards Feature Grid */}
      <FeaturesExpandCards
        label="Categorized Raw Material Breakdown"
        title="Complete shoe sole raw materials under one roof"
        description="From primary elastomeric bases to specialty vulcanizing agents and mold release systems, we deliver certified raw materials backed by technical clarity."
        items={[
          {
            label: "Rubbers & Polymers",
            title: "Natural & Synthetic Rubbers, Polymers",
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg?_wi=2",
            imageAlt: "Natural and synthetic rubbers, polymers raw material processing",
            cta: {
              text: "Explore Polymers",
              href: "#rubbers-polymers"
            }
          },
          {
            label: "Fillers & Colourants",
            title: "Fillers, Activators and Colourants",
            imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg?_wi=2",
            imageAlt: "Pigments colorants and mineral fillers for footwear compounding",
            cta: {
              text: "Explore Fillers",
              href: "#fillers-colourants"
            }
          },
          {
            label: "Curative Systems",
            title: "Curatives & Sulphur Systems",
            imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-substance-still-life_23-2149510785.jpg?_wi=2",
            imageAlt: "Laboratory glassware with sulfur vulcanizing systems",
            cta: {
              text: "Explore Curatives",
              href: "#curatives"
            }
          },
          {
            label: "Plasticizers & Oils",
            title: "Plasticizers and Tackifying Agents",
            imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-spraying-powder-paint-from-gun_23-2149878771.jpg?_wi=2",
            imageAlt: "Plasticizers and tackifying agents processing",
            cta: {
              text: "Explore Plasticizers",
              href: "#plasticizers"
            }
          },
          {
            label: "Silicone & Release",
            title: "Silicone Emulsions & Mould Release",
            imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg?_wi=2",
            imageAlt: "Silicone emulsions and mould release agents lab",
            cta: {
              text: "Explore Mould Release",
              href: "#silicone-release"
            }
          },
          {
            label: "Speciality Additives",
            title: "Speciality Chemicals & Modifiers",
            imageSrc: "https://img.b2bpic.net/free-photo/glassware-arrangement-with-red-substance_23-2148794420.jpg?_wi=2",
            imageAlt: "Specialty chemicals and blowing agents arrangement",
            cta: {
              text: "Explore Specialty",
              href: "#specialty-additives"
            }
          }
        ]}
      />

      {/* In-Depth Category Detail Sections */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-12">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                id={cat.id}
                className="card p-6 md:p-8 rounded-[var(--radius-card)] bg-card/60 border border-border/60 scroll-mt-24"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        {cat.tagline}
                      </span>
                    </div>
                    <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-foreground">
                      {cat.title}
                    </h2>
                    <p className="mt-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <a
                    href="/contact-us"
                    className="btn-secondary shrink-0 self-start text-xs min-h-[2.5rem] px-4"
                  >
                    <span className="btn-label flex items-center gap-1.5">
                      Inquire Specs <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>

                <div className="mt-6 pt-6 border-t border-border/40">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">
                    Key Products & Materials in this Category:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {cat.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs font-medium text-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Request Raw Material Quotation"
          title="Connect with AS Polychem India LLP"
          description="Inquire about footwear raw materials, request bulk compound quotations, or request technical product datasheets. Agra Office & Kanpur Office (Pan India Supply)."
        />
      </div>
    </>
  );
}
