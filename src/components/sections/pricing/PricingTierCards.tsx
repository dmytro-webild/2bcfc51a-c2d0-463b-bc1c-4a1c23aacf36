import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProductItem = {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  grade?: string;
};

// Full 60-Product Catalogue from AS Polychem India LLP
const PRODUCT_CATALOGUE_60: ProductItem[] = [
  // 1. Rubbers & Elastomers (10 Products)
  { id: "P01", name: "RSS-1 & RSS-3 Natural Rubber Sheets", category: "Rubbers & Elastomers", brand: "Natural Rubber", grade: "Ribbed Smoked Sheet", description: "High resilience natural rubber for durable outsoles & high-tensile footwear compounds." },
  { id: "P02", name: "ISNR 10 & ISNR 20 Rubber", category: "Rubbers & Elastomers", brand: "ISNR", grade: "Technically Specified Rubber", description: "Standardized Indian natural rubber for consistent Mooney viscosity in sole moulding." },
  { id: "P03", name: "SBR 1502 (Emulsion SBR)", category: "Rubbers & Elastomers", brand: "Apcotex / Stylamer", grade: "Cold Emulsion SBR", description: "Non-staining synthetic rubber ideal for light-colored footwear outsoles and sheets." },
  { id: "P04", name: "SBR 1712 (Oil Extended SBR)", category: "Rubbers & Elastomers", brand: "Relflex Stylamer", grade: "37.5 Phr Aromatic Oil", description: "High-viscosity oil-extended polymer providing excellent flex life and wear resistance." },
  { id: "P05", name: "Relflex Stylamer Synthetic Rubber", category: "Rubbers & Elastomers", brand: "Reliance Industries", grade: "Footwear Grade SBR", description: "Premium SBR compound delivering superior tensile strength and abrasion resistance." },
  { id: "P06", name: "PBR 1220 (High-Cis Polybutadiene)", category: "Rubbers & Elastomers", brand: "Reliance / Kumho", grade: "High Cis 97%", description: "High abrasion resistance rubber engineered for heavy-duty footwear soles and heels." },
  { id: "P07", name: "NBR 3305 & NBR 3345 (Nitrile Rubber)", category: "Rubbers & Elastomers", brand: "Apcotex / Kumho", grade: "Medium-High Acrylonitrile", description: "Oil, fuel, and chemical resistant synthetic rubber for industrial safety soles." },
  { id: "P08", name: "Neoprene / Chloroprene Rubber (CR)", category: "Rubbers & Elastomers", brand: "TSRC / Tosoh", grade: "General Purpose CR", description: "High flame & ozone resistance specialty elastomer for bonded footwear soles." },
  { id: "P09", name: "EPDM Rubber", category: "Rubbers & Elastomers", brand: "Kumho / LANXESS", grade: "Ethylene Propylene Diene", description: "Weather & heat resistant synthetic rubber for specialized sport outsoles." },
  { id: "P10", name: "Reclaim Rubber (Whole Tire & Butyl)", category: "Rubbers & Elastomers", brand: "AS Polychem", grade: "Fine Mesh Reclaim", description: "Cost-effective eco-friendly polymer modifier and compounding extender." },

  // 2. Thermoplastic Polymers & Resins (10 Products)
  { id: "P11", name: "LG Chem & Lotte EVA Resins", category: "Thermoplastic Polymers", brand: "LG Chem / LOTTE", grade: "18% - 28% VA Content", description: "High clarity EVA resin for injection-moulded and compression-moulded lightweight midsoles." },
  { id: "P12", name: "POE (Polyolefin Elastomer)", category: "Thermoplastic Polymers", brand: "LG Chem / Mitsui", grade: "Engage / TAFMER", description: "Premium impact modifier delivering ultra-soft rebound and flex in EVA sole compounds." },
  { id: "P13", name: "SBS (Styrene-Butadiene-Styrene)", category: "Thermoplastic Polymers", brand: "LCY / TSRC", grade: "Linear & Radial Star", description: "Thermoplastic block copolymer for high-elasticity TPR compound manufacturing." },
  { id: "P14", name: "SEBS Block Copolymer", category: "Thermoplastic Polymers", brand: "LCY Chemical", grade: "Hydrogenated SEBS", description: "Weatherable, UV-stable thermoplastic elastomer for soft-touch ergonomic soles." },
  { id: "P15", name: "KLJ Group TPR Compounds", category: "Thermoplastic Polymers", brand: "KLJ Group", grade: "Injection Grade Granules", description: "Pre-compounded Thermoplastic Rubber granules for direct footwear injection moulding." },
  { id: "P16", name: "TPU Granules (Thermoplastic PU)", category: "Thermoplastic Polymers", brand: "Wacker / Supreme", grade: "Ether / Ester Grade", description: "High clarity, cut-growth resistant thermoplastic polyurethane for transparent soles." },
  { id: "P17", name: "LDPE (Low-Density Polyethylene)", category: "Thermoplastic Polymers", brand: "Reliance Industries", grade: "Film & Blending Grade", description: "Flexible polyolefin polymer for footwear sheet extrusions and sole blend modification." },
  { id: "P18", name: "HDPE (High-Density Polyethylene)", category: "Thermoplastic Polymers", brand: "Reliance / Lotte", grade: "High Stiffness Grade", description: "Rigid polyolefin resin for footwear shank plates, heel stiffeners, and toe caps." },
  { id: "P19", name: "LLDPE (Linear Low-Density PE)", category: "Thermoplastic Polymers", brand: "Reliance Industries", grade: "High Tensile Film", description: "High tear strength polyolefin additive for footwear packaging and compound toughing." },
  { id: "P20", name: "HIPS, GPPS & ABS Resins", category: "Thermoplastic Polymers", brand: "Supreme / Lotte", grade: "Moulding Grades", description: "High Impact Polystyrene & ABS for rigid heel units, platforms, and sole molds." },

  // 3. Polyurethane (PU) Systems & Care (10 Products)
  { id: "P21", name: "Rymbal Polyester Polyol Systems", category: "PU Systems & Mold Care", brand: "RYMBAL", grade: "System A & B", description: "High resilience two-component PU casting system for fashion, casual & sandal outsoles." },
  { id: "P22", name: "Rymbal Polyether Polyol Systems", category: "PU Systems & Mold Care", brand: "RYMBAL", grade: "Hydrolysis Resistant", description: "Lightweight safety boot PU system engineered for hydrolysis & chemical protection." },
  { id: "P23", name: "Isocyanate MDI & TDI Crosslinkers", category: "PU Systems & Mold Care", brand: "BASF / Wacker", grade: "Pure & Modified MDI", description: "Precision crosslinking agents ensuring optimum curing speed and density balance in PU soles." },
  { id: "P24", name: "Solvent-Based PU Mold Release", category: "PU Systems & Mold Care", brand: "AS Polychem", grade: "Fast Dry Release", description: "Quick-evaporating release agent providing effortless demoulding and clean sole surfaces." },
  { id: "P25", name: "Water-Based Eco Mold Release", category: "PU Systems & Mold Care", brand: "Wacker", grade: "Emulsion Concentrated", description: "Non-flammable, eco-friendly mold release agent for PU injection and casting." },
  { id: "P26", name: "Wacker Silicone Emulsions", category: "PU Systems & Mold Care", brand: "WACKER", grade: "35% - 60% Active Oil", description: "High performance silicone emulsion for surface shine, mold release, and rubber lubrication." },
  { id: "P27", name: "Wacker Heavy PU Mold Cleaners", category: "PU Systems & Mold Care", brand: "WACKER", grade: "Solvent Stripper", description: "Heavy-duty mold cavity cleaner removing cured PU residue and buildup rapidly." },
  { id: "P28", name: "Apar Specialty Processing Oils", category: "PU Systems & Mold Care", brand: "APAR", grade: "Aromatic / Naphthenic", description: "Refined specialty rubber processing oil lowering compound viscosity and improving flow." },
  { id: "P29", name: "Witmans Heavy Rubber Processing Oils", category: "PU Systems & Mold Care", brand: "Witmans Industries", grade: "High Flash RPO", description: "High flash point RPO oil for high-temperature rubber compounding and sole extrusion." },
  { id: "P30", name: "KLJ DOP / DBP / DOTP Plasticizers", category: "PU Systems & Mold Care", brand: "KLJ Group", grade: "Phthalate / Non-Phthalate", description: "Primary plasticizers for PVC & rubber compounds imparting low-temperature flexibility." },

  // 4. Mineral Fillers, Silica & Anti-Moisture (10 Products)
  { id: "P31", name: "Pass Microns Anti-Moisture Powder", category: "Fillers & Anti-Moisture", brand: "PASS MICRONS", grade: "Active CaO Desiccant", description: "Calcium oxide desiccant powder eliminating moisture porosity and blisters in rubber soles." },
  { id: "P32", name: "Pass Microns Coated Calcium Carbonate", category: "Fillers & Anti-Moisture", brand: "PASS MICRONS", grade: "Stearic Coated Ultra-fine", description: "Surface-treated CaCO3 filler enhancing dispersion, smoothness, and tear strength." },
  { id: "P33", name: "Microlite Natural Calcium Carbonate", category: "Fillers & Anti-Moisture", brand: "MICROLITE", grade: "200 mesh to 1250 mesh", description: "High-purity calcium carbonate mineral filler for economical footwear sole compounding." },
  { id: "P34", name: "Madhu Silica Precipitated Silica", category: "Fillers & Anti-Moisture", brand: "MADHU SILICA", grade: "Micosil / Mactron", description: "Highly dispersible reinforcing silica delivering outstanding tear and abrasion resistance." },
  { id: "P35", name: "Superfine Micro-pore Silica", category: "Fillers & Anti-Moisture", brand: "Madhu Silica", grade: "High Surface Area", description: "Ultra-fine precipitated silica engineered for crystal-clear and high-grip translucent outsoles." },
  { id: "P36", name: "PCBL Carbon Black N330", category: "Fillers & Anti-Moisture", brand: "PCBL", grade: "High Wear HAF", description: "High abrasion furnace carbon black imparting exceptional durability to black outsoles." },
  { id: "P37", name: "PCBL Carbon Black N550", category: "Fillers & Anti-Moisture", brand: "PCBL", grade: "Fast Extruding FEF", description: "Medium-reinforcing carbon black providing smooth extrusions and low swell in sole profiles." },
  { id: "P38", name: "PCBL Carbon Black N660", category: "Fillers & Anti-Moisture", brand: "PCBL", grade: "General Purpose GPF", description: "Semi-reinforcing carbon black offering high loading capacity and low heat build-up." },
  { id: "P39", name: "Himadri Rubber Carbon Black", category: "Fillers & Anti-Moisture", brand: "Himadri", grade: "Rubber Grade Powders", description: "Premium carbon black powders engineered for uniform pigment dispersion and reinforcement." },
  { id: "P40", name: "Barium Sulphate & Talc Fillers", category: "Fillers & Anti-Moisture", brand: "AS Polychem", grade: "Micronized Minerals", description: "Heavy mineral fillers for weight adjustment, opacity, and dimensional stability." },

  // 5. Blowing Agents, Pigments & Additives (10 Products)
  { id: "P41", name: "Ajanta Group ADC Blowing Agent", category: "Blowing Agents & Pigments", brand: "AJANTA GROUP", grade: "Azodicarbonamide", description: "High-yield chemical blowing agent for EVA, Microcellular Rubber, and PVC sole foaming." },
  { id: "P42", name: "Micro-Encapsulated Blowing Agents", category: "Blowing Agents & Pigments", brand: "Ajanta Group", grade: "Low Temp Micro-cell", description: "Uniform cell foaming powder producing ultra-lightweight cushioned midsoles." },
  { id: "P43", name: "Ajanta Blowing Agent Activators", category: "Blowing Agents & Pigments", brand: "AJANTA GROUP", grade: "Zinc / Urea Based", description: "Decomposition temperature kickers optimizing foaming cycle time in EVA moulding." },
  { id: "P44", name: "Sudarshan Organic Pigments", category: "Blowing Agents & Pigments", brand: "SUDARSHAN", grade: "Sudaperm / Sudafast", description: "High tinting strength organic color pigments for vibrant footwear compound shades." },
  { id: "P45", name: "Pidilite Dispersed Pigment Pastes", category: "Blowing Agents & Pigments", brand: "Pidilite", grade: "High Dispersal Concentrates", description: "Pre-dispersed color pastes ensuring streak-free color consistency in PU & EVA soles." },
  { id: "P46", name: "Titanium Dioxide TiO2", category: "Blowing Agents & Pigments", brand: "Apar / AS Polychem", grade: "Rutile & Anatase", description: "High opacity white pigment imparting bright whiteness and UV protection to outsoles." },
  { id: "P47", name: "Cork Powder & Cork Granules", category: "Blowing Agents & Pigments", brand: "AS Polychem", grade: "Natural Granulate", description: "Natural cork particles for orthotic footbeds, insoles, and eco-friendly lightweight midsoles." },
  { id: "P48", name: "Hydrocarbon Tackifying Resins (C5/C9)", category: "Blowing Agents & Pigments", brand: "AS Polychem", grade: "C5 Aliphatic / C9 Aromatic", description: "Synthetic tackifiers enhancing green tack and bonding strength in footwear assembly." },
  { id: "P49", name: "Internal Lubricants & Erucamide Slip", category: "Blowing Agents & Pigments", brand: "Godrej / Witmans", grade: "Slip & Flow Aids", description: "Internal processing lubricants reducing mold sticking and improving compound flow." },
  { id: "P50", name: "Specialty Anti-Bloom Waxes", category: "Blowing Agents & Pigments", brand: "Witmans / Wacker", grade: "Microcrystalline Blend", description: "Blended protective waxes preventing surface bloom and ozone cracking in rubber soles." },

  // 6. Vulcanizing Curatives, Accelerators & Stabilizers (10 Products)
  { id: "P51", name: "Active Rubber Grade Zinc Oxide (99.5%)", category: "Curatives & Stabilizers", brand: "AS Polychem", grade: "99.5% Active ZnO", description: "Essential vulcanization activator enhancing rubber cure state and physical properties." },
  { id: "P52", name: "Godrej Triple Pressed Stearic Acid", category: "Curatives & Stabilizers", brand: "Godrej", grade: "Rubber Grade Stearic", description: "High-purity fatty acid activator promoting optimal zinc soap formation in vulcanization." },
  { id: "P53", name: "Chopra's Zinc Stearate", category: "Curatives & Stabilizers", brand: "Chopra's", grade: "Internal Lubricant & Flow", description: "Ultra-fine zinc stearate serving as internal lubricant, activator, and mold release." },
  { id: "P54", name: "Chopra's Calcium Stearate", category: "Curatives & Stabilizers", brand: "Chopra's", grade: "Heat Stabilizer", description: "Non-toxic heat stabilizer and processing aid for EVA, PVC, and polymer sole compounds." },
  { id: "P55", name: "Finerchem Accelerator CBS / CZ", category: "Curatives & Stabilizers", brand: "FINERCHEM", grade: "Sulfenamide Delayed Action", description: "Primary delayed-action accelerator providing long scorch safety in natural & synthetic rubber." },
  { id: "P56", name: "Finerchem Accelerator MBTS / DM", category: "Curatives & Stabilizers", brand: "FINERCHEM", grade: "Thiazole Accelerator", description: "Versatile medium-fast rubber cure accelerator for general footwear sole compounds." },
  { id: "P57", name: "Finerchem Accelerator TMTD / TS", category: "Curatives & Stabilizers", brand: "FINERCHEM", grade: "Thiuram Ultra Accelerator", description: "High-speed vulcanization ultra-accelerator and vulcanizing agent for low-sulfur cures." },
  { id: "P58", name: "NOCIL Accelerator DPG", category: "Curatives & Stabilizers", brand: "NOCIL LIMITED", grade: "Diphenylguanidine", description: "Secondary booster accelerator widely used in silica-filled footwear outsoles." },
  { id: "P59", name: "NOCIL Antioxidant 4020 (6PPD)", category: "Curatives & Stabilizers", brand: "NOCIL LIMITED", grade: "Anti-ozonant 6PPD", description: "Potent phenylene diamine antioxidant protecting rubber soles against flex cracking and ozone." },
  { id: "P60", name: "Nimbasia Thermal Polymer Stabilizers", category: "Curatives & Stabilizers", brand: "NIMBASIA STABILIZERS", grade: "Complex Heat Package", description: "High performance thermal stabilizer package maintaining color clarity and sole physicals." }
];

type Tier = {
  label: string;
  title: string;
  description?: string;
  price?: string;
  period?: string;
  features?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta: { text: string; href: string };
};

type PricingTierCardsProps = {
  title: string;
  items: Tier[];
  ariaLabel?: string;
  className?: string;
};

const CATEGORIES = [
  "All 60 Products",
  "Rubbers & Elastomers",
  "Thermoplastic Polymers",
  "PU Systems & Mold Care",
  "Fillers & Anti-Moisture",
  "Blowing Agents & Pigments",
  "Curatives & Stabilizers"
];

const pad = (value: number) => String(value).padStart(2, "0");

const PricingTierCards = ({ title, items, ariaLabel, className }: PricingTierCardsProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All 60 Products");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = PRODUCT_CATALOGUE_60.filter((item) => {
    const matchesCategory = selectedCategory === "All 60 Products" || item.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const count = items.length;
  const priceChars = Math.max(4, ...items.map((tier) => tier.price?.length ?? 0));
  const cols = count === 1 ? "lg:mx-auto lg:max-w-[36rem]" : count === 2 ? "lg:grid-cols-2" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 xl:grid-cols-4";

  return (
    <section id="pricing" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Main Category Cards */}
        <TerminalTitleSweep
          text={title}
          className="mx-auto max-w-[18em] text-balance text-center text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
        />

        <ul className={cn("mt-[clamp(2.5rem,5vw,4rem)] grid gap-[var(--gap)]", cols)}>
          {items.map((tier, index) => (
            <motion.li
              key={`${index}-${tier.title}`}
              initial={reduce ? false : { opacity: 0, y: distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "" }}
              transition={{ duration: slow, ease, delay: index * 0.1 }}
              className="min-w-0"
            >
              <article className="kit-card @container flex h-full flex-col p-[clamp(1.5rem,2.8vw,2.5rem)] border border-border/80 rounded-[var(--radius-card)] bg-card/60">
                <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                  <p aria-hidden="true" className="inline">{pad(index + 1)}</p>{" "}<p className="inline">{tier.label}</p>
                </div>
                <h3 className="mt-[clamp(1.25rem,2vw,1.75rem)] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.01em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                  {tier.title}
                </h3>
                {tier.description && (
                  <p className="mt-[clamp(1rem,1.6vw,1.5rem)] text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground [overflow-wrap:anywhere]">
                    {tier.description}
                  </p>
                )}
                {tier.price && (
                  <div className="mt-[clamp(1.5rem,2.4vw,2.25rem)] flex min-w-0 flex-col gap-2">
                    <p
                      style={{ fontSize: `min(var(--text-h2), calc(100cqw / ${(priceChars * 0.58).toFixed(2)}))` }}
                      className="whitespace-nowrap leading-none tracking-[var(--heading-tracking)] tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-accent"
                    >
                      {tier.price}
                    </p>
                    {tier.period && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">{tier.period}</p>}
                  </div>
                )}
                {tier.features && tier.features.length > 0 && (
                  <ul className="mt-[clamp(1.5rem,2.4vw,2.25rem)] flex flex-col gap-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={`${featureIndex}-${feature}`} className="flex items-baseline gap-3">
                        <div aria-hidden="true" className="size-[0.5rem] shrink-0 translate-y-[-0.1em] rounded-full bg-accent" />
                        <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{feature}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {tier.imageSrc && (
                  <TerminalReveal delay={0.15 + index * 0.1} className="mt-[clamp(1.25rem,2vw,1.75rem)] w-full">
                    <TerminalNotch top={{ size: 0.5, from: 1, to: -1 }} depth={14} radius={10} cornerRadius={12} className="aspect-[16/11] w-full">
                      <Media src={tier.imageSrc} alt={tier.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                    </TerminalNotch>
                  </TerminalReveal>
                )}
                <div className="mt-auto pt-[clamp(1.75rem,2.4vw,2.25rem)]">
                  <a href={tier.cta.href} className="btn-secondary min-h-[3.6875rem] w-full tracking-[0.12375rem] flex items-center justify-center">
                    <p className="btn-label">{tier.cta.text}</p>
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

        {/* 60-Item Interactive Product Catalogue Directory */}
        <div className="mt-[clamp(4rem,7vw,6rem)] border-t border-border/80 pt-[clamp(3rem,5vw,4rem)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                AS Polychem Complete Catalogue
              </span>
              <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[-0.035em] text-foreground mt-1">
                Full 60-Product Chemical & Polymer Inventory
              </h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 max-w-2xl [font-family:var(--font-body)] leading-[1.45]">
                Accurate, detailed specification listing of all 60 footwear raw materials supplied directly from our Agra hub.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search 60 products or brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-[var(--radius-button)] border border-border bg-card/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent font-sans transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-2.5 text-xs font-mono text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-border/60 pb-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-[var(--radius-button)] text-xs font-mono tracking-wider uppercase transition-all duration-200",
                  selectedCategory === cat
                    ? "bg-accent text-accent-foreground font-bold shadow-sm"
                    : "bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground border border-border/60"
                )}
              >
                {cat} {cat === "All 60 Products" ? `(60)` : `(10)`}
              </button>
            ))}
          </div>

          {/* Results Counter */}
          <div className="flex items-center justify-between mb-4 text-[length:var(--text-label)] font-mono text-muted-foreground tracking-[var(--label-tracking)] uppercase">
            <span>Showing {filteredProducts.length} of 60 Catalogue Products</span>
            {selectedCategory !== "All 60 Products" && <span>Filter: {selectedCategory}</span>}
          </div>

          {/* 60 Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col justify-between p-5 border border-border/80 rounded-[calc(var(--radius-card)*0.7)] bg-card/50 hover:bg-card/90 hover:border-accent/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[0.6875rem] font-bold text-accent px-2 py-0.5 rounded-[var(--radius)] bg-accent/10 border border-accent/20">
                      {product.id}
                    </span>
                    <span className="font-mono text-[0.75rem] text-muted-foreground truncate">
                      {product.brand}
                    </span>
                  </div>
                  <h4 className="[font-family:var(--font-heading)] font-bold text-base text-foreground group-hover:text-accent transition-colors mt-1">
                    {product.name}
                  </h4>
                  {product.grade && (
                    <span className="inline-block mt-1 text-xs font-mono text-accent/90 font-medium">
                      Spec: {product.grade}
                    </span>
                  )}
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground [font-family:var(--font-body)]">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                  <span className="font-mono text-[0.6875rem] text-muted-foreground/80 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <a
                    href="#contact"
                    className="font-mono font-bold text-accent hover:underline flex items-center gap-1"
                  >
                    Inquire Item &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTierCards;
