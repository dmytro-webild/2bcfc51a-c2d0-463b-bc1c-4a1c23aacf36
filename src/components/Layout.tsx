import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";
import QuickConversionBar from "@/components/ui/QuickConversionBar";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <ScrollToTop />
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="AS Polychem India LLP"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          navItems={[
            {
              name: "About Us",
              href: "/about-us"
            },
            {
              name: "Raw Materials",
              href: "/raw-materials"
            },
            {
              name: "Products",
              href: "/products"
            },
            {
              name: "Brands & Partners",
              href: "/brands-and-partners"
            },
            {
              name: "Industries",
              href: "/industries"
            },
            {
              name: "Applications",
              href: "/applications"
            },
            {
              name: "Blog",
              href: "/blog"
            },
            {
              name: "Contact Us",
              href: "/contact-us"
            }
          ]}
          primaryButton={{
            text: "Contact Team",
            href: "/contact-us"
          }}
          secondaryButton={{
            text: "Product Catalog",
            href: "/products"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <QuickConversionBar />
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="A S POLYCHEM (INDIA) LLP"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
          note="Leading Supplier of Chemicals, Polymers & Raw Materials for Footwear Sole Manufacturers. Founded in 1998. 27+ years of industry expertise. We supply Pan India. Agra Office: Khasra no. 131 and 132, Mohammadpur, Opp. Sikandra Site-C Flyover, Agra – 282 007, UP | Kanpur Office: J-20, Panki Site 3, Panki Industrial Area Site 3, Kanpur, Kanpur Nagar, Uttar Pradesh KANPUR 208022 (Uttar Pradesh State Code 09). Phones: +91-97593-22700 / +91-97593-32700. Email: info@aspolychem.com"
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us & Leadership",
                  href: "/about-us"
                },
                {
                  text: "Raw Material Solutions",
                  href: "/raw-materials"
                },
                {
                  text: "Product Catalog (78 Core / 350+ Grades)",
                  href: "/products"
                },
                {
                  text: "Agra Office & Kanpur Office Desk",
                  href: "/contact-us"
                }
              ]
            },
            {
              title: "Solutions & Markets",
              links: [
                {
                  text: "Target Industries Served",
                  href: "/industries"
                },
                {
                  text: "Footwear Compounding Applications",
                  href: "/applications"
                },
                {
                  text: "26+ Authorized Brand Partners",
                  href: "/brands-and-partners"
                },
                {
                  text: "Technical Compounding Blog",
                  href: "/blog"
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
          legal="Agra Office & Kanpur Office • Pan India Supply"
        />
      </footer>
    </div>
  );
}
