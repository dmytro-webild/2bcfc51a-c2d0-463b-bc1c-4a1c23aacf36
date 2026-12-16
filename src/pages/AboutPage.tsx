import SEO from "@/components/SEO";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import PartnerLogos from "@/components/sections/partners/PartnerLogos";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Award, Building2, Truck } from "lucide-react";

export default function AboutPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "A S POLYCHEM (INDIA) LLP",
      "alternateName": "AS Polychem",
      "url": "https://aspolychem.org",
      "logo": "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg",
      "foundingDate": "1998",
      "founder": {
        "@type": "Person",
        "name": "Mr. Anoop Agarwal"
      },
      "description": "Leading B2B supplier and distributor of footwear raw materials, polymers, synthetic rubbers, EVA, POE, PU systems, and specialty chemicals across Pan India.",
      "telephone": ["+91-97593-22700", "+91-97593-32700"],
      "email": "info@aspolychem.com",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover",
          "addressLocality": "Agra",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "282007",
          "addressCountry": "IN"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "J-20, Panki Site 3, Panki Industrial Area Site 3",
          "addressLocality": "Kanpur",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "208022",
          "addressCountry": "IN"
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
          "name": "About Us",
          "item": "https://aspolychem.org/about-us"
        }
      ]
    }
  ];

  return (
    <>
      <SEO
        title="About AS Polychem | 27+ Years Footwear Chemical & Polymer Distributor"
        description="Learn about AS Polychem (India) LLP. Founded in 1998 by Mr. Anoop Agarwal, supplying 350+ chemical & polymer raw materials to footwear sole manufacturers across Pan India from Agra & Kanpur offices."
        canonical="https://aspolychem.org/about-us"
        keywords="About AS Polychem, Anoop Agarwal, footwear raw material supplier, Agra chemical office, Kanpur polymer office, Pan India polymer supply, footwear sole chemicals India"
        schema={schema}
      />

      {/* Hero Header Section */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Est. 1998 • 27+ Years Industry Leadership</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            About AS Polychem — Architects of Chemical & Polymer Excellence
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Founded in 1998 by Mr. Anoop Agarwal, A S POLYCHEM (INDIA) LLP has grown into one of India's premier B2B suppliers and distributors of high-grade footwear raw materials, polymers, synthetic rubbers, and specialty chemicals.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/products" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">Browse 350+ Products</span>
            </a>
            <a href="/contact-us" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Contact Agra & Kanpur Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Core Company Statement & Facilities */}
      <AboutCentredStatementLogos
        label="Who We Are & Why Us"
        title="AS POLYCHEM — Architects of What's Possible"
        description={`A S POLYCHEM (INDIA) LLP is a market leader in supplying high-performance raw materials to footwear sole manufacturers nationwide across India.\n\nOperating through state-of-the-art facilities in both Agra and Kanpur, Uttar Pradesh, we provide seamless Pan India distribution for over 350+ raw materials under one roof. Our success rests on three foundational pillars: absolute honesty, lasting customer relationships, and zero-delay logistics.`}
        imageSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796852391855-s9twixsi.png"
        imageAlt="A.S. POLYCHEM (INDIA) LLP Agra Office & Warehouse Facility"
        facilityBadge="Agra Office Facility & Distribution Center"
        facilityAddress="Khasra No. 131 & 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, UP"
        items={[
          { name: "Agra Office" },
          { name: "Kanpur Office" },
          { name: "Pan India Supply" },
          { name: "350+ Raw Materials" },
          { name: "26+ Major Brands" }
        ]}
      />

      {/* Detailed Pillars & History Section */}
      <section className="py-[var(--section-space)] bg-background/50 border-y border-border/30">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Our Structural Advantages
            </span>
            <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight">
              Why Footwear Manufacturers Trust AS Polychem
            </h2>
            <p className="mt-3 text-muted-foreground text-pretty">
              Over two decades of compounding clarity, genuine brand sourcing, and nationwide logistics infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold mb-2">Agra & Kanpur Offices (Equal Prominence)</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strategic dual-office infrastructure in Agra and Kanpur ensures immediate local presence in North India's major footwear manufacturing hubs, alongside full Pan India supply capabilities.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-mono text-muted-foreground">
                Agra Office & Kanpur Office
              </div>
            </div>

            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold mb-2">350+ Raw Materials Under One Roof</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  From Natural & Synthetic Rubbers (SBR, PBR, NBR) to EVA 18%/28%, POE, Polyurethane systems, Calcium Carbonate, Silica, and Pass Microns Anti-Moisture Powder — complete one-stop procurement.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-mono text-muted-foreground">
                Comprehensive Catalog
              </div>
            </div>

            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border/60">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold mb-2">Pan India Supply Security</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We maintain robust buffer stocks to protect shoe manufacturers from market price volatility, batch shortages, and transport delays.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-mono text-muted-foreground">
                Nationwide Logistics
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Philosophy */}
      <TestimonialParticleRoad
        label="Core Business Philosophy"
        quote="At the heart of everything we do lies one core belief — Customer Gratification. Every decision, every innovation, and every solution is designed to create real value and long-term satisfaction for our footwear manufacturing partners."
        name="A S POLYCHEM (INDIA) LLP"
        role="Agra Office & Kanpur Office • Pan India Supply"
        company="Architects of What's Possible"
        avatarSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
        avatarAlt="AS Polychem India LLP Corporate Brand Logo"
      />

      {/* Brand Partners Overview */}
      <PartnerLogos
        label="Authorized Global Supply Network"
        title="Our Authorized Brand Partners"
        description="Direct distribution and authorized supply agreements with 26+ leading national and global footwear chemical manufacturers."
      />

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Connect With Our Leadership & Technical Desk"
          title="Inquire with AS Polychem India LLP"
          description="Speak with our compounding specialists for product datasheets, batch availability, and competitive bulk quotes. Agra Office & Kanpur Office."
          itemsTitle="Agra Office & Kanpur Office (Equal Prominence - Pan India Supply)"
          items={[
            "Agra Office: Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh",
            "Kanpur Office: J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022",
            "Pan India Supply: Uninterrupted distribution across all Indian manufacturing hubs",
            "Phones: +91-97593-22700 / +91-97593-32700 | Email: info@aspolychem.com"
          ]}
        />
      </div>
    </>
  );
}
