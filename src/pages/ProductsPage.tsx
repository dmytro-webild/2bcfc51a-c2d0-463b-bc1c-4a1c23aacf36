import SEO from "@/components/SEO";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Package, CheckCircle } from "lucide-react";

export default function ProductsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "AS Polychem Footwear Chemical & Polymer Raw Materials Catalog",
      "image": "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg",
      "description": "Comprehensive B2B catalogue of 350+ footwear chemicals, polymers, rubbers, fillers, curatives, and plasticizers.",
      "brand": {
        "@type": "Brand",
        "name": "AS Polychem"
      },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "INR",
        "highPrice": "100000",
        "lowPrice": "100",
        "offerCount": "350"
      }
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
          "name": "Products",
          "item": "https://aspolychem.org/products"
        }
      ]
    }
  ];

  return (
    <>
      <SEO
        title="Product Catalog | 78 Core Products & 350+ Grades | AS Polychem"
        description="Search 78 listed catalogue products & 350+ material grades: EVA compound supplier India, SBR rubber, TPU, NBR, EPDM, Carbon black, Zinc oxide, Precipitated silica & PVC resin."
        canonical="https://aspolychem.org/products"
        keywords="EVA compound supplier India, SBR rubber supplier India, TPU supplier India, NBR rubber supplier, EPDM rubber distributor India, Carbon black supplier India, Zinc oxide supplier India, Precipitated silica supplier, PVC resin supplier India, Polymer raw material supplier India, Rubber chemicals distributor India, AS Polychem catalogue"
        schema={schema}
      />

      {/* Hero Header Section */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Package className="w-4 h-4" />
            <span>78 Core Catalogue Products • 350+ Material Grades</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            AS Polychem B2B Product & Chemical Catalog
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Search, filter, and inspect our <strong className="text-foreground">78 listed core catalogue products</strong> across 6 chemical categories, representing over <strong className="text-foreground">350+ specialized material grades and formulations</strong>. As a premier EVA compound supplier in India, SBR rubber supplier, TPU supplier, NBR rubber supplier, EPDM rubber distributor, Carbon black supplier, Zinc oxide supplier, Precipitated silica supplier, and PVC resin supplier, we provide seamless Pan India distribution from our Agra and Kanpur hubs.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" /> Pan India Supply
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" /> Agra Office & Kanpur Office
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" /> 26+ Authorized Global Brands
            </span>
          </div>
        </div>
      </section>

      {/* Pricing / Product Catalogue Tier Cards */}
      <div id="pricing">
        <PricingTierCards title="Interactive Product Catalog" />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Custom Compounding & Bulk Order Desk"
          title="Inquire about any chemical item from our catalogue"
          description="Specify your target compound specifications, hardness (Shore A), or monthly volume requirements. Our Agra & Kanpur technical desks respond within 2 hours."
        />
      </div>
    </>
  );
}
