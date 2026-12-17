import SEO from "@/components/SEO";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact AS Polychem (India) LLP",
      "url": "https://aspolychem.org/contact-us",
      "description": "Contact AS Polychem sales, technical compounding, and distribution team at Agra Office and Kanpur Office.",
      "mainEntity": [
        {
          "@type": "LocalBusiness",
          "name": "A S POLYCHEM (INDIA) LLP - Agra Office",
          "telephone": "+91-97593-22700",
          "email": "info@aspolychem.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover",
            "addressLocality": "Agra",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "282007",
            "addressCountry": "IN"
          }
        },
        {
          "@type": "LocalBusiness",
          "name": "A S POLYCHEM (INDIA) LLP - Kanpur Office",
          "telephone": "+91-97593-32700",
          "email": "info@aspolychem.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "J-20, Panki Site 3, Panki Industrial Area Site 3",
            "addressLocality": "Kanpur",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "208022",
            "addressCountry": "IN"
          }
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
          "name": "Contact Us",
          "item": "https://aspolychem.org/contact-us"
        }
      ]
    }
  ];

  return (
    <>
      <SEO
        title="Contact AS Polychem | Agra Office & Kanpur Office | Pan India Supply"
        description="Get in touch with AS Polychem India LLP. Agra Office: Khasra 131-132 Mohammadpur. Kanpur Office: J-20 Panki Site 3. Call +91 97593 22700 / +91 97593 32700 or email info@aspolychem.com."
        canonical="https://aspolychem.org/contact-us"
        keywords="Contact AS Polychem, Agra office phone number, Kanpur office phone number, footwear chemical enquiry, raw material sample request, AS Polychem address"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Agra Office & Kanpur Office • Pan India Supply</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            Contact Sales & Technical Support Team
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            Connect directly with AS Polychem India LLP for raw material sample requests, technical compounding datasheets, and factory-direct volume quotes. Both offices carry equal operational prominence.
          </p>
        </div>
      </section>

      {/* Equal Office Detail Cards */}
      <section className="py-[var(--section-space)] bg-background/50 border-b border-border/30">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Agra Office */}
            <div className="card p-6 md:p-8 rounded-[var(--radius-card)] bg-card/60 border border-border/60 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-xs font-bold uppercase tracking-wider mb-4">
                  <MapPin className="w-3.5 h-3.5" /> Agra Office
                </div>
                <h2 className="text-[length:var(--text-h2)] font-bold text-foreground mb-3">Agra Distribution Facility</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, Uttar Pradesh
                </p>

                <div className="space-y-3 pt-4 border-t border-border/40 text-xs font-mono">
                  <div className="flex items-center gap-3 text-foreground">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>Phone: +91-97593-22700 / +91-97593-32700</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>Email: info@aspolychem.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>Mon - Sat: 9:30 AM - 7:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Kanpur Office */}
            <div className="card p-6 md:p-8 rounded-[var(--radius-card)] bg-card/60 border border-border/60 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-xs font-bold uppercase tracking-wider mb-4">
                  <MapPin className="w-3.5 h-3.5" /> Kanpur Office
                </div>
                <h2 className="text-[length:var(--text-h2)] font-bold text-foreground mb-3">Kanpur Distribution Facility</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022 (Uttar Pradesh State Code 09)
                </p>

                <div className="space-y-3 pt-4 border-t border-border/40 text-xs font-mono">
                  <div className="flex items-center gap-3 text-foreground">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>Phone: +91-97593-22700 / +91-97593-32700</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>Email: info@aspolychem.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>Mon - Sat: 9:30 AM - 7:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Terminal Form */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Send Direct Raw Material Inquiry"
          title="Connect with AS Polychem Sales Desk"
          description="Fill out the form below to request custom compound formulations, sample shipments, or volume pricing."
        />
      </div>

      {/* Industry FAQ Section */}
      <FaqLimeAccordion
        label="Footwear Industry Assistance"
        title="Frequently Asked Questions"
        description="Essential information regarding AS Polychem's product range, Agra & Kanpur logistics, brand partnerships, and technical compounding support."
        items={[
          {
            title: "What raw materials does AS Polychem supply for footwear manufacturing?",
            description: "We supply 78 core product categories covering 350+ material grades for footwear soles, including Natural & Synthetic Rubbers (SBR, PBR, NBR), EVA, POE, SBS, PU Systems, Calcium Carbonate, Pass Microns Anti-Moisture Powder, Carbon Black, Precipitated Silica, Pigments, Blowing Agents, Silicone Emulsions, Mould Release Agents, Mould Cleaners, Zinc Stearates, Stearic Acid, Stabilizers, and Cork Powder/Granules."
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
    </>
  );
}
