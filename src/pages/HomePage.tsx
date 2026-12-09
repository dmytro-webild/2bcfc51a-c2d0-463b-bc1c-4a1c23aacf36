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

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="logistics"
      />

      <LoaderNotchSplit
        brand="AS Polychem"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Est. 1998 • Agra, India • 27+ Years Industry Expertise"
          title="Footwear Chemical & Polymer Raw Materials"
          description="AS Polychem India LLP is Agra's leading supplier of high-quality polymers, rubbers, PU systems, and specialty chemical compounds powering durable, comfortable, and high-performance shoe soles."
          primaryButton={{
            text: "Explore 350+ Raw Materials",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Contact Sales & Technical Team",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Who We Are & Why Us"
          title="AS POLYCHEM — Architects of What's Possible"
          description="Founded in 1998 in Agra — one of India's key footwear manufacturing hubs — AS Polychem has grown into a trusted supplier of polymers, rubber materials, additives, and specialty compounds. Built on Customer Gratification and system-powered teamwork, our strength lies in deep industry understanding, long-standing supplier relationships, consistent product quality, and transparent business practices."
          items={[
            {
              name: "Est. 1998 in Agra"
            },
            {
              name: "27+ Years Expertise"
            },
            {
              name: "350+ Raw Materials"
            },
            {
              name: "Customer Gratification"
            },
            {
              name: "26+ Major Brands"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Comprehensive Raw Material Solutions"
          title="Complete shoe sole raw materials under one roof"
          description="We work closely with footwear manufacturers to ensure uninterrupted supply, consistent quality, and technical clarity across all polymer and chemical categories."
          items={[
            {
              label: "Rubbers & Polymers",
              title: "Natural & Synthetic Rubbers, Polymers",
              description: "High-grade Natural Rubber, SBR, PBR, NBR, EPDM, Butyl Rubber, EVA Resins, POE, SBS, LDPE, HDPE, LLDPE, TPU, HIPS, GPPS, and ABS engineered for maximum sole durability and high tensile strength.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg",
              imageAlt: "Natural and synthetic rubbers, polymers raw material processing",
              cta: {
                text: "View Polymers",
                href: "#pricing"
              }
            },
            {
              label: "Fillers & Colourants",
              title: "Fillers, Activators and Colourants",
              description: "Premium Precipitated Silica, Carbon Black, Specialty Carbon, Zinc Oxide, Anti-Moisture Powder, Calcium Carbonate, China Clay, Talc Powder, Stearic Acid, Zinc Stearate, DEG, PEG 4000, Reclaim Rubber, Magnesium Oxide, Titanium Dioxide, Paraffin Wax, M.C Wax, and Pigments.",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg",
              imageAlt: "Pigments colorants and mineral fillers for footwear compounding",
              cta: {
                text: "Explore Fillers",
                href: "#pricing"
              }
            },
            {
              label: "Curative Systems",
              title: "Curatives & Sulphur Systems",
              description: "High-purity Sulphur, Insoluble Sulphur, S-80 Masterbatch, MBT, MBTS, CBS, TBBS, TMT, DPG, ZDEC, ZMBT, Mercure F, TMQ, SP, Mertard PVI, Mernox 445, and Mernox CPL vulcanization accelerators.",
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-substance-still-life_23-2149510785.jpg",
              imageAlt: "Laboratory glassware with colorful substance still life",
              cta: {
                text: "View Curatives",
                href: "#pricing"
              }
            },
            {
              label: "Plasticizers & Oils",
              title: "Plasticizers and Tackifying Agents",
              description: "DOP, DBA, DOTP, Petroleum Resin (C5/C9), CPW, Petroleum Jelly, Wooden Rosin, DCP, and specialty processing oils for optimal elasticity, softness, and tack strength.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-spraying-powder-paint-from-gun_23-2149878771.jpg",
              imageAlt: "Plasticizers and tackifying agents processing",
              cta: {
                text: "View Plasticizers",
                href: "#pricing"
              }
            },
            {
              label: "Silicone & Release",
              title: "Silicone Emulsions & Mold Release",
              description: "Silicone HS, E74, E41M, E83F, PU Mould Release Agents, Silicon E40, Silicone Fluids 350 & 1000, Silicone Gum, Liquid Anti-Tack, and specialized mold cleaners.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg",
              imageAlt: "Silicone emulsions and mold release agents lab",
              cta: {
                text: "Inquire Mold Care",
                href: "#contact"
              }
            },
            {
              label: "Speciality Additives",
              title: "Speciality Chemicals & Modifiers",
              description: "TAIC E-50%, TAIC P-70%, TAIC S-100%, S169, DPTT, EVA Softener, EVA Bouncer, EVA Abrasive, and EVA Anti-Shrinkage crosslinking agents for high-performance footwear soles.",
              imageSrc: "https://img.b2bpic.net/free-photo/glassware-arrangement-with-red-substance_23-2148794420.jpg",
              imageAlt: "Glassware arrangement with red substance",
              cta: {
                text: "Explore Specialty",
                href: "#pricing"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Product Catalogue"
        />
      </div>

      <div id="partners" data-webild-section="PartnerLogos" data-webild-section-id="PartnerLogos-1" data-section="partners">
        <PartnerLogos
          label="Authorized Global Supply Network"
          title="Our Reliable Partners"
          description="Direct distribution and partnership network with 26 leading national and international footwear polymer and chemical manufacturers."
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Core Business Vision"
          quote="At the heart of everything we do lies one core belief — Customer Gratification. Every decision, every innovation, and every solution is designed to create real value and long-term satisfaction for our footwear manufacturing partners."
          name="A S POLYCHEM (INDIA) LLP"
          role="Agra Headquarters"
          company="Architects of What's Possible"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          avatarAlt="AS Polychem India LLP Logo"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Footwear Industry Assistance"
          title="Frequently asked questions"
          description="Essential details regarding AS Polychem's raw material range, Agra hub distribution, brand partnerships, and technical compounding support."
          contactLabel="Need Technical Support?"
          contactTitle="Connect directly with our chemical compounding specialists in Agra for datasheets and sample dispatches."
          contactButton={{
            text: "Contact Agra Sales Team",
            href: "#contact"
          }}
          items={[
            {
              title: "What raw materials does AS Polychem supply for footwear manufacturing?",
              description: "We supply over 350+ raw materials for footwear soles, including Natural & Synthetic Rubbers (SBR, PBR, NBR), EVA, POE, SBS, PU Systems, Calcium Carbonate, Pass Microns Anti-Moisture Powder, Carbon Black, Precipitated Silica, Pigments, Blowing Agents, Silicone Emulsions, Mold Release Agents, Mold Cleaners, Zinc Stearates, Stearic Acid, Stabilizers, and Cork Powder/Granules."
            },
            {
              title: "Which top brands and manufacturers do you represent?",
              description: "AS Polychem is a trusted supplier and authorized dealer for leading national and international brands including KLJ Group, Rymbal, Pass Microns, Apar Specialty Oils, Ajanta Group, Microlite, Chopra's, Witmans Industries, LG Chem, Lotte, Apcotex, Himadri, PCBL, Sudarshan, Pidilite, Reliance Industries, Finerchem, NOCIL Limited, Relflex Stylamer, Madhu Silica, Wacker, Godrej, and Nimbasia."
            },
            {
              title: "Where are you located and what are your contact details?",
              description: "Our office and distribution hub are located at Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh. You can reach us by phone at +91-97593-22700 or +91-97593-32700, or via email at info@aspolychem.com."
            },
            {
              title: "How does AS Polychem support footwear manufacturers?",
              description: "Founded in 1998, AS Polychem brings over 27 years of footwear material expertise. Based in Agra — one of India's key footwear manufacturing hubs — we work closely with manufacturers to ensure uninterrupted supply, consistent product quality, technical clarity, and rapid adaptability to market shifts."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get In Touch With Us"
          title="Connect with AS Polychem India LLP"
          description="Inquire about footwear raw materials, request bulk compound quotations, or request technical product datasheets from our Agra team."
          itemsTitle="Agra Hub Contact & Location"
          items={[
            "Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh",
            "Phones: +91-97593-22700 / +91-97593-32700",
            "Email: info@aspolychem.com | Web: www.aspolychem.com",
            "Uninterrupted, nationwide supply to footwear industrial units"
          ]}
          note="Agra Sales & Technical Desk — Direct Response"
          topics={[
            "Natural & Synthetic Rubbers (SBR, PBR, NBR, EVA, POE, SBS)",
            "Polyurethane (PU) Systems & Specialty Chemicals",
            "Fillers (Calcium Carbonate, Carbon Black, Silica, Pigments)",
            "Blowing Agents & Cork Powder/Granules",
            "Mold Release Agents, Silicone Emulsions & Waxes",
            "Curatives, Accelerators, Stearates & Stabilizers",
            "Bulk Quotation / General Inquiry"
          ]}
          submitText="Send Raw Material Inquiry"
          labels={{
            name: "Full name",
            role: "Job title / Designation",
            phone: "Phone number (+91)",
            email: "Work email address",
            company: "Company / Factory name",
            topic: "Primary product category"
          }}
          successText="Thank you for contacting A S POLYCHEM (INDIA) LLP. Our Agra sales team will respond promptly."
          sendingText="Submitting inquiry..."
          errorText="Submission failed. Please call +91-97593-22700 or email info@aspolychem.com."
          placeholders={{
            name: "",
            role: "",
            phone: "",
            email: "",
            company: "",
            topic: ""
          }}
        />
      </div>
    </>
  );
}

