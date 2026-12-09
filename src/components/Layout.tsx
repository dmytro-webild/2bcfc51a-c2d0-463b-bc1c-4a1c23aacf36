import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="As Polychem"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Logistics & Quality",
              href: "#platform"
            },
            {
              name: "Products",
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
            text: "Browse Products",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="As Polychem"
          note="Global provider of high-grade industrial chemical materials, advanced material engineering, and resilient global logistics."
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Capabilities",
                  href: "#platform"
                },
                {
                  text: "Client Testimonials",
                  href: "#testimonial-particle-road-1"
                }
              ]
            },
            {
              title: "Products & Support",
              links: [
                {
                  text: "Chemical Catalog",
                  href: "#pricing"
                },
                {
                  text: "Procurement FAQ",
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
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
          copyright="© 2026 As Polychem Inc. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
