export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishDate: string;
  author: string;
  authorTitle: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  content: {
    heading: string;
    body: string[];
    subsections?: {
      title: string;
      content: string;
    }[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "rubber-compounding-guide-shoe-soles",
    title: "Guide to Rubber Compounding for High-Abrasion Footwear Outsoles",
    excerpt: "Discover the critical balance of SBR, PBR, Natural Rubber, silica fillers, and sulfur vulcanization systems required to formulate durable, high-abrasion shoe soles.",
    category: "Rubber & Compounding",
    readTime: "6 min read",
    publishDate: "December 10, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Polymer Engineering Desk",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg",
    imageAlt: "Rubber raw material compounding and rubber processing lab",
    tags: ["Rubber Compounding", "SBR", "PBR", "Precipitated Silica", "Footwear Outsoles"],
    content: [
      {
        heading: "Understanding the Footwear Outsole Compounding Challenge",
        body: [
          "Footwear outsoles demand a unique combination of physical properties: flex crack resistance, high abrasion resistance, tear strength, slip resistance, and dimensional stability across temperatures.",
          "In modern footwear manufacturing, achieving these performance targets requires precise polymer blending and filler optimization. Combining Styrene Butadiene Rubber (SBR) with Polybutadiene Rubber (PBR) and Natural Rubber (RMA) creates the ideal polymer matrix for outsoles."
        ],
        subsections: [
          {
            title: "1. Polymer Ratio Optimization (SBR vs PBR vs RMA)",
            content: "SBR provides high mechanical strength and tear resistance, while PBR contributes exceptional low-temperature flexibility and resilience. Natural Rubber enhances green strength during processing and molding."
          },
          {
            title: "2. The Role of Precipitated Silica & Silane Coupling Agents",
            content: "Precipitated silica acts as a crucial reinforcing filler in non-black footwear soles. Using high-purity silica along with silane coupling agents significantly boosts abrasion resistance while preserving color vibrancy."
          }
        ]
      },
      {
        heading: "Vulcanization Systems & Anti-Moisture Control",
        body: [
          "A balanced sulfur vulcanization system (Sulphur, MBTS, CBS, Zinc Oxide, and Stearic Acid) ensures optimal cross-link density without risking premature scorch during extrusion or compression molding.",
          "Additionally, incorporating Pass Microns Anti-Moisture Powder prevents porosity, surface blisters, and micro-voids caused by trace humidity in mineral fillers during high-temperature press curing."
        ]
      }
    ]
  },
  {
    slug: "eva-vs-tpr-vs-pu-sole-materials-comparison",
    title: "EVA vs. TPR vs. PU: Choosing the Right Polymer System for Footwear",
    excerpt: "A technical comparison of EVA foam midsoles, Thermoplastic Rubber (TPR) unit soles, and Polyurethane (PU) direct injection systems for footwear manufacturers.",
    category: "Polymer Selection",
    readTime: "7 min read",
    publishDate: "November 28, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Footwear Solutions Group",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg",
    imageAlt: "Polymer test and chemical analysis for EVA and TPR compounds",
    tags: ["EVA", "TPR", "PU Systems", "Footwear Soles", "Material Comparison"],
    content: [
      {
        heading: "Navigating Modern Footwear Polymer Options",
        body: [
          "Footwear designers and compounders must choose the optimal polymer system based on cost, weight, durability, and target footwear segment (casual, sports, formal, or safety workwear).",
          "Ethylene Vinyl Acetate (EVA), Thermoplastic Rubber (TPR), and Polyurethane (PU) each bring distinct mechanical advantages and compounding requirements."
        ],
        subsections: [
          {
            title: "Ethylene Vinyl Acetate (EVA) & POE Modifiers",
            content: "EVA offers ultra-lightweight cushioning and energy return. Blending EVA 18% or 28% with Polyolefin Elastomers (POE) improves compression set and bounce resilience for athletic shoes."
          },
          {
            title: "Thermoplastic Rubber (TPR) Soles",
            content: "TPR compounds based on SBS block copolymers provide easy processability, excellent rubber-like grip, and 100% recyclability without requiring vulcanization."
          },
          {
            title: "Polyurethane (PU) Systems",
            content: "PU systems yield superior abrasion resistance, high load-bearing capacity, and flex life, making them preferred for ergonomic safety shoes and premium footwear."
          }
        ]
      }
    ]
  },
  {
    slug: "role-of-anti-moisture-powder-in-footwear-molding",
    title: "Eliminating Moisture & Bubbles in EVA & Rubber Molding: Pass Microns Anti-Moisture Powder",
    excerpt: "Learn how active calcium oxide anti-moisture desiccant powder eliminates humidity defects, surface pinholes, and blistering in footwear rubber and plastic molding.",
    category: "Additives & Fillers",
    readTime: "5 min read",
    publishDate: "November 14, 2026",
    author: "Pass Microns Technical Specialist",
    authorTitle: "Desiccant & Filler Division",
    imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg",
    imageAlt: "Pass Microns Anti-Moisture Powder and mineral fillers for footwear compounding",
    tags: ["Pass Microns", "Anti-Moisture Powder", "Desiccant", "Calcium Carbonate", "Porosity Fix"],
    content: [
      {
        heading: "The Humidity Defect Problem in Polymer Compounding",
        body: [
          "During storage or transport, mineral fillers like Calcium Carbonate, China Clay, and Silica absorb ambient moisture. During high-temperature vulcanization or injection molding, this trapped moisture vaporizes.",
          "The resulting steam causes pinholes, surface blisters, porosity, reduced tensile strength, and high reject rates in shoe sole production."
        ],
        subsections: [
          {
            title: "How Active Anti-Moisture Desiccant Powder Works",
            content: "Pass Microns Anti-Moisture Powder chemically binds free moisture present in raw material batches before heating, transforming it into stable hydrated compounds that will not release steam at processing temperatures."
          },
          {
            title: "Key Advantages for Footwear Manufacturers",
            content: "Prevents pre-drying costs, enhances surface gloss, reduces scrap rate, and ensures consistent density in EVA sheets, TPR compounds, and rubber soles."
          }
        ]
      }
    ]
  },
  {
    slug: "mold-release-agents-silicone-emulsions-footwear",
    title: "Optimizing Mold Release Agents & Silicone Emulsions for Footwear Production",
    excerpt: "Explore mold care strategies: selecting water-based silicone emulsions, sacrificial mold release sprays, and mold cleaners for efficient footwear sole stripping.",
    category: "Mold Care & Processing",
    readTime: "5 min read",
    publishDate: "October 30, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Chemical Auxiliaries Specialist",
    imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-substance-still-life_23-2149510785.jpg",
    imageAlt: "Silicone emulsions and mold release chemical agents in lab",
    tags: ["Silicone Emulsion", "Mold Release", "Wacker", "Footwear Molding", "Processing Aid"],
    content: [
      {
        heading: "Improving Cycle Times with Quality Mold Release",
        body: [
          "In automated EVA compression molding and PU direct injection footwear lines, efficient mold release agents prevent sole sticking, tearing, and surface defects.",
          "Using high-grade silicone emulsions (such as Wacker silicone emulsions) ensures clean demolding without leaving heavy residue build-up on aluminum or steel molds."
        ]
      }
    ]
  }
];
