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
};

// Full 60-Product Catalogue from AS Polychem India LLP - Product Names Only
const PRODUCT_CATALOGUE_60: ProductItem[] = [
  // 1. Rubbers & Elastomers (10 Products)
  { id: "P01", name: "RSS-1 & RSS-3 Natural Rubber Sheets", category: "Rubbers & Elastomers" },
  { id: "P02", name: "ISNR 10 & ISNR 20 Rubber", category: "Rubbers & Elastomers" },
  { id: "P03", name: "SBR 1502 (Emulsion SBR)", category: "Rubbers & Elastomers" },
  { id: "P04", name: "SBR 1712 (Oil Extended SBR)", category: "Rubbers & Elastomers" },
  { id: "P05", name: "Synthetic Rubber (SBR)", category: "Rubbers & Elastomers" },
  { id: "P06", name: "PBR 1220 (High-Cis Polybutadiene)", category: "Rubbers & Elastomers" },
  { id: "P07", name: "NBR 3305 & NBR 3345 (Nitrile Rubber)", category: "Rubbers & Elastomers" },
  { id: "P08", name: "Neoprene / Chloroprene Rubber (CR)", category: "Rubbers & Elastomers" },
  { id: "P09", name: "EPDM Rubber", category: "Rubbers & Elastomers" },
  { id: "P10", name: "Reclaim Rubber (Whole Tire & Butyl)", category: "Rubbers & Elastomers" },

  // 2. Thermoplastic Polymers & Resins (10 Products)
  { id: "P11", name: "EVA Resins", category: "Thermoplastic Polymers" },
  { id: "P12", name: "POE (Polyolefin Elastomer)", category: "Thermoplastic Polymers" },
  { id: "P13", name: "SBS (Styrene-Butadiene-Styrene)", category: "Thermoplastic Polymers" },
  { id: "P14", name: "SEBS Block Copolymer", category: "Thermoplastic Polymers" },
  { id: "P15", name: "TPR Compounds", category: "Thermoplastic Polymers" },
  { id: "P16", name: "TPU Granules (Thermoplastic PU)", category: "Thermoplastic Polymers" },
  { id: "P17", name: "LDPE (Low-Density Polyethylene)", category: "Thermoplastic Polymers" },
  { id: "P18", name: "HDPE (High-Density Polyethylene)", category: "Thermoplastic Polymers" },
  { id: "P19", name: "LLDPE (Linear Low-Density PE)", category: "Thermoplastic Polymers" },
  { id: "P20", name: "HIPS, GPPS & ABS Resins", category: "Thermoplastic Polymers" },

  // 3. Polyurethane (PU) Systems & Care (10 Products)
  { id: "P21", name: "Polyester Polyol Systems", category: "PU Systems & Mold Care" },
  { id: "P22", name: "Polyether Polyol Systems", category: "PU Systems & Mold Care" },
  { id: "P23", name: "Isocyanate MDI & TDI Crosslinkers", category: "PU Systems & Mold Care" },
  { id: "P24", name: "Solvent-Based PU Mold Release", category: "PU Systems & Mold Care" },
  { id: "P25", name: "Water-Based Eco Mold Release", category: "PU Systems & Mold Care" },
  { id: "P26", name: "Silicone Emulsions", category: "PU Systems & Mold Care" },
  { id: "P27", name: "Heavy PU Mold Cleaners", category: "PU Systems & Mold Care" },
  { id: "P28", name: "Specialty Processing Oils", category: "PU Systems & Mold Care" },
  { id: "P29", name: "Heavy Rubber Processing Oils", category: "PU Systems & Mold Care" },
  { id: "P30", name: "DOP / DBP / DOTP Plasticizers", category: "PU Systems & Mold Care" },

  // 4. Mineral Fillers, Silica & Anti-Moisture (10 Products)
  { id: "P31", name: "Anti-Moisture Powder", category: "Fillers & Anti-Moisture" },
  { id: "P32", name: "Coated Calcium Carbonate", category: "Fillers & Anti-Moisture" },
  { id: "P33", name: "Natural Calcium Carbonate", category: "Fillers & Anti-Moisture" },
  { id: "P34", name: "Precipitated Silica", category: "Fillers & Anti-Moisture" },
  { id: "P35", name: "Superfine Micro-pore Silica", category: "Fillers & Anti-Moisture" },
  { id: "P36", name: "Carbon Black N330", category: "Fillers & Anti-Moisture" },
  { id: "P37", name: "Carbon Black N550", category: "Fillers & Anti-Moisture" },
  { id: "P38", name: "Carbon Black N660", category: "Fillers & Anti-Moisture" },
  { id: "P39", name: "Rubber Carbon Black", category: "Fillers & Anti-Moisture" },
  { id: "P40", name: "Barium Sulphate & Talc Fillers", category: "Fillers & Anti-Moisture" },

  // 5. Blowing Agents, Pigments & Additives (10 Products)
  { id: "P41", name: "ADC Blowing Agent", category: "Blowing Agents & Pigments" },
  { id: "P42", name: "Micro-Encapsulated Blowing Agents", category: "Blowing Agents & Pigments" },
  { id: "P43", name: "Blowing Agent Activators", category: "Blowing Agents & Pigments" },
  { id: "P44", name: "Organic Pigments", category: "Blowing Agents & Pigments" },
  { id: "P45", name: "Dispersed Pigment Pastes", category: "Blowing Agents & Pigments" },
  { id: "P46", name: "Titanium Dioxide (TiO2)", category: "Blowing Agents & Pigments" },
  { id: "P47", name: "Cork Powder & Cork Granules", category: "Blowing Agents & Pigments" },
  { id: "P48", name: "Hydrocarbon Tackifying Resins (C5/C9)", category: "Blowing Agents & Pigments" },
  { id: "P49", name: "Internal Lubricants & Erucamide Slip", category: "Blowing Agents & Pigments" },
  { id: "P50", name: "Specialty Anti-Bloom Waxes", category: "Blowing Agents & Pigments" },

  // 6. Vulcanizing Curatives, Accelerators & Stabilizers (10 Products)
  { id: "P51", name: "Active Rubber Grade Zinc Oxide (99.5%)", category: "Curatives & Stabilizers" },
  { id: "P52", name: "Triple Pressed Stearic Acid", category: "Curatives & Stabilizers" },
  { id: "P53", name: "Zinc Stearate", category: "Curatives & Stabilizers" },
  { id: "P54", name: "Calcium Stearate", category: "Curatives & Stabilizers" },
  { id: "P55", name: "Accelerator CBS / CZ", category: "Curatives & Stabilizers" },
  { id: "P56", name: "Accelerator MBTS / DM", category: "Curatives & Stabilizers" },
  { id: "P57", name: "Accelerator TMTD / TS", category: "Curatives & Stabilizers" },
  { id: "P58", name: "Accelerator DPG", category: "Curatives & Stabilizers" },
  { id: "P59", name: "Antioxidant 4020 (6PPD)", category: "Curatives & Stabilizers" },
  { id: "P60", name: "Thermal Polymer Stabilizers", category: "Curatives & Stabilizers" }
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
  "All Products",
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
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = PRODUCT_CATALOGUE_60.filter((item) => {
    const matchesCategory = selectedCategory === "All Products" || item.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase());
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

        {/* Product Catalogue Table */}
        <div className="mt-[clamp(4rem,7vw,6rem)] border-t border-border/80 pt-[clamp(3rem,5vw,4rem)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                AS Polychem Product Directory
              </span>
              <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[-0.035em] text-foreground mt-1">
                Product Catalogue
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search products..."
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
          <div className="flex flex-wrap gap-2 mb-6 border-b border-border/60 pb-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3.5 py-1.5 rounded-[var(--radius-button)] text-xs font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer",
                  selectedCategory === cat
                    ? "bg-accent text-accent-foreground font-bold shadow-sm"
                    : "bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground border border-border/60"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results Counter */}
          <div className="flex items-center justify-between mb-4 text-[length:var(--text-label)] font-mono text-muted-foreground tracking-[var(--label-tracking)] uppercase">
            <span>Showing {filteredProducts.length} Products</span>
            {selectedCategory !== "All Products" && <span>Filter: {selectedCategory}</span>}
          </div>

          {/* Product Table */}
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border/80 bg-card/40 backdrop-blur-sm shadow-sm">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-border/80 bg-card/80 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-4 sm:px-6 w-20">#</th>
                  <th className="py-3 px-4 sm:px-6">Product Name</th>
                  <th className="py-3 px-4 sm:px-6 text-right sm:text-left">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 font-sans">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-accent/5 transition-colors group">
                    <td className="py-3 px-4 sm:px-6 font-mono text-xs text-accent font-semibold">{product.id}</td>
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground group-hover:text-accent transition-colors">
                      {product.name}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-mono text-xs text-muted-foreground text-right sm:text-left">
                      {product.category}
                    </td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-8 text-center text-muted-foreground font-mono text-xs">
                      No products found matching "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTierCards;
