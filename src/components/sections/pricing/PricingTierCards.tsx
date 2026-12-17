import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Search, X, ArrowRight, Layers, FlaskConical, ShieldCheck, Atom, Sparkles, TestTube } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProductItem = {
  id: string;
  name: string;
};

export type CategoryCard = {
  id: string;
  number: string;
  title: string;
  icon: React.ElementType;
  products: ProductItem[];
};

const CATALOGUE_CATEGORIES: CategoryCard[] = [
  {
    id: "cat-1",
    number: "01",
    title: "NATURAL & SYNTHETIC RUBBERS, POLYMERS",
    icon: Layers,
    products: [
      { id: "01", name: "RMA" },
      { id: "02", name: "SBR" },
      { id: "03", name: "PBR" },
      { id: "04", name: "NBR" },
      { id: "05", name: "EPDM" },
      { id: "06", name: "Butyl Rubber" },
      { id: "07", name: "Polyolefin Elastomers (POE)" },
      { id: "08", name: "Silicone Rubber" },
      { id: "09", name: "TPR, TPU, TPE" },
      { id: "10", name: "HIPS, GPPS, ABS" },
      { id: "11", name: "SBS (DRY & TRANSPARENT)" },
      { id: "12", name: "EVA with 18% VA / EVA with 28% VA" },
      { id: "13", name: "EVA COMPOUND" },
      { id: "14", name: "PVC COMPOUND" },
      { id: "15", name: "PVC Resin" }
    ]
  },
  {
    id: "cat-2",
    number: "02",
    title: "FILLERS, ACTIVATORS AND COLOURANTS",
    icon: FlaskConical,
    products: [
      { id: "16", name: "Precipitated Silica" },
      { id: "17", name: "Carbon Black" },
      { id: "18", name: "Speciality Carbon Black" },
      { id: "19", name: "Zinc Oxide" },
      { id: "20", name: "Anti-Moisture Powder" },
      { id: "21", name: "Calcium Carbonate" },
      { id: "22", name: "China Clay" },
      { id: "23", name: "Talc Powder" },
      { id: "24", name: "Stearic Acid" },
      { id: "25", name: "Zinc Stearate" },
      { id: "26", name: "DEG" },
      { id: "27", name: "PEG 4000" },
      { id: "28", name: "Reclaim Rubber" },
      { id: "29", name: "Magnesium Oxide" },
      { id: "30", name: "Titanium Dioxide" },
      { id: "31", name: "Paraffin Wax" },
      { id: "32", name: "Microcrystalline Wax" },
      { id: "33", name: "Carbon Black (Masterbatch)" },
      { id: "34", name: "Colors /Pigments" }
    ]
  },
  {
    id: "cat-3",
    number: "03",
    title: "CURATIVES (SULPHUR SYSTEM)",
    icon: ShieldCheck,
    products: [
      { id: "35", name: "Sulphur" },
      { id: "36", name: "Insoluble Sulphur" },
      { id: "37", name: "S-80 (Masterbatch)" },
      { id: "38", name: "MBT" },
      { id: "39", name: "MBTS" },
      { id: "40", name: "CBS" },
      { id: "41", name: "TBBS" },
      { id: "42", name: "TMT" },
      { id: "43", name: "DPG" },
      { id: "44", name: "ZDEC" },
      { id: "45", name: "ZMBT" },
      { id: "46", name: "Mercure F" },
      { id: "47", name: "TMQ" },
      { id: "48", name: "SP" },
      { id: "49", name: "Retarder PVI" },
      { id: "50", name: "Mernox 445" },
      { id: "51", name: "MernoX CPL" }
    ]
  },
  {
    id: "cat-4",
    number: "04",
    title: "PLASTICIZERS AND TACKIFYING AGENTS",
    icon: Atom,
    products: [
      { id: "52", name: "DOP" },
      { id: "53", name: "DBA" },
      { id: "54", name: "DOTP" },
      { id: "55", name: "Petroleum Resin (C5/C9)" },
      { id: "56", name: "CPW" },
      { id: "57", name: "Petroleum Jelly" },
      { id: "58", name: "Wooden Rosin" },
      { id: "59", name: "DCP" }
    ]
  },
  {
    id: "cat-5",
    number: "05",
    title: "SILICONE EMULSION, MOULD RELEASE AGENTS AND MOULD CLEANERS",
    icon: Sparkles,
    products: [
      { id: "60", name: "Silicone - HS" },
      { id: "61", name: "Silicone - E74" },
      { id: "62", name: "Silicone - E41 M" },
      { id: "63", name: "Silicone - E83F" },
      { id: "64", name: "PU Mould Release Agent" },
      { id: "65", name: "Silicone E40" },
      { id: "66", name: "Silicone Fluid 350" },
      { id: "67", name: "Silicone Fluid 1000" },
      { id: "68", name: "Silicone Gum" },
      { id: "69", name: "Liquid Anti Tack" },
      { id: "70", name: "Mould Release Agent" }
    ]
  },
  {
    id: "cat-6",
    number: "06",
    title: "SPECIALITY CHEMICALS",
    icon: TestTube,
    products: [
      { id: "71", name: "TAIC E-50%" },
      { id: "72", name: "TAIC P-70%" },
      { id: "73", name: "TAIC S-100%" },
      { id: "74", name: "S169" },
      { id: "75", name: "DPTT" },
      { id: "76", name: "EVA Softener" },
      { id: "77", name: "EVA Bouncer" },
      { id: "78", name: "EVA Abrasive" }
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

  const totalProducts = CATALOGUE_CATEGORIES.reduce((acc, cat) => acc + cat.products.length, 0);

  return (
    <section id="pricing" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center mb-[clamp(2.5rem,5vw,4rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground font-semibold flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            AS Polychem India LLP
          </p>
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[20em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[42rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">
            Official catalogue featuring <strong className="text-foreground">{totalProducts} listed core products</strong> across 6 specialized chemical categories, encompassing over <strong className="text-foreground">350+ total material grades</strong>, custom chemical formulations, and processing auxiliaries under one roof.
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
              className="w-full rounded-[var(--radius-button)] border border-border bg-card px-4 py-2.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-1 focus:ring-accent font-sans transition-colors shadow-sm"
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

        {/* 6 Category Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)] items-start">
          {CATALOGUE_CATEGORIES.map((category, cIdx) => {
            const IconComponent = category.icon;
            const isCategoryMatch = searchQuery !== "" && category.title.toLowerCase().includes(searchQuery.toLowerCase());
            const filteredProducts = category.products.filter(p =>
              searchQuery === "" || isCategoryMatch || p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (searchQuery !== "" && filteredProducts.length === 0) {
              return null;
            }

            return (
              <motion.div
                key={category.id}
                initial={reduce ? false : { opacity: 0, y: distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow, ease, delay: cIdx * 0.08 }}
                className="kit-card flex flex-col rounded-[var(--radius-card)] overflow-hidden transition-colors"
              >
                {/* Category Card Header */}
                <div className="p-4 sm:p-5 border-b border-border bg-[color-mix(in_srgb,var(--card)_85%,var(--accent)_8%)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent border border-accent/20">
                      <IconComponent className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] text-accent font-bold tracking-wider uppercase block">
                        Category {category.number}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold [font-family:var(--font-heading)] text-foreground tracking-tight mt-0.5 leading-snug line-clamp-2">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] sm:text-xs text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20 font-semibold shrink-0">
                    {filteredProducts.length} Items
                  </span>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border/60 bg-muted/30 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        <th className="py-2 px-3.5 w-12 text-center">#</th>
                        <th className="py-2 px-3.5">Product Name</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40 font-sans">
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-accent/10 transition-colors group">
                          <td className="py-2 px-3.5 font-mono text-[11px] text-accent/90 font-semibold text-center align-top select-none">
                            {product.id}
                          </td>
                          <td className="py-2 px-3.5 text-foreground group-hover:text-accent font-medium leading-snug transition-colors">
                            {product.name}
                          </td>
                        </tr>
                      ))}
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
            Looking for specific grades, technical datasheets, or custom formulations?
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 py-2 px-4"
          >
            <span className="btn-label flex items-center gap-2">
              Request a quote <ArrowRight className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PricingTierCards;