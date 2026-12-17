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
    slug: "how-to-choose-right-eva-compound-manufacturing",
    title: "How to Choose the Right EVA Compound for Footwear & Industrial Manufacturing",
    excerpt: "A technical guide for polymer procurement managers and compounders on selecting Vinyl Acetate percentages, Melt Flow Index (MFI), POE modifiers, and blowing agent ratios for EVA foam molding.",
    category: "Polymer Selection",
    readTime: "8 min read",
    publishDate: "December 15, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Polymer Engineering Desk",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg",
    imageAlt: "EVA compound granules and microcellular foam sole testing",
    tags: ["EVA Compound", "EVA with 18% VA", "EVA with 28% VA", "POE Modifier", "Footwear Midsoles", "Foam Compounding"],
    content: [
      {
        heading: "Understanding Ethylene Vinyl Acetate (EVA) Chemistry",
        body: [
          "Ethylene Vinyl Acetate (EVA) is a versatile thermoplastic copolymer widely utilized in microcellular foam midsoles, flip-flop sheets, injection-molded unit soles, and industrial shock-absorption padding.",
          "Selecting the right EVA grade requires a thorough evaluation of two fundamental polymer parameters: Vinyl Acetate (VA) content percentage and Melt Flow Index (MFI)."
        ],
        subsections: [
          {
            title: "1. Vinyl Acetate (VA) Percentage Selection: 18% vs. 28%",
            content: "EVA 18% VA provides higher tensile strength, stiffer modulus, and excellent structural shape retention, making it ideal for compression molded sheets and heavy-duty outsoles. Conversely, EVA 28% VA offers higher flexibility, transparency, superior filler acceptance, and ultra-soft cushioning favored for premium athletic shoe midsoles."
          },
          {
            title: "2. Melt Flow Index (MFI) & Mold Flow Compatibility",
            content: "For injection molding processes, higher MFI grades (18–25 g/10min) ensure low viscosity melt flow into intricate aluminum mold cavities. For compression molding press operations, lower MFI grades (2.5–6 g/10min) provide green strength during press expansion."
          }
        ]
      },
      {
        heading: "Blending Modifiers & Anti-Moisture Powder for Defect-Free Foam",
        body: [
          "Standard EVA compounds often suffer from shrinkage or compression set over long wear cycles. Blending Polyolefin Elastomers (POE 8150 or POE 8200) at 5%–15% ratios dramatically improves energy return resilience and flex life.",
          "Furthermore, humidity absorbed by mineral fillers (Calcium Carbonate, Silica) during storage can cause steam micro-voids, surface pinholes, and blistering. Incorporating Pass Microns Anti-Moisture Desiccant Powder chemically binds free moisture before vulcanization, yielding smooth, pinhole-free expanded foam skin."
        ]
      }
    ]
  },
  {
    slug: "difference-between-sbr-and-nbr-rubber",
    title: "Difference Between SBR and NBR Rubber: A Technical Comparison",
    excerpt: "Compare Styrene Butadiene Rubber (SBR 1502/1712) and Acrylonitrile Butadiene Rubber (NBR) across oil resistance, abrasion performance, tensile strength, and industrial applications.",
    category: "Rubber Compounding",
    readTime: "7 min read",
    publishDate: "December 12, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Elastomer Technical Group",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg",
    imageAlt: "Synthetic rubber compound testing SBR vs NBR in laboratory",
    tags: ["SBR Rubber", "NBR Rubber", "SBR 1502", "Oil Resistance", "Rubber Seals", "Footwear Outsoles"],
    content: [
      {
        heading: "SBR vs. NBR Polymer Backbone Breakdown",
        body: [
          "Both Styrene Butadiene Rubber (SBR) and Acrylonitrile Butadiene Rubber (NBR) are workhorse synthetic elastomers, but their distinct monomer chemistry tailors them for vastly different working environments.",
          "SBR is a copolymer of styrene and butadiene, designed primarily as a cost-effective, high-abrasion replacement for Natural Rubber in dry mechanical applications. NBR incorporates acrylonitrile (ACN), imparting extreme polarity and resistance to hydrocarbon oils, fuels, and industrial solvents."
        ],
        subsections: [
          {
            title: "Mechanical Strength & Abrasion Resistance (SBR)",
            content: "SBR 1502 (non-staining) and SBR 1712 (oil-extended) exhibit high tensile strength and outstanding DIN abrasion resistance when reinforced with Carbon Black (N330/N550). SBR is widely preferred for footwear outsoles, conveyor belts, and vehicle tires."
          },
          {
            title: "Fuel, Oil & Chemical Endurance (NBR)",
            content: "NBR grades (e.g. ACN content 33%–45%) maintain minimal volume swell when exposed to mineral oils, hydraulic fluids, and diesel fuel. NBR is essential for hydraulic oil seals, fuel hoses, O-rings, and oil-resistant work boots."
          }
        ]
      },
      {
        heading: "Compounding & Vulcanization Differences",
        body: [
          "SBR compounding relies on sulfur vulcanization with accelerators like MBTS and CBS. NBR requires careful plasticizer selection (such as DOP or polar ester plasticizers) to preserve low-temperature flexibility without sacrificing oil swell resistance.",
          "AS Polychem supplies prime SBR 1502, SBR 1712, and NBR rubber grades along with carbon black fillers and zinc oxide activators directly from Agra Office and Kanpur Office."
        ]
      }
    ]
  },
  {
    slug: "applications-of-tpu-in-industrial-manufacturing",
    title: "Applications of TPU in Industrial Manufacturing & High-Performance Footwear",
    excerpt: "Explore Thermoplastic Polyurethane (TPU) properties, polyester vs polyether TPU grades, injection molding parameters, and high-wear industrial applications.",
    category: "Polymer Applications",
    readTime: "6 min read",
    publishDate: "December 08, 2026",
    author: "AS Polychem Technical Specialist",
    authorTitle: "TPU & Elastomers Division",
    imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-substance-still-life_23-2149510785.jpg",
    imageAlt: "TPU granules and thermoplastic polyurethane extruded industrial components",
    tags: ["TPU", "Thermoplastic Polyurethane", "Industrial Belting", "Safety Shoes", "Abrasion Resistance"],
    content: [
      {
        heading: "Why TPU Bridges Rubber & Rigid Plastics",
        body: [
          "Thermoplastic Polyurethane (TPU) combines the elasticity and shock absorption of vulcanized rubber with the fast cycle times and 100% recyclability of thermoplastics.",
          "Available across a hardness spectrum from 60 Shore A to 75 Shore D, TPU provides exceptional tear strength, ozone resistance, transparency, and superior DIN abrasion endurance (<30 mm³ loss)."
        ],
        subsections: [
          {
            title: "Polyester-Based TPU vs. Polyether-Based TPU",
            content: "Polyester-based TPU offers maximum mechanical strength, cut growth resistance, and oil durability suitable for outsole studs and industrial gaskets. Polyether TPU excels in low-temperature flexibility and hydrolysis (microbial/moisture) resistance for underwater cable jackets and medical tubing."
          },
          {
            title: "Industrial & Footwear Application Spectrum",
            content: "In footwear, TPU is used for translucent unit sole inserts, shank supports, athletic cleats, and safety shoe toe caps. In general industry, TPU powers timing belts, pneumatic tubing, hydraulic wiper seals, and protective phone cases."
          }
        ]
      }
    ]
  },
  {
    slug: "types-of-carbon-black-and-their-applications",
    title: "Types of Carbon Black & Their Applications in Rubber & Plastics",
    excerpt: "A comprehensive guide to ASTM Carbon Black grades N220, N330, N550, N660, and N774. Understand surface area, particle size, structure, and reinforcing effects.",
    category: "Additives & Fillers",
    readTime: "7 min read",
    publishDate: "December 02, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Chemical & Fillers Desk",
    imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg",
    imageAlt: "Carbon black N330 N550 N660 reinforcing filler powders",
    tags: ["Carbon Black", "N330", "N550", "N660", "Rubber Reinforcement", "Fillers"],
    content: [
      {
        heading: "Understanding Carbon Black Structure & Reinforcement",
        body: [
          "Carbon Black is the single most critical reinforcing filler in the rubber industry. It dictates tensile strength, modulus, tear resistance, electrical conductivity, and hysteresis in cured elastomeric articles.",
          "ASTM classifies carbon black grades based on average particle diameter (nm) and surface area measured via Nitrogen Surface Area (NSA) and Iodine Absorption number."
        ],
        subsections: [
          {
            title: "1. N220 & N330 (High-Reinforcing Furnace Black)",
            content: "N330 features small particle sizes (26–30 nm) and high surface area, yielding outstanding abrasion endurance and high tensile strength. Preferred for tire treads, heavy-duty conveyor belts, and durable rubber shoe outsoles."
          },
          {
            title: "2. N550 & N660 (Fast-Extruding & General Purpose Black)",
            content: "N550 and N660 feature medium particle sizes (40–60 nm) providing low die swell, fast extrusion speeds, smooth surface finish, and high resilience. Ideal for inner tubes, hose covers, molded rubber grommets, and footwear heel pads."
          }
        ]
      }
    ]
  },
  {
    slug: "how-to-select-right-polymer-raw-material-supplier",
    title: "How to Select the Right Polymer Raw Material Supplier in India",
    excerpt: "Essential checklist for industrial procurement officers evaluating polymer distributors: COA compliance, multi-hub logistics, buffer stock stability, and technical support.",
    category: "Procurement Strategy",
    readTime: "6 min read",
    publishDate: "November 25, 2026",
    author: "AS Polychem Leadership",
    authorTitle: "Procurement & Supply Chain Division",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796852391855-s9twixsi.png?_wi=1",
    imageAlt: "AS Polychem warehouse logistics and raw material dispatch hub in Agra and Kanpur",
    tags: ["Polymer Supplier", "Raw Material Procurement", "Supply Chain", "Buffer Stock", "Agra Office", "Kanpur Office"],
    content: [
      {
        heading: "Key Evaluation Criteria for Industrial Raw Material Sourcing",
        body: [
          "In the competitive polymer and rubber manufacturing landscape, line shutdowns caused by delayed raw material shipments or inconsistent batch quality can erase profitability.",
          "Evaluating a polymer raw material supplier requires scrutinizing technical capabilities, inventory buffer depth, pricing transparency, and regional warehouse infrastructure."
        ],
        subsections: [
          {
            title: "1. Dual-Hub Regional Distribution (Agra & Kanpur)",
            content: "Suppliers with strategic regional office hubs in major manufacturing zones — like AS Polychem's Agra Office and Kanpur Office — guarantee 24-to-48 hour delivery response times and localized technical support."
          },
          {
            title: "2. Batch-to-Batch COA Quality Compliance",
            content: "Ensure your supplier provides verified manufacturer Certificates of Analysis (COA) for every shipment, guaranteeing pure prime grades without unannounced filler dilution or off-spec blending."
          }
        ]
      }
    ]
  },
  {
    slug: "understanding-different-grades-of-epdm-rubber",
    title: "Understanding Different Grades of EPDM Rubber: Properties & Selection",
    excerpt: "A guide to EPDM Mooney viscosity, ethylene content percentages, ENB diene cure speeds, sulfur vs peroxide vulcanization, and outdoor weathering applications.",
    category: "Rubber Compounding",
    readTime: "7 min read",
    publishDate: "November 18, 2026",
    author: "AS Polychem Technical Team",
    authorTitle: "Elastomer Technical Desk",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg",
    imageAlt: "EPDM synthetic rubber bales and extruded weatherstrip profile",
    tags: ["EPDM Rubber", "Mooney Viscosity", "Ethylene Content", "Weatherstripping", "Ozone Resistance"],
    content: [
      {
        heading: "EPDM Polymer Microstructure Breakdown",
        body: [
          "Ethylene Propylene Diene Monomer (EPDM) is renowned for its exceptional resistance to outdoor weathering, UV solar radiation, ozone attack, and high-pressure steam.",
          "Selecting the correct EPDM grade involves balancing three structural variables: Ethylene ratio (%), Diene type and level (ENB %), and Mooney Viscosity."
        ],
        subsections: [
          {
            title: "Ethylene Content (%) & Filler Capacity",
            content: "High-ethylene EPDM grades (65%–75% ethylene) exhibit semi-crystalline structure, enabling high loading of low-cost fillers and plasticizer oils while yielding high green strength for dense extruded profiles."
          },
          {
            title: "Sulfur vs. Peroxide Vulcanization Systems",
            content: "Sulfur vulcanization provides high tensile strength and tear resistance for weatherstripping. Peroxide curing delivers superior heat aging resistance (>150°C) and exceptionally low compression set required for high-temperature automotive gaskets."
          }
        ]
      }
    ]
  }
];
