import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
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
          label="Established 1998 • Agra, India"
          title="Footwear Chemical & Polymer Raw Materials"
          description="AS Polychem is India's premier single-source supplier offering 350+ raw materials, rubbers, polymers, PU systems, and compounding solutions for shoe sole manufacturers."
          primaryButton={{
            text: "Explore product range",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Contact sales",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Over 27 Years of Excellence"
          title="Architects of What's Possible in Footwear & Polymer Engineering"
          description="Founded in 1998 by Mr. Anoop Agarwal, A S POLYCHEM (INDIA) LLP serves as a one-stop raw material partner for footwear manufacturers across India with unmatched technical expertise."
          items={[
            {
              name: "350+ Products"
            },
            {
              name: "Est. 1998"
            },
            {
              name: "Authorized Dealer"
            },
            {
              name: "3 Generations"
            },
            {
              name: "Agra Hub"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Footwear Solutions"
          title="Comprehensive footwear raw materials under one roof"
          description="From custom elastomer compounding to technical support and nationwide distribution, we empower shoe sole manufacturers with quality and reliability."
          items={[
            {
              label: "Rubbers & Polymers",
              title: "Natural & Synthetic Rubbers",
              description: "High-purity natural rubbers, SBR, NBR, EVA resins, and specialized elastomers providing maximum sole durability, flex resistance, and tensile strength.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894570.jpg",
              imageAlt: "Close up on perforated fabric",
              cta: {
                text: "View Products",
                href: "#pricing"
              }
            },
            {
              label: "PU Systems",
              title: "Polyurethane Sole Systems",
              description: "High-resilience polyols, isocyanates, and specialized PU systems engineered for lightweight, high-performance shoe sole casting and molding.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-chemist-white-special-suit-holding-flasks-with-solutions-cream-wall-science-lab-experiment-chemistry-scientific_140725-37704.jpg",
              imageAlt: "Front view male chemist in white special suit holding flasks with solutions on the cream wall science lab experiment che",
              cta: {
                text: "Inquire PU Systems",
                href: "#contact"
              }
            },
            {
              label: "Processing & Care",
              title: "Mold Release & Silicone Care",
              description: "Silicone emulsions, mold release agents, and specialized mold cleaners guaranteeing flawless production cycles and residue-free sole release.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-spraying-powder-paint-from-gun_23-2149878771.jpg",
              imageAlt: "Front view man spraying powder paint from a gun",
              cta: {
                text: "Technical Specs",
                href: "#contact"
              }
            },
            {
              label: "Compounding",
              title: "Fillers, Colorants & Curatives",
              description: "Peroxide and sulfur curing systems, blowing agents, plasticizers, tackifying agents, cork granules, and vibrant pigments for full compounding versatility.",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-holi-powder-bowls_23-2151960779.jpg",
              imageAlt: "Colorful holi powder in bowls",
              cta: {
                text: "Get Quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="350+ Footwear chemical & polymer categories"
          items={[
            {
              label: "Rubbers & Resins",
              title: "Polymers & Elastomers",
              description: "Natural & synthetic rubbers, EVA resins, and high-tensile polymer bases engineered for footwear outer and midsoles.",
              price: "350+ Products",
              period: "bulk & batch supply",
              features: [
                "Natural & Synthetic Rubbers (SBR, NBR, EVA)",
                "High tear strength & flex resistance",
                "Custom viscosity & hardness grades"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/two-women-medical-suits-working-conveyor_645730-101.jpg",
              imageAlt: "Two women in medical suits working on conveyor",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Chemical Systems",
              title: "PU Systems & Curatives",
              description: "Polyurethane systems, sulfur & peroxide curing systems, blowing agents, and dry bonding systems for sole molding.",
              price: "Authorized Dealer",
              period: "top national & intl brands",
              features: [
                "Polyurethane systems for soles",
                "Sulfur & peroxide vulcanizing systems",
                "Blowing agents & cork granules"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/scientist-researcher-doctor-with-ppe-equipment-holding-test-tubes-analyzing-blood-sample-working-vaccine-development-microbiology-experiment-hospital-laboratory-medicine-concept_482257-28677.jpg",
              imageAlt: "Scientist researcher doctor with ppe equipment holding test tubes analyzing blood sample working at vaccine development ",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Additives & Care",
              title: "Processing Aids & Mold Care",
              description: "Plasticizers, tackifiers, silicone emulsions, mold release agents, and specialized mold cleaners for footwear plants.",
              price: "Agra Hub",
              period: "nationwide delivery",
              features: [
                "Silicone emulsions & mold release sprays",
                "Plasticizers & tackifying agents",
                "Full technical support & compliance"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/male-workers-working-cold-drink-factory_107420-96512.jpg",
              imageAlt: "Male workers working in cold drink factory",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Footwear industry trust"
          quote="AS Polychem has been our trusted raw material partner for years. Their technical knowledge, product consistency across 350+ items, and prompt delivery keep our shoe sole manufacturing lines running seamlessly."
          name="Leading Footwear Manufacturer"
          role="Managing Director"
          company="Agra Footwear Industrial Cluster"
          avatarSrc="https://img.b2bpic.net/free-photo/stylish-beard-indian-man-with-bindi-forehead-wear-blue-suit-posed-outdoor-against-door-building-show-namaste-hands-sign_627829-13649.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Client Assistance"
          title="Frequently asked questions"
          description="Key details regarding AS Polychem's footwear raw materials, compounding support, and delivery."
          contactLabel="Need assistance?"
          contactTitle="Connect directly with our chemical compounding experts in Agra."
          contactButton={{
            text: "Contact sales",
            href: "#contact"
          }}
          items={[
            {
              title: "What footwear raw materials does AS Polychem supply?",
              description: "We offer over 350+ products under one roof, including Natural & Synthetic Rubbers, PU Systems, Polymers, Fillers, Colorants, Curatives, Blowing Agents, Mold Release Agents, and Processing Waxes."
            },
            {
              title: "Where is AS Polychem located and what regions do you serve?",
              description: "We are based in Agra, Uttar Pradesh (India's primary footwear hub), and supply shoe sole manufacturers and footwear industrial units across India with prompt, on-time delivery."
            },
            {
              title: "Do you supply authorized national and international chemical brands?",
              description: "Yes, A S POLYCHEM (INDIA) LLP is an authorized dealer for leading national and international chemical and polymer brands."
            },
            {
              title: "Can I request custom compounding or technical support?",
              description: "Absolutely. Our team brings over 27 years of deep technical knowledge to assist footwear manufacturers with compound formulations, safety data, and technical inquiries."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get in touch"
          title="Connect with AS Polychem"
          description="Inquire about footwear raw materials, request chemical quotes, or discuss bulk compound supply with our Agra technical team."
          itemsTitle="Our service commitment"
          items={[
            "Technical review of compound & polymer specifications",
            "Custom bulk pricing and prompt sample dispatch",
            "On-time delivery to shoe sole manufacturing units nationwide"
          ]}
          note="Direct response from our Agra technical sales team"
          topics={[
            "Rubbers & Polymers",
            "PU Systems",
            "Fillers, Colorants & Curatives",
            "Mold Release & Processing Aids",
            "Bulk Quotation / General Inquiry"
          ]}
          submitText="Send inquiry"
          labels={{
            name: "Full name",
            role: "Job title or role",
            phone: "Phone number (+91)",
            email: "Work email",
            company: "Company / Factory name",
            topic: "Primary product requirement"
          }}
          successText="Thank you for contacting A S POLYCHEM (INDIA) LLP. Our sales team will respond promptly."
          sendingText="Submitting inquiry..."
          errorText="Submission failed. Please call +91 97593 32700 or email info@aspolychem.com."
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
