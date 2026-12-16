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
        title="Product Catalog | 350+ Footwear Polymers & Specialty Chemicals | AS Polychem"
        description="Search and filter 350+ footwear chemical raw materials, rubbers, EVA, POE, PU systems, blowing agents, and fillers supplied by AS Polychem across Pan India."
        canonical="https://aspolychem.org/products"
        keywords="AS Polychem products, footwear chemical catalog, SBR, PBR, EVA compound, calcium carbonate, Pass Microns anti moisture, silicone release agent, footwear polymer search"
        schema={schema}
      />

      {/* Hero Header Section */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Package className="w-4 h-4" />
            <span>350+ Products Available Under One Roof</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            AS Polychem Complete B2B Product Catalog
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Search, filter, and inspect over 350+ high-grade polymers, natural & synthetic rubbers, pigments, curative agents, and processing auxiliaries for footwear sole manufacturing.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" /> Pan India Supply
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" /> Agra & Kanpur Distribution Hubs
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
