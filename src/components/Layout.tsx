import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="AS Polychem India LLP"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          navItems={[
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Raw Materials",
              href: "#platform"
            },
            {
              name: "Product Catalog",
              href: "#pricing"
            },
            {
              name: "Partner Network",
              href: "#partners"
            },
            {
              name: "Contact Team",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="A S POLYCHEM (INDIA) LLP"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          note="Leading Supplier of Chemicals, Polymers & Raw Materials for Shoe Sole Manufacturers. Founded in 1998. 27+ years of industry expertise. We supply Pan India. Head Office (Agra Hub): Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, UP | Branch Office (Kanpur Unit): J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022 (Uttar Pradesh State Code 09). Phones: +91-97593-22700 / +91-97593-32700. Email: info@aspolychem.com"
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "Who We Are & Why Us",
                  href: "#about"
                },
                {
                  text: "Shoe Sole Raw Materials",
                  href: "#platform"
                },
                {
                  text: "Our Core Vision",
                  href: "#testimonial-particle-road-1"
                }
              ]
            },
            {
              title: "Products & Support",
              links: [
                {
                  text: "26+ Authorized Brands",
                  href: "#pricing"
                },
                {
                  text: "Global Partner Network",
                  href: "#partners"
                },
                {
                  text: "Footwear Industry FAQ",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Contact Sales & Technical Desk",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "+91 97593 22700",
              href: "tel:+919759322700"
            },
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
          legal="Head Office (Agra Hub) & Branch Office (Kanpur Unit: J-20, Panki Site 3, Kanpur 208022, UP State Code 09) • Pan India Supply"
        />
      </footer>
    </div>
  );
}

