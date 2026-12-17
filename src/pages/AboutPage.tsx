import { useState } from "react";
import SEO from "@/components/SEO";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import PartnerLogos from "@/components/sections/partners/PartnerLogos";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import EnquiryModal from "@/components/ui/EnquiryModal";
import { Award, Truck, ShieldCheck, Layers, Sparkles, CheckCircle2, UserCheck, HeartHandshake, FileCheck, Wrench, BarChart3 } from "lucide-react";

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const handleOpenModal = (title: string) => {
    setModalTitle(title);
    setModalOpen(true);
  };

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

      {/* 1. HERO HEADER SECTION - WHO WE ARE */}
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
          <p className="mt-5 max-w-[46rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Founded in 1998 by <strong className="text-foreground font-semibold">Mr. Anoop Agarwal</strong>, A S POLYCHEM (INDIA) LLP is a market leader and trusted <strong className="text-foreground font-semibold">polymer raw material supplier & rubber chemicals distributor in India</strong>. Operating through dual strategic hubs in <strong className="text-foreground font-semibold">Agra Office</strong> and <strong className="text-foreground font-semibold">Kanpur Office</strong>, we deliver seamless Pan India supply for over 78 catalogue product lines representing 350+ material grades.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleOpenModal("Request Company Profile & Technical Datasheet")}
              className="btn-primary min-h-[3rem] px-6"
            >
              <span className="btn-label">Request Corporate Profile</span>
            </button>
            <a href="/products" className="btn-secondary min-h-[3rem] px-6">
              <span className="btn-label">Browse 78 Catalogue Products</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE & CORE BUSINESS EXPERTISE */}
      <AboutCentredStatementLogos
        label="Who We Are & Our Business Expertise"
        title="AS POLYCHEM — Architects of What's Possible"
        description={`A S POLYCHEM (INDIA) LLP specializes in supplying high-performance raw materials to footwear sole manufacturers and rubber compounders nationwide across India.\n\nOperating through state-of-the-art office and distribution hubs in both Agra Office and Kanpur Office, Uttar Pradesh, we provide seamless Pan India distribution for 78 core catalogue products representing over 350+ material grades under one roof. Our success rests on three foundational pillars: absolute honesty, lasting customer relationships, and zero-delay logistics.`}
        imageSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796852391855-s9twixsi.png?_wi=1"
        imageAlt="A.S. POLYCHEM (INDIA) LLP Agra Office & Distribution Hub"
        facilityBadge="Agra Office Facility & Central Warehouse Hub"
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

      {/* 3. PRODUCT PORTFOLIO & CATEGORIES */}
      <section className="py-[var(--section-space)] bg-background border-b border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Our Product Portfolio
            </span>
            <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-foreground">
              78 Core Catalogue Offerings • 350+ Material Grades
            </h2>
            <p className="mt-3 text-muted-foreground text-pretty text-[length:var(--text-body)]">
              Comprehensive chemical, polymer, and rubber raw materials tailored for footwear and elastomeric compounding:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/80 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">EVA Compounds & Polymers</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Leading <strong className="text-foreground font-semibold">EVA compound supplier India</strong> providing EVA with 18% VA, EVA with 28% VA, POE 8150/8200 modifiers, TPU granules, and TPR compounds.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> EVA with 18% VA & EVA with 28% VA Compounds</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> POE Bounce Modifiers & SBS</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> TPU Granules & TPR Soles</li>
              </ul>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/80 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Synthetic & Natural Rubbers</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Premier <strong className="text-foreground font-semibold">SBR rubber supplier India</strong>, NBR supplier, and EPDM distributor for outsoles, gaskets, and industrial seals.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> SBR 1502 & SBR 1712 Rubber</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Polybutadiene (PBR) & NBR</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> EPDM Rubber & Natural Rubber</li>
              </ul>
            </div>

            <div className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/80 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Fillers, Activators & Desiccants</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Authorized <strong className="text-foreground font-semibold">Carbon black supplier India</strong>, Zinc oxide supplier, Precipitated silica supplier, and Pass Microns desiccant distributor.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-border/60 text-xs font-mono text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Carbon Black & Silica Fillers</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Zinc Oxide & Vulcanizing Curatives</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> Pass Microns Anti-Moisture Powder</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRANDS & PARTNERSHIPS */}
      <PartnerLogos
        label="Brands & Global Strategic Partnerships"
        title="Authorized Distribution & Brand Network"
        description="We partner directly with 26+ industry leaders to bring certified prime polymer raw materials and genuine chemicals to footwear manufacturers."
      />

      {/* 5, 6, 7, 8 & 9. DETAILED CORPORATE PILLARS */}
      <section className="py-[var(--section-space)] bg-background/50 border-b border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              Operational Excellence & Customer Focus
            </span>
            <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-foreground">
              How We Help Manufacturers & Industrial Buyers
            </h2>
            <p className="mt-3 text-muted-foreground text-pretty text-[length:var(--text-body)]">
              Grounded in technical support, batch consistency, dual-office logistics, and fair commercial terms:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Approach to Customer Relationships */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Our Approach to Customer Relationships</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We prioritize Customer Satisfaction over short-term sales. Every compounding requirement is handled with complete commercial honesty, clear lead times, and dedicated account support.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                Transparent & Trust-Driven Partnerships
              </div>
            </div>

            {/* Sourcing & Supply Capabilities */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Sourcing & Supply Capabilities</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Equipped with dual distribution hubs in <strong className="text-foreground">Agra Office</strong> and <strong className="text-foreground">Kanpur Office</strong>, we maintain strategic buffer stocks to shield customers from market shortages and price swings.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                Agra Office & Kanpur Office • Pan India Logistics
              </div>
            </div>

            {/* Commitment to Quality & Consistency */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Commitment to Quality & Consistency</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every batch delivered undergoes strict quality inspection. We provide manufacturer Certificates of Analysis (COA), zero-adulteration guarantees, and pure grade verification.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                Certified Batch Quality & COA Compliance
              </div>
            </div>

            {/* Technical Support & Formulation Guidance */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Technical Support & Compounding Help</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Our polymer engineering team assists shoe sole compounders in adjusting Shore A hardness, eliminating surface pinholes, optimizing cure time, and improving DIN abrasion resistance.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                Formulation & Sole Defect Troubleshooting
              </div>
            </div>

            {/* How We Help Industrial Customers */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">How We Help Manufacturers</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We lower unit production costs by optimizing filler-polymer ratios, reducing mould reject rates with desiccant additives, and providing single-invoice one-stop procurement.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                Cost Optimization & Scrap Reduction
              </div>
            </div>

            {/* Leadership & Founder Vision */}
            <div className="card p-6 flex flex-col justify-between rounded-[var(--radius-card)] bg-card/60 border border-border shadow-2xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent mb-4">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-foreground font-[family-name:var(--font-heading)] mb-2">Founder Leadership (Mr. Anoop Agarwal)</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Established in 1998 under the vision of Mr. Anoop Agarwal, AS Polychem has grown into a cornerstone supplier powering thousands of shoe sole production lines across India.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 font-mono text-[0.7rem] text-accent font-semibold">
                27+ Years Visionary Industry Guidance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY BANNER */}
      <TestimonialParticleRoad
        label="Our Core Business Philosophy"
        quote="At the heart of everything we do lies one core belief — Customer Satisfaction. Every decision, every innovation, and every technical recommendation is designed to create real value and long-term satisfaction for our footwear manufacturing partners."
        name="A S POLYCHEM (INDIA) LLP"
        role="Agra Office & Kanpur Office • Pan India Supply"
        company="Architects of What's Possible"
        avatarSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
        avatarAlt="AS Polychem India LLP Corporate Brand Logo"
      />

      {/* CONTACT SECTION WITH DUAL OFFICE PROMINENCE */}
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

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        subtitle="Agra Office & Kanpur Office technical team responds within 2 business hours."
      />
    </>
  );
}
