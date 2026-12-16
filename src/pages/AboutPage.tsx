import SEO from "@/components/SEO";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import PartnerLogos from "@/components/sections/partners/PartnerLogos";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Award, Building2, Truck, ShieldCheck, Layers, Sparkles, CheckCircle2 } from "lucide-react";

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
      "description": "Leading Pan India B2B polymer raw material supplier & rubber chemicals distributor. SBR rubber supplier India, EVA compound supplier India, TPU, NBR, EPDM distributor.",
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
        title="About AS Polychem | Polymer Raw Material Supplier & Rubber Chemicals Distributor India"
        description="Learn about AS Polychem (India) LLP. Founded in 1998 by Mr. Anoop Agarwal. Premier EVA compound supplier India, SBR rubber supplier India, TPU supplier, NBR, EPDM, Carbon black, Zinc oxide & Silica distributor."
        canonical="https://aspolychem.org/about-us"
        keywords="About AS Polychem, Anoop Agarwal, EVA compound supplier India, SBR rubber supplier India, TPU supplier India, NBR rubber supplier, EPDM rubber distributor India, Carbon black supplier India, Zinc oxide supplier India, Precipitated silica supplier, PVC resin supplier India, Polymer raw material supplier India, Rubber chemicals distributor India, Agra chemical office, Kanpur polymer office"
        schema={schema}
      />

      {/* Hero Header Section */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Award className="w-4 h-4" />
            <span>Est. 1998 • 27+ Years Industry Leadership</span>
          </div>
          <TerminalTitleSweep
            text="About AS Polychem — India's Premier Polymer & Rubber Sourcing Partner"
            className="max-w-[18em] text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight text-foreground"
          />
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Founded in 1998 by Mr. Anoop Agarwal, A S POLYCHEM (INDIA) LLP is a market leader and trusted <strong className="text-foreground font-semibold">polymer raw material supplier & rubber chemicals distributor in India</strong>. Operating through dual strategic hubs in <strong className="text-foreground font-semibold">Agra Office</strong> and <strong className="text-foreground font-semibold">Kanpur Office</strong>, we provide seamless nationwide distribution across India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/products" className="btn-primary min-h-[3rem] px-6">
              <span className="btn-label">Browse 78 Product Categories</span>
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
        description={`A S POLYCHEM (INDIA) LLP is a market leader in supplying high-performance raw materials to footwear sole manufacturers nationwide across India.\n\nOperating through state-of-the-art facilities in both Agra and Kanpur, Uttar Pradesh, we provide seamless Pan India distribution for 78 core catalogue products representing over 350+ material grades under one roof. Our success rests on three foundational pillars: absolute honesty, lasting customer relationships, and zero-delay logistics.`}
        imageSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796852391855-s9twixsi.png?_wi=1"
        imageAlt="A.S. POLYCHEM (INDIA) LLP Agra Office & Warehouse Facility"
        facilityBadge="Agra Office Facility & Distribution Center"
        facilityAddress="Khasra No. 131 & 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, UP"
        items={[
          { name: "Agra Office" },
          { name: "Kanpur Office" },
          { name: "Pan India Supply" },
          { name: "78 Catalogue Products" },
          { name: "350+ Material Grades" },
          { name: "26+ Major Brands" }
        ]}
      />

      {/* Verified Commercial Product & Supplier Divisions */}
      <section className="py-[var(--section-space)] bg-background border-b border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Comprehensive Product Portfolio
            </span>
            <TerminalTitleSweep
              text="Commercial & Technical Sourcing Capabilities"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-foreground"
            />
            <p className="mt-3 text-muted-foreground text-pretty text-[length:var(--text-body)]">
              Our 78 listed catalogue products represent over 350+ individual material grades across primary chemical disciplines:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">EVA Compound & Polymer Supplier</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Leading <strong className="text-foreground font-semibold">EVA compound supplier India</strong> supplying EVA 18%, EVA 28%, Polyolefin Elastomers (POE 8150/8200), EVA Softeners, Bouncers, and TPR/TPU granules for lightweight sole molding.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> EVA 18% & EVA 28% Compounds</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> POE Modifiers & SBS Granules</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> TPU Granules & TPR Compounds</li>
              </ul>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">Synthetic & Natural Rubber Sourcing</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Premier <strong className="text-foreground font-semibold">SBR rubber supplier India</strong>, NBR rubber supplier, and EPDM rubber distributor supplying Styrene Butadiene Rubber (SBR 1502/1712), PBR 9000, NBR, and EPDM for durable outsoles and industrial seals.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> SBR 1502 & 1712 Grades</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Polybutadiene (PBR) & NBR Rubber</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> EPDM & Natural RMA Rubber</li>
              </ul>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">Fillers, Activators & Chemicals</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Authorized <strong className="text-foreground font-semibold">Carbon black supplier India</strong>, Zinc oxide supplier India, Precipitated silica supplier, and Pass Microns Anti-Moisture Powder distributor for footwear vulcanization and color compounding.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Carbon Black & Precipitated Silica</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Zinc Oxide & Stearic Acid</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Pass Microns Anti-Moisture Powder</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Pillars & Infrastructure Section */}
      <section className="py-[var(--section-space)] bg-background/50 border-b border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Our Structural Advantages
            </span>
            <TerminalTitleSweep
              text="Why Footwear & Rubber Manufacturers Trust AS Polychem"
              className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-foreground"
            />
            <p className="mt-3 text-muted-foreground text-pretty text-[length:var(--text-body)]">
              Over two decades of compounding clarity, genuine brand sourcing, and nationwide logistics infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">Agra & Kanpur Offices (Equal Prominence)</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strategic dual-office infrastructure in Agra and Kanpur ensures immediate local presence in North India's major footwear manufacturing hubs, alongside full Pan India supply capabilities.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 text-xs font-mono text-accent font-semibold">
                Agra Office & Kanpur Office
              </div>
            </div>

            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">78 Catalogue Categories • 350+ Grades</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  From Natural & Synthetic Rubbers (SBR, PBR, NBR) to EVA 18%/28%, POE, Polyurethane systems, Calcium Carbonate, Silica, and Pass Microns Anti-Moisture Powder — complete one-stop procurement.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 text-xs font-mono text-accent font-semibold">
                Comprehensive Catalog
              </div>
            </div>

            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl backdrop-blur-sm group hover:border-accent/40 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-foreground font-[family-name:var(--font-heading)] mb-2 group-hover:text-accent transition-colors">Pan India Supply Security</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We maintain robust buffer stocks to protect shoe manufacturers from market price volatility, batch shortages, and transport delays.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 text-xs font-mono text-accent font-semibold">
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
