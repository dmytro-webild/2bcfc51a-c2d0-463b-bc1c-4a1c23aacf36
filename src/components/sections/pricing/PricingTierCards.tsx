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
    title: "Polymers, Rubbers & Fillers",
    groups: [
      {
        category: "NATURAL & SYNTHETIC RUBBERS, POLYMERS",
        products: [
          { id: "01", name: "Natural Rubber" },
          { id: "02", name: "Synthetic Rubber" },
          { id: "03", name: "Thermoplastic Rubber (TPR)" },
          { id: "04", name: "EVA, POE, SBS & SEBS Polymers" },
          { id: "05", name: "Polyethylene (LDPE, HDPE, LLDPE)" }
        ]
      },
      {
        category: "FILLERS, ACTIVATORS AND COLOURANTS",
        products: [
          { id: "06", name: "Calcium Carbonate" },
          { id: "07", name: "Anti-Moisture Powder" },
          { id: "08", name: "Precipitated Silica" },
          { id: "09", name: "Carbon Black" },
          { id: "10", name: "Organic Pigments & Titanium Dioxide" }
        ]
      },
      {
        category: "PLASTICIZERS AND TACKIFYING AGENTS",
        products: [
          { id: "11", name: "Plasticizers (DOP / DBP / DOTP)" },
          { id: "12", name: "Hydrocarbon Tackifying Resins" }
        ]
      }
    ]
  },
  {
    id: "table-2",
    number: "02",
    title: "Curatives, Systems & Speciality",
    groups: [
      {
        category: "CURATIVES (SULPHER SYSTEM)",
        products: [
          { id: "13", name: "Sulfur Curing Systems" },
          { id: "14", name: "Peroxide Curing Systems" },
          { id: "15", name: "Accelerators" },
          { id: "16", name: "Active Zinc Oxide & Stearic Acid" },
          { id: "17", name: "Zinc Stearates & Calcium Stearate" }
        ]
      },
      {
        category: "PU SYSTEMS",
        products: [
          { id: "18", name: "Polyurethane Systems (Polyol & Isocyanate)" },
          { id: "19", name: "Rymbal Polyurethane Systems" }
        ]
      },
      {
        category: "SPECIALITY CHEMICALS",
        products: [
          { id: "20", name: "Specialty Chemicals for Footwear Industry" },
          { id: "21", name: "Dry Bonding Systems" },
          { id: "22", name: "Thermal Polymer Stabilizers & Antioxidants" }
        ]
      }
    ]
  },
  {
    id: "table-3",
    number: "03",
    title: "Processing Aids, Release & Additives",
    groups: [
      {
        category: "PROCESSING AIDS AND SPECIAL WAXES",
        products: [
          { id: "23", name: "Processing Aids & Specialty Oils" },
          { id: "24", name: "Specialty Waxes & Anti-Bloom Waxes" },
          { id: "25", name: "Internal Lubricants" }
        ]
      },
      {
        category: "SILICONE EMULSION, MOLD RELEASE AGENT AND MOLD CLEANERS",
        products: [
          { id: "26", name: "Silicone Emulsion" },
          { id: "27", name: "Mold Release Agents (Water-Based & Solvent-Based)" },
          { id: "28", name: "Heavy Mold Cleaners" }
        ]
      },
      {
        category: "CORK POWDER/CIRANULES",
        products: [
          { id: "29", name: "Cork Powder" },
          { id: "30", name: "Cork Granules" }
        ]
      },
      {
        category: "BLOWING AGENTS",
        products: [
          { id: "31", name: "ADC Blowing Agents" },
          { id: "32", name: "Micro-Encapsulated Blowing Agents" },
          { id: "33", name: "Blowing Agent Activators" }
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
            Official product range structured across 10 main categories for easy navigation.
          </p>

          {/* Search Box */}
          <div className="mt-6 w-full max-w-md relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              <Search className="size-4" />
            </div>
            <input
              type="text"
              placeholder="Search products & categories..."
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
            const matchingProductsCount = table.groups.reduce((acc, g) => {
              const categoryMatches = searchQuery !== "" && g.category.toLowerCase().includes(searchQuery.toLowerCase());
              const matches = g.products.filter(p =>
                searchQuery === "" || categoryMatches || p.name.toLowerCase().includes(searchQuery.toLowerCase())
              );
              return acc + matches.length;
            }, 0);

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
                        const categoryMatches = searchQuery !== "" && group.category.toLowerCase().includes(searchQuery.toLowerCase());
                        const groupProducts = group.products.filter(p =>
                          searchQuery === "" || categoryMatches || p.name.toLowerCase().includes(searchQuery.toLowerCase())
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
