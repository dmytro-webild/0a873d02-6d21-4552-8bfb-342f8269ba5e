import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="ChlorDesk"
          navItems={[
            {
              name: "Features",
              href: "#services"
            },
            {
              name: "App Preview",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact-dark-form-card"
            }
          ]}
          cta={{
            text: "Early Access",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="ChlorDesk"
          wordmark="ChlorDesk."
          columns={[
            {
              title: "Product",
              links: [
                {
                  text: "Features",
                  href: "#services"
                },
                {
                  text: "Field App",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#home"
                },
                {
                  text: "Early Access",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Fresno, CA",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Route Management",
                  href: "#services"
                },
                {
                  text: "Chemical Dosing",
                  href: "#services"
                },
                {
                  text: "Tech Permissions",
                  href: "#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@chlordesk.com",
                  href: "mailto:hello@chlordesk.com"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 ChlorDesk. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
