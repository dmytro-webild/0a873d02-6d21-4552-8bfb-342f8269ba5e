import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="ChlorDesk"
          navItems={[
            { name: "Home", href: "/" },
            { name: "Features", href: "/features" },
            { name: "Pricing", href: "/pricing" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
          ]}
          cta={{
            text: "Join the early access list",
            href: "/contact",
          }}
          introDelay={pathname === "/" ? 1.15 : 0}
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
              title: "Pages",
              links: [
                { text: "Home", href: "/" },
                { text: "Features", href: "/features" },
                { text: "Pricing", href: "/pricing" },
                { text: "About", href: "/about" },
                { text: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Features",
              links: [
                { text: "Offline Field App", href: "/features#offline-app" },
                { text: "Daily Routes", href: "/features#daily-routes" },
                { text: "Dosing Help", href: "/features#dosing-help" },
                { text: "Bids & Repairs", href: "/features#bids-repairs" },
              ],
            },
            {
              title: "More Tools",
              links: [
                { text: "Visit Reports", href: "/features#visit-reports" },
                { text: "Parts & Pricing", href: "/features#parts-pricing" },
                { text: "Roles & Permissions", href: "/features#permissions" },
                { text: "Early Access", href: "/contact" },
              ],
            },
            {
              title: "Contact",
              links: [
                { text: "hello@chlordesk.com", href: "mailto:hello@chlordesk.com" },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                { text: "Fresno, California", href: "/about" },
              ],
            },
          ]}
          copyright="© 2026 ChlorDesk. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
