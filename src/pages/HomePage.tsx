import SEO from "@/components/SEO";
import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import PartnerLogos from "@/components/sections/partners/PartnerLogos";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";
import { BLOG_POSTS } from "@/data/blogData";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "AS Polychem",
      "url": "https://aspolychem.org",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://aspolychem.org/products?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "A S POLYCHEM (INDIA) LLP",
      "alternateName": "AS Polychem India LLP",
      "url": "https://aspolychem.org",
      "logo": "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg",
      "foundingDate": "1998",
      "founder": {
        "@type": "Person",
        "name": "Mr. Anoop Agarwal"
      },
      "description": "Leading Pan India B2B supplier of footwear raw materials, polymers, synthetic rubbers, EVA, POE, PU systems, and 350+ specialty chemicals.",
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
    }
  ];

  return (
    <>
      <SEO
        title="AS Polychem | Polymer Raw Material Supplier & Rubber Chemicals Distributor India"
        description="AS Polychem India LLP is a leading Pan India B2B polymer raw material supplier & rubber chemicals distributor. SBR rubber, EVA compound, TPU, NBR, EPDM, Carbon Black, Zinc Oxide, Silica & 350+ materials across 78 catalogue products."
        canonical="https://aspolychem.org/"
        keywords="EVA compound supplier India, SBR rubber supplier India, TPU supplier India, NBR rubber supplier, EPDM rubber distributor India, Carbon black supplier India, Zinc oxide supplier India, Precipitated silica supplier, PVC resin supplier India, Polymer raw material supplier India, Rubber chemicals distributor India, footwear chemical supplier, AS Polychem Agra, AS Polychem Kanpur"
        schema={schema}
      />

      <ParticleYardStage
        introDelay={2.1}
        variant="logistics"
      />

      <LoaderNotchSplit
        brand="AS Polychem"
      />

      {/* Hero Section */}
      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Est. 1998 • Agra Office & Kanpur Office • Pan India Supply • 27+ Years Industry Leadership"
          title="Polymer Raw Material Supplier & Rubber Chemicals Distributor India"
          description="AS Polychem India LLP is a leading supplier of SBR rubber, EVA compounds, TPU, NBR, EPDM, Carbon Black, Zinc Oxide, Precipitated Silica, and 350+ material grades across 78 core catalogue products powering shoe sole manufacturers nationwide across Pan India."
          primaryButton={{
            text: "Browse 78 Product Categories",
            href: "/products"
          }}
          secondaryButton={{
            text: "Contact Agra & Kanpur Desk",
            href: "/contact-us"
          }}
          introDelay={2.1}
        />
      </div>

      {/* About Overview */}
      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Who We Are & Why Us"
          title="AS POLYCHEM — Architects of What's Possible"
          description={`Founded in 1998 by Mr. Anoop Agarwal, A S POLYCHEM (INDIA) LLP has established itself as a premier polymer raw material supplier and rubber chemicals distributor across India. With offices in Agra and Kanpur, Uttar Pradesh, we provide complete Pan India supply capabilities.\n\nFeaturing 78 listed catalogue product categories representing over 350+ specialized material grades under one roof, we serve as a one-stop solution for footwear manufacturers seeking compounding consistency, innovation, and performance.`}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796852391855-s9twixsi.png?_wi=2"
          imageAlt="A.S. POLYCHEM (INDIA) LLP Agra Office & Facility"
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
      </div>

      {/* Raw Materials Categories */}
      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Comprehensive Raw Material Solutions"
          title="Complete shoe sole raw materials under one roof"
          description="We work closely with footwear manufacturers to ensure uninterrupted supply, consistent quality, and technical clarity across all polymer and chemical categories."
          items={[
            {
              label: "Rubbers & Polymers",
              title: "Natural & Synthetic Rubbers, Polymers",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg?_wi=1",
              imageAlt: "Natural and synthetic rubbers, polymers raw material processing",
              cta: {
                text: "Explore Polymers",
                href: "/raw-materials#rubbers-polymers"
              }
            },
            {
              label: "Fillers & Colourants",
              title: "Fillers, Activators and Colourants",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg?_wi=1",
              imageAlt: "Pigments colorants and mineral fillers for footwear compounding",
              cta: {
                text: "Explore Fillers",
                href: "/raw-materials#fillers-colourants"
              }
            },
            {
              label: "Curative Systems",
              title: "Curatives & Sulphur Systems",
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-substance-still-life_23-2149510785.jpg?_wi=1",
              imageAlt: "Laboratory glassware with sulfur vulcanizing systems",
              cta: {
                text: "Explore Curatives",
                href: "/raw-materials#curatives"
              }
            },
            {
              label: "Plasticizers & Oils",
              title: "Plasticizers and Tackifying Agents",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-spraying-powder-paint-from-gun_23-2149878771.jpg?_wi=1",
              imageAlt: "Plasticizers and tackifying agents processing",
              cta: {
                text: "Explore Plasticizers",
                href: "/raw-materials#plasticizers"
              }
            },
            {
              label: "Silicone & Release",
              title: "Silicone Emulsions & Mould Release",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg?_wi=1",
              imageAlt: "Silicone emulsions and mould release agents lab",
              cta: {
                text: "Explore Mould Release",
                href: "/raw-materials#silicone-release"
              }
            },
            {
              label: "Speciality Additives",
              title: "Speciality Chemicals & Modifiers",
              imageSrc: "https://img.b2bpic.net/free-photo/glassware-arrangement-with-red-substance_23-2148794420.jpg?_wi=1",
              imageAlt: "Specialty chemicals and blowing agents arrangement",
              cta: {
                text: "Explore Specialty",
                href: "/raw-materials#specialty-additives"
              }
            }
          ]}
        />
      </div>

      {/* Product Catalog Teaser */}
      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Product Catalogue"
        />
      </div>

      {/* Authorized Brand Partners */}
      <div id="partners" data-webild-section="PartnerLogos" data-webild-section-id="PartnerLogos-1" data-section="partners">
        <PartnerLogos
          label="Authorized Global Supply Network"
          title="Our Reliable Partners"
          description="Direct distribution and partnership network with 26+ leading national and international footwear polymer and chemical manufacturers."
        />
      </div>

      {/* Core Business Vision */}
      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Core Business Vision"
          quote="At the heart of everything we do lies one core belief — Customer Satisfaction. Every decision, every innovation, and every solution is designed to create real value and long-term satisfaction for our footwear manufacturing partners."
          name="A S POLYCHEM (INDIA) LLP"
          role="Agra Office & Kanpur Office • Pan India Supply"
          company="Architects of What's Possible"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          avatarAlt="AS Polychem India LLP Brand Logo"
        />
      </div>

      {/* Latest Technical Blog Insights Section */}
      <section className="py-[var(--section-space)] bg-background/50 border-y border-border/30">
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
                Knowledge Hub & Technical Articles
              </span>
              <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-bold tracking-tight">
                Latest Footwear & Chemical Insights
              </h2>
            </div>
            <a href="/blog" className="btn-secondary self-start md:self-auto text-xs px-5 min-h-[2.5rem]">
              <span className="btn-label flex items-center gap-1.5">
                View All Articles <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article key={post.slug} className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/60 flex flex-col justify-between group">
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)] mb-4">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-background/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-accent font-mono text-[0.7rem] font-semibold">
                      {post.category}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-accent transition-colors leading-snug line-clamp-2">
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-3 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/40 flex items-center justify-between text-[0.7rem] font-mono text-muted-foreground">
                  <span>{post.publishDate}</span>
                  <a href={`/blog/${post.slug}`} className="text-accent font-semibold flex items-center gap-1 hover:underline">
                    Read More <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Footwear Industry Assistance"
          title="Frequently asked questions"
          description="Essential details regarding AS Polychem's raw material range, Agra Office & Kanpur Office distribution, brand partnerships, and technical compounding support."
          contactLabel="Need Technical Support?"
          contactTitle="Connect directly with our chemical compounding specialists at our Agra Office or Kanpur Office for datasheets, samples, and Pan India supply inquiries."
          contactButton={{
            text: "Contact Sales & Technical Team",
            href: "/contact-us"
          }}
          items={[
            {
              title: "What raw materials does AS Polychem supply for footwear manufacturing?",
              description: "We supply over 350+ raw materials for footwear soles, including Natural & Synthetic Rubbers (SBR, PBR, NBR), EVA, POE, SBS, PU Systems, Calcium Carbonate, Pass Microns Anti-Moisture Powder, Carbon Black, Precipitated Silica, Pigments, Blowing Agents, Silicone Emulsions, Mould Release Agents, Mould Cleaners, Zinc Stearates, Stearic Acid, Stabilizers, and Cork Powder/Granules."
            },
            {
              title: "Which top brands and manufacturers do you represent?",
              description: "AS Polychem is a trusted supplier and authorized dealer for leading national and international brands including KLJ Group, Rymbal, Pass Microns, Apar Specialty Oils, Ajanta Group, Microlite, Chopra's, Witmans Industries, LG Chem, Lotte, Apcotex, Himadri, PCBL, Sudarshan, Pidilite, Reliance Industries, Finerchem, NOCIL Limited, Relflex Stylamer, Madhu Silica, Wacker, Godrej, and Nimbasia."
            },
            {
              title: "Where are you located and what are your contact details?",
              description: "Our office and distribution units are located at:\n• Agra Office: Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh\n• Kanpur Office: J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022 (Uttar Pradesh State Code 09)\nWe supply Pan India. You can reach us by phone at +91-97593-22700 or +91-97593-32700, or via email at info@aspolychem.com."
            },
            {
              title: "How does AS Polychem support footwear manufacturers?",
              description: "Founded in 1998, AS Polychem brings over 27 years of footwear material expertise. Operating from our Agra Office and Kanpur Office, we supply Pan India to work closely with footwear manufacturers, ensuring uninterrupted supply, consistent product quality, technical clarity, and rapid adaptability to market shifts."
            }
          ]}
        />
      </div>

      {/* Contact Section */}
      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get In Touch With Us"
          title="Connect with AS Polychem India LLP"
          description="Inquire about footwear raw materials, request bulk compound quotations, or request technical product datasheets. We supply Pan India from our Agra Office and Kanpur Office."
          itemsTitle="Agra Office & Kanpur Office Locations (Pan India Supply)"
          items={[
            "Agra Office: Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh",
            "Kanpur Office: J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022 (Uttar Pradesh State Code 09)",
            "Pan India Supply: Uninterrupted, nationwide supply & distribution across India",
            "Phones: +91-97593-22700 / +91-97593-32700 | Email: info@aspolychem.com"
          ]}
          note="Agra Office & Kanpur Office — Pan India Supply"
          topics={[
            "Natural & Synthetic Rubbers (SBR, PBR, NBR, EVA, POE, SBS)",
            "Polyurethane (PU) Systems & Specialty Chemicals",
            "Fillers (Calcium Carbonate, Carbon Black, Silica, Pigments)",
            "Blowing Agents & Cork Powder/Granules",
            "Mould Release Agents, Silicone Emulsions & Waxes",
            "Curatives, Accelerators, Stearates & Stabilizers",
            "Bulk Quotation / General Inquiry"
          ]}
        />
      </div>
    </>
  );
}
