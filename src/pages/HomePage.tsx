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
        brand="As Polychem"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Chemical Engineering"
          title="Industrial Chemistry Scaled"
          description="As Polychem delivers high-purity raw materials, specialty polymers, and reliable chemical logistics for global supply chains."
          primaryButton={{
            text: "View product catalog",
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
          label="Global Mission"
          title="Transforming global manufacturing through precision chemical distribution and reliable, compliant supply chains."
          items={[
            {
              name: "ISO 9001"
            },
            {
              name: "REACH Compliant"
            },
            {
              name: "Responsible Care"
            },
            {
              name: "SQAS Certified"
            },
            {
              name: "EcoVadis Gold"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Capabilities"
          title="Engineered for consistency and safety"
          description="From rigorous quality verification to global freight logistics, we keep your production lines running continuously."
          items={[
            {
              label: "Tracking",
              title: "Global Dispatch",
              description: "Continuous tracking of bulk freight routes and chemical storage climate conditions across fifty countries.",
              imageSrc: "https://img.b2bpic.net/free-photo/futuristic-representation-water-structure_23-2151048137.jpg",
              imageAlt: "futuristic water structure representation",
              cta: {
                text: "Contact Team",
                href: "#contact"
              }
            },
            {
              label: "Testing",
              title: "Quality Assurance",
              description: "Four-step safety audit and certified assay verification for every bulk shipment before dispatch.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-female-scientist-working-with-lab-substance_23-2148492041.jpg",
              imageAlt: "Front view of female scientist working with lab substance",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Consulting",
              title: "Technical Support",
              description: "Direct consultation with specialized chemical engineers for custom compound specifications and technical safety data.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-male-worker-noting-about-products-warehouse_107420-96560.jpg",
              imageAlt: "Smiling male worker noting about products in warehouse",
              cta: {
                text: "Speak to Sales",
                href: "#contact"
              }
            },
            {
              label: "Compliance",
              title: "Safety Protocols",
              description: "Full MSDS documentation and container seal validation ensuring international safety standards.",
              imageSrc: "https://img.b2bpic.net/free-photo/industry-40-industrial-plant-engineering-team-controlling-automated-machinery_482257-126908.jpg",
              imageAlt: "Industry 40 industrial plant engineering team controlling automated machinery",
              cta: {
                text: "Get a Quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Industrial chemical compounds"
          items={[
            {
              label: "Inorganic",
              title: "Metallic Compounds",
              description: "High-purity inorganic metal salts and oxide formulations for heavy industry and synthesis.",
              price: "Bulk Grade",
              period: "per metric ton",
              features: [
                "99.9% purity standards",
                "Custom batch formulations",
                "Hazardous transport certified"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/formula-experiment-atom-chemistry-concept_53876-132147.jpg",
              imageAlt: "computer screen with chemical formulas",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Synthetics",
              title: "Polymer Resins",
              description: "Advanced synthetic material resins engineered for structural casting and composite manufacturing.",
              price: "Industrial",
              period: "per drum order",
              features: [
                "High thermal stability",
                "Viscosity control additives",
                "Global compliance certified"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-colorful-liquid-assortment_23-2149510795.jpg",
              imageAlt: "Laboratory glassware with colorful liquid assortment",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Solvents",
              title: "Process Solvents",
              description: "Industrial grade organic solvents refined for extraction, purification, and organic synthesis.",
              price: "Commercial",
              period: "per bulk tanker",
              features: [
                "Zero residue distillation",
                "Iso-tank delivery ready",
                "24/7 supply chain tracking"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/blue-glowing-flowers_1017-2760.jpg",
              imageAlt: "Blue glowing flowers",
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
          label="Client feedback"
          quote="The purity consistency of As Polychem's process solvents has improved our batch yields significantly."
          name="Kevin Sullivan"
          role="Head of Procurement"
          company="Apex Manufacturing"
          avatarSrc="https://img.b2bpic.net/free-photo/professional-woodworker-using-tablet-carpentry-workshop_342744-801.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Questions"
          title="Before you order"
          description="Key details regarding chemical distribution, freight, and quality documentation."
          contactLabel="Need assistance?"
          contactTitle="Connect with our global chemical supply experts."
          contactButton={{
            text: "Contact sales",
            href: "#contact"
          }}
          items={[
            {
              title: "What is your standard international lead time?",
              description: "Most global shipments arrive within 3 to 5 business days depending on freight destination and custom clearances."
            },
            {
              title: "Are material safety data sheets provided?",
              description: "Yes. Complete MSDS and batch analysis reports accompany every order dispatched from our hubs."
            },
            {
              title: "Do you offer bulk volume pricing?",
              description: "Yes. Contact our technical sales team with your volume requirements for customized wholesale quotes."
            },
            {
              title: "What quality certifications do your products hold?",
              description: "All As Polychem materials strictly adhere to international ISO safety and environmental standards."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get in touch"
          title="Connect with technical sales"
          description="Discuss your chemical raw material requirements with our technical sales team."
          itemsTitle="Our response process"
          items={[
            "Technical review of chemical specifications",
            "Custom quote and supply chain options",
            "Sample dispatch and compliance check"
          ]}
          note="Direct response from technical team"
          topics={[
            "Bulk raw materials",
            "Custom synthesis",
            "Logistics & supply chain",
            "Technical compliance"
          ]}
          submitText="Contact sales"
          labels={{
            name: "Full name",
            role: "Job title or role",
            phone: "Phone number",
            email: "Work email",
            company: "Company name",
            topic: "Primary area of inquiry"
          }}
          successText="Thank you. Our technical sales team will contact you within one business day."
          sendingText="Submitting request..."
          errorText="Submission failed. Please email info@aspolychem.com directly."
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
