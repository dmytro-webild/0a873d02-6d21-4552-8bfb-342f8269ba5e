import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import EarlyAccessFormSection from "@/components/sections/contact/EarlyAccessFormSection";
import TodayRoutePhoneMockup from "@/components/mockups/TodayRoutePhoneMockup";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="ChlorDesk" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Built in Fresno, CA · For 2 to 25 tech crews"
          title="Run your pool routes, not your paperwork."
          description="Simple pool service management software built by a working pool company owner in Fresno, California — offline-ready for the field and clear for the office."
          primaryButton={{
            text: "Join the early access list",
            href: "/contact",
          }}
          secondaryButton={{
            text: "See all features",
            href: "/features",
          }}
          boardContent={<TodayRoutePhoneMockup />}
          introDelay={1.15}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Key Features"
          title="Everything your team needs in the field"
          description="From no-signal backyards to desktop office control, ChlorDesk keeps daily routes simple for techs and owners alike."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/sunlight-surface-tranquil-underwater-color_1203-5650.jpg"
          items={[
            {
              tag: "Offline First",
              title: "Tech app that works with no signal",
              description: "Log stops, readings, and photos offline. Everything syncs when service returns.",
              value: "Offline",
              valueLabel: "auto-syncs when back online",
            },
            {
              tag: "Daily Routes",
              title: "Stop order, gate codes & directions",
              description: "Techs open Today and know where to go, how to get in, and what to do.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-young-man-pool-holding-mobile_23-2148326766.jpg",
              imageAlt: "Pool technician checking daily route details on smartphone poolside",
            },
            {
              tag: "Water Chemistry",
              title: "Dosing help with target ranges",
              description: "Enter chemical readings and get clear target ranges right at the pool edge.",
              tags: ["pH Range", "Free Chlorine", "Alkalinity", "Dosing Guide"],
            },
            {
              tag: "Bids & Repairs",
              title: "Owner sign-off for big bids",
              description: "Track filter cleans, repairs, and bids with approval controls before quotes go out.",
              rows: [
                { label: "Filter clean & grid check", value: "Ready" },
                { label: "Pump motor repair bid", value: "Needs approval" },
                { label: "Valve & seal swap", value: "Approved" },
              ],
            },
            {
              tag: "Team Control",
              title: "Roles and permissions",
              description: "Each tech sees only the routes, pricing, and tools their role needs.",
              imageSrc: "photo://swimming pool maintenance technician testing clear backyard pool water",
              imageAlt: "Pool service technician testing water chemistry beside a clear residential pool",
            },
            {
              tag: "Visit Reports",
              title: "Clean customer visit reports",
              description: "Share readings, chemicals added, photos, and notes after every stop.",
              value: "Clear",
              valueLabel: "stop summaries with photos",
            },
          ]}
        />
      </div>

      <div id="workflow" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="workflow">
        <GalleryTiltCards
          tag="Inside ChlorDesk"
          linkLabel="Explore feature"
          title="Made for real pool routes"
          description="Take a closer look at every tool built into ChlorDesk for field techs, office staff, and owners."
          items={[
            {
              title: "Readings, Photos & Notes",
              tag: "Every Stop",
              description: "Record chemical readings, chemicals added, photos, and gate notes at every pool.",
              href: "/features#stop-logs",
              imageSrc: "photo://clear blue residential swimming pool patio in sunny california backyard",
              imageAlt: "Clear blue residential swimming pool in a sunny California backyard",
            },
            {
              title: "Filter Cleans & Repairs",
              tag: "Field Work",
              description: "Handle filter cleans, repairs, and bids with owner approval for bigger jobs.",
              href: "/features#bids-repairs",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-outdoor-swimming-pool-with-bed-deck-chair-umbrella-resort-travel-vacation_74190-7923.jpg",
              imageAlt: "Clean outdoor swimming pool with sunlit water and deck chairs",
            },
            {
              title: "Parts List & Pricing",
              tag: "Catalog",
              description: "Keep common parts and pricing organized so quotes stay consistent.",
              href: "/features#parts-pricing",
              imageSrc: "photo://swimming pool pump filtration equipment neatly installed outdoors",
              imageAlt: "Swimming pool pump and filtration equipment neatly installed on a concrete pad",
            },
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Pricing"
          title="Straightforward"
          highlight="pricing"
          description="One simple rate per field tech with unlimited pools and desktop web logins included for owners and office staff."
          items={[
            {
              name: "Field Tech Plan",
              description: "Everything your field technicians and office team need to run daily routes.",
              price: "$90",
              period: "per field tech, per month",
              note: "Unlimited pools",
              highlighted: true,
              features: [
                "Unlimited pool stops and routes",
                "Offline-ready mobile app for field techs",
                "Office & owner logins on the desktop web app",
                "Dosing help, stop logs, photos & customer visit reports",
                "Filter cleans, repair bids, parts list & role permissions",
              ],
              cta: {
                text: "Join the early access list",
                href: "/contact",
              },
            },
          ]}
          enterprise={{
            label: "Full Pricing Details",
            title: "Want to estimate cost for your crew?",
            description: "Use our simple team estimator on the Pricing page to see your exact monthly total for 2 to 25 field techs.",
            cta: {
              text: "View pricing page",
              href: "/pricing",
            },
          }}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          items={[
            {
              title: "Who is ChlorDesk built for?",
              description: "Small and mid-size pool service companies running roughly 2 to 25 field technicians.",
            },
            {
              title: "Does the mobile app work offline?",
              description: "Yes. Techs can work through their entire Today route with zero signal — logging readings, chemicals, photos, and notes — and everything syncs once they're back online.",
            },
            {
              title: "Is there a desktop web app for the office?",
              description: "Yes. Office staff and owners get desktop web app logins included so they can manage routes, parts pricing, permissions, and bid approvals.",
            },
            {
              title: "How much does ChlorDesk cost?",
              description: "$90 per field tech per month with unlimited pools. Office and owner logins on the desktop web app are included.",
            },
            {
              title: "Who built ChlorDesk?",
              description: "ChlorDesk is built by a working pool service company owner in Fresno, California who got tired of software made by people who've never cleaned a filter.",
            },
          ]}
          help={{
            label: "From Fresno, CA",
            title: "Built by a working pool owner",
            description: "Have a question about how ChlorDesk fits your routes? Email hello@chlordesk.com or read the full story on our About page.",
            cta: {
              text: "Read our story",
              href: "/about",
            },
            imageSrc: "photo://bright sunlit blue swimming pool water ripples close up clean fresh",
            imageAlt: "Bright sunlit blue swimming pool water ripples",
          }}
        />
      </div>

      <div id="early-access" data-webild-section="EarlyAccessFormSection" data-webild-section-id="EarlyAccessFormSection-1" data-section="early-access">
        <EarlyAccessFormSection
          tag="Early Access"
          title="Ready to ditch the paperwork?"
          description="ChlorDesk is opening to a first group of small and mid-size pool companies. Join the early access list and we'll be in touch as spots open."
          formTitle="Join the early access list"
          submitText="Join the early access list"
        />
      </div>
    </>
  );
}
