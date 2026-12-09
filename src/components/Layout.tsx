import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="AS Polychem"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Solutions",
              href: "#platform"
            },
            {
              name: "350+ Products",
              href: "#pricing"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Request Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Browse 350+ Products",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="A S POLYCHEM (INDIA) LLP"
          logoSrc="https://aspolychem.com/wp-content/uploads/2025/11/AS-Polychem-Logo.fw_-copy-1024x1024.png"
          note="Your trusted partner in raw materials for shoe sole manufacturers. Over 27 years of excellence serving the footwear industry across India. Khasra No. 131 & 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra, UP - 282007. Phone: +91 97593 32700 / +91 97593 22700. Email: info@aspolychem.com"
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Footwear Solutions",
                  href: "#platform"
                },
                {
                  text: "Client Feedback",
                  href: "#testimonial-particle-road-1"
                }
              ]
            },
            {
              title: "Products & Support",
              links: [
                {
                  text: "350+ Products Catalog",
                  href: "#pricing"
                },
                {
                  text: "FAQ & Support",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Contact Sales",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "+91 97593 32700",
              href: "tel:+919759332700"
            },
            {
              text: "info@aspolychem.com",
              href: "mailto:info@aspolychem.com"
            }
          ]}
          copyright="© 2026 A S POLYCHEM (INDIA) LLP. All rights reserved."
          legal="Agra, Uttar Pradesh, India"
        />
      </footer>
    </div>
  );
}
