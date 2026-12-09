import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Search, X, Table, ArrowRight } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProductItem = {
  id: string;
  name: string;
};

export type TableGroup = {
  category: string;
  products: ProductItem[];
};

export type TableSection = {
  id: string;
  number: string;
  title: string;
  groups: TableGroup[];
};

const PRODUCT_TABLES: TableSection[] = [
  {
    id: "table-1",
    number: "01",
    title: "Polymers & Rubbers",
    groups: [
      {
        category: "Rubbers & Elastomers",
        products: [
          { id: "P01", name: "RSS-1 & RSS-3 Natural Rubber Sheets" },
          { id: "P02", name: "ISNR 10 & ISNR 20 Rubber" },
          { id: "P03", name: "SBR 1502 (Emulsion SBR)" },
          { id: "P04", name: "SBR 1712 (Oil Extended SBR)" },
          { id: "P05", name: "Synthetic Rubber (SBR)" },
          { id: "P06", name: "PBR 1220 (High-Cis Polybutadiene)" },
          { id: "P07", name: "NBR 3305 & NBR 3345 (Nitrile Rubber)" },
          { id: "P08", name: "Neoprene / Chloroprene Rubber (CR)" },
          { id: "P09", name: "EPDM Rubber" },
          { id: "P10", name: "Reclaim Rubber (Whole Tire & Butyl)" }
        ]
      },
      {
        category: "Thermoplastic Polymers",
        products: [
          { id: "P11", name: "EVA Resins" },
          { id: "P12", name: "POE (Polyolefin Elastomer)" },
          { id: "P13", name: "SBS (Styrene-Butadiene-Styrene)" },
          { id: "P14", name: "SEBS Block Copolymer" },
          { id: "P15", name: "TPR Compounds" },
          { id: "P16", name: "TPU Granules (Thermoplastic PU)" },
          { id: "P17", name: "LDPE (Low-Density Polyethylene)" },
          { id: "P18", name: "HDPE (High-Density Polyethylene)" },
          { id: "P19", name: "LLDPE (Linear Low-Density PE)" },
          { id: "P20", name: "HIPS, GPPS & ABS Resins" }
        ]
      }
    ]
  },
  {
    id: "table-2",
    number: "02",
    title: "PU Systems & Fillers",
    groups: [
      {
        category: "PU Systems & Mold Care",
        products: [
          { id: "P21", name: "Polyester Polyol Systems" },
          { id: "P22", name: "Polyether Polyol Systems" },
          { id: "P23", name: "Isocyanate MDI & TDI Crosslinkers" },
          { id: "P24", name: "Solvent-Based PU Mold Release" },
          { id: "P25", name: "Water-Based Eco Mold Release" },
          { id: "P26", name: "Silicone Emulsions" },
          { id: "P27", name: "Heavy PU Mold Cleaners" },
          { id: "P28", name: "Specialty Processing Oils" },
          { id: "P29", name: "Heavy Rubber Processing Oils" },
          { id: "P30", name: "DOP / DBP / DOTP Plasticizers" }
        ]
      },
      {
        category: "Fillers & Anti-Moisture",
        products: [
          { id: "P31", name: "Anti-Moisture Powder" },
          { id: "P32", name: "Coated Calcium Carbonate" },
          { id: "P33", name: "Natural Calcium Carbonate" },
          { id: "P34", name: "Precipitated Silica" },
          { id: "P35", name: "Superfine Micro-pore Silica" },
          { id: "P36", name: "Carbon Black N330" },
          { id: "P37", name: "Carbon Black N550" },
          { id: "P38", name: "Carbon Black N660" },
          { id: "P39", name: "Rubber Carbon Black" },
          { id: "P40", name: "Barium Sulphate & Talc Fillers" }
        ]
      }
    ]
  },
  {
    id: "table-3",
    number: "03",
    title: "Additives & Curatives",
    groups: [
      {
        category: "Blowing Agents & Pigments",
        products: [
          { id: "P41", name: "ADC Blowing Agent" },
          { id: "P42", name: "Micro-Encapsulated Blowing Agents" },
          { id: "P43", name: "Blowing Agent Activators" },
          { id: "P44", name: "Organic Pigments" },
          { id: "P45", name: "Dispersed Pigment Pastes" },
          { id: "P46", name: "Titanium Dioxide (TiO2)" },
          { id: "P47", name: "Cork Powder & Cork Granules" },
          { id: "P48", name: "Hydrocarbon Tackifying Resins (C5/C9)" },
          { id: "P49", name: "Internal Lubricants & Erucamide Slip" },
          { id: "P50", name: "Specialty Anti-Bloom Waxes" }
        ]
      },
      {
        category: "Curatives & Stabilizers",
        products: [
          { id: "P51", name: "Active Rubber Grade Zinc Oxide (99.5%)" },
          { id: "P52", name: "Triple Pressed Stearic Acid" },
          { id: "P53", name: "Zinc Stearate" },
          { id: "P54", name: "Calcium Stearate" },
          { id: "P55", name: "Accelerator CBS / CZ" },
          { id: "P56", name: "Accelerator MBTS / DM" },
          { id: "P57", name: "Accelerator TMTD / TS" },
          { id: "P58", name: "Accelerator DPG" },
          { id: "P59", name: "Antioxidant 4020 (6PPD)" },
          { id: "P60", name: "Thermal Polymer Stabilizers" }
        ]
      }
    ]
  }
];

export type Tier = {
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
  title?: string;
  items?: Tier[];
  ariaLabel?: string;
  className?: string;
};

const PricingTierCards = ({ title = "Product Catalogue", ariaLabel, className }: PricingTierCardsProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();
  const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <section id="pricing" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center mb-10">
          <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent font-semibold flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            AS Polychem India LLP
          </p>
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[20em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">
            Complete product directory structured across 3 main tables for easy navigation.
          </p>

          {/* Search Box */}
          <div className="mt-6 w-full max-w-md relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              <Search className="size-4" />
            </div>
            <input
              type="text"
              placeholder="Search 60+ products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-[var(--radius-button)] border border-border/80 bg-card px-4 py-2.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent font-sans transition-colors shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* 3 Tables Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--gap)] items-start">
          {PRODUCT_TABLES.map((table, tIdx) => {
            const allProductsInTable = table.groups.flatMap(g => g.products);
            const matchingProductsCount = allProductsInTable.filter(p =>
              searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase())
            ).length;

            return (
              <motion.div
                key={table.id}
                initial={reduce ? false : { opacity: 0, y: distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow, ease, delay: tIdx * 0.1 }}
                className="kit-card flex flex-col rounded-[var(--radius-card)] border border-border/80 bg-card overflow-hidden shadow-sm hover:border-accent/40 transition-colors"
              >
                {/* Table Card Header */}
                <div className="p-4 sm:p-5 border-b border-border/80 bg-[color-mix(in_srgb,var(--card)_85%,var(--accent)_8%)] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-accent/15 text-accent border border-accent/20">
                      <Table className="size-4" />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-accent font-bold tracking-wider uppercase block">
                        Table {table.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold [font-family:var(--font-heading)] text-foreground tracking-tight mt-0.5">
                        {table.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] sm:text-xs text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/25 font-semibold">
                    {matchingProductsCount} Items
                  </span>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border/70 bg-muted/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        <th className="py-2.5 px-3.5 w-14 text-center">#</th>
                        <th className="py-2.5 px-3.5">Product Name</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30 font-sans">
                      {table.groups.map((group) => {
                        const groupProducts = group.products.filter(p =>
                          searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase())
                        );
                        if (groupProducts.length === 0) return null;
                        return (
                          <React.Fragment key={group.category}>
                            <tr className="bg-accent/10 font-mono text-[11px] font-bold tracking-wider text-accent uppercase">
                              <td colSpan={2} className="py-2 px-3.5 border-t border-b border-accent/20">
                                {group.category}
                              </td>
                            </tr>
                            {groupProducts.map((product) => (
                              <tr key={product.id} className="hover:bg-accent/10 transition-colors group">
                                <td className="py-2 px-3.5 font-mono text-[11px] text-accent/90 font-semibold text-center align-top select-none">
                                  {product.id}
                                </td>
                                <td className="py-2 px-3.5 text-foreground group-hover:text-accent font-medium leading-snug transition-colors">
                                  {product.name}
                                </td>
                              </tr>
                            ))}
                          </React.Fragment>
                        );
                      })}
                      {matchingProductsCount === 0 && (
                        <tr>
                          <td colSpan={2} className="py-8 text-center text-muted-foreground font-mono text-xs">
                            No matching products found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer info banner */}
        <div className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <p className="text-xs sm:text-sm font-mono text-muted-foreground">
            Looking for specific grades or custom formulations?
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 py-2 px-4"
          >
            <span className="btn-label">Request a quote</span>
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PricingTierCards;
