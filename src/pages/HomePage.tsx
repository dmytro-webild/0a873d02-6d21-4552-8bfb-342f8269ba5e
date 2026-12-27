import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="ChlorDesk"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Pool Route Management"
          title="Run your pool routes, not your paperwork."
          description="Simple management software built by a Fresno pool owner for small to mid-size pool service companies."
          primaryButton={{
            text: "Join Early Access",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/woman-holding-smartphone-with-blank-white-screen_273609-14338.jpg"
          imageAlt="Woman holding smartphone with blank white screen"
          introDelay={1.2}
          kpis={[
            {
              label: "Active Pool Routes",
              value: "100%",
              delta: "+15%",
              trend: [
                10,
                12,
                15,
                18,
                20,
                22
              ]
            },
            {
              label: "Tech Time Saved",
              value: "2 hrs/day",
              delta: "+25%",
              trend: [
                8,
                10,
                12,
                15,
                18,
                20
              ]
            },
            {
              label: "Route Efficiency",
              value: "99%",
              delta: "+12%"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Key Features"
          title="Everything your team needs"
          description="Manage your entire business with confidence, from chemical dosing to custom technician permissions."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/sunlight-surface-tranquil-underwater-color_1203-5650.jpg"
          items={[
            {
              tag: "Offline Access",
              title: "Offline-first field app",
              description: "App works with zero signal and syncs when back online.",
              value: "100%",
              valueLabel: "offline reliability"
            },
            {
              tag: "Smart Routes",
              title: "Intelligent daily routing",
              description: "Stop order, gate codes, and directions for tech routes.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-young-man-pool-holding-mobile_23-2148326766.jpg",
              imageAlt: "High angle young man at pool holding mobile"
            },
            {
              tag: "Water Chemistry",
              title: "Chemical dosing guidance",
              description: "Log readings and get target ranges at every stop.",
              tags: [
                "pH Testing",
                "Chlorine",
                "Dosing Calc"
              ]
            },
            {
              tag: "Repair Bids",
              title: "Repair bids and approvals",
              description: "Create quotes for filter cleans with owner sign-off.",
              rows: [
                {
                  label: "Pump replacement bid",
                  value: "Approved"
                },
                {
                  label: "Filter wash and grid swap",
                  value: "Pending"
                },
                {
                  label: "Salt cell acid wash",
                  value: "Approved"
                }
              ]
            },
            {
              tag: "Team Control",
              title: "Granular technician roles",
              description: "Techs see only the routes and data assigned.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-man-with-sunburn-marks-skin_23-2150413132.jpg",
              imageAlt: "Portrait of man with sunburn marks on skin"
            },
            {
              tag: "Visit Reports",
              title: "Automated customer reports",
              description: "Instant summary reports with photos sent after stops.",
              value: "Instant",
              valueLabel: "customer visit summaries"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Request early access"
          title="Designed for field work"
          items={[
            {
              title: "Visit Reporting",
              tag: "Feature",
              description: "Professional reports at every stop.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-businesswoman-holding-pointing-smartphone_23-2148767029.jpg",
              imageAlt: "Smiley businesswoman holding and pointing at smartphone"
            },
            {
              title: "Filter Cleans",
              tag: "Feature",
              description: "Standardized checklists for filter cleans.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-outdoor-swimming-pool-with-bed-deck-chair-umbrella-resort-travel-vacation_74190-7923.jpg",
              imageAlt: "Beautiful outdoor swimming pool with bed deck chair and umbrella in resort for travel and vacation"
            },
            {
              title: "Repair Bids",
              tag: "Feature",
              description: "Owner approval for big-ticket repairs.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/new-blue-electric-motor-work_627829-10702.jpg",
              imageAlt: "New blue electric motor at work"
            },
            {
              title: "Parts Pricing",
              tag: "Feature",
              description: "Full parts list and pricing catalog.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/manual-worker-warehouse_329181-12789.jpg",
              imageAlt: "Manual worker at the warehouse"
            },
            {
              title: "Dosing Help",
              tag: "Feature",
              description: "Target ranges for chemical treatment.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/butterfly-pea-flower-ph-indicator-experiment-with-various-chemical-solutions-beakers_1308-189119.jpg",
              imageAlt: "Butterfly Pea Flower pH Indicator Experiment with Various Chemical Solutions in Beakers"
            },
            {
              title: "Stop Photos",
              tag: "Feature",
              description: "Visual history of every service stop.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-smiling-woman-with-tablet-thinking-ideas_74855-6096.jpg",
              imageAlt: "Thoughtful smiling woman with tablet thinking over ideas"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Pricing"
          title="Straightforward"
          highlight="value"
          description="Simple pricing to help you grow your pool business without hidden fees."
          items={[
            {
              name: "Standard Plan",
              description: "Complete toolset for your field technicians and office staff.",
              price: "$90",
              period: "per tech, per month",
              note: "Unlimited pools",
              highlighted: true,
              features: [
                "Unlimited pool stops",
                "Offline mobile tech app",
                "Daily routes, gate codes & directions",
                "Chemical dosing & photo visit logs",
                "Desktop office & owner web app"
              ],
              cta: {
                text: "Join early access",
                href: "#contact-dark-form-card"
              }
            }
          ]}
          enterprise={{
            label: "Large Fleets",
            title: "Running more than 25 technicians?",
            description: "Get custom onboarding, bulk tech setup, and dedicated route migration support for your pool service business.",
            cta: {
              text: "Talk with us",
              href: "#contact-dark-form-card"
            }
          }}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Early Feedback"
          title="Built for real pool routes"
          items={[
            {
              company: "Valley Pool Care",
              quote: "Logging chemical readings and filter cleans at every stop takes seconds now. My techs love that it works offline out in remote backyards.",
              name: "Imogen Turner",
              role: "Owner, Valley Pool Care",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-stylish-man-posing-street_23-2147689113.jpg",
              imageAlt: "Smiling stylish man posing at street",
              stats: [
                {
                  label: "Admin time saved",
                  value: "10 hrs weekly"
                },
                {
                  label: "Daily route stops",
                  value: "45 pool stops"
                }
              ]
            },
            {
              company: "Sunstate Pools",
              quote: "Having gate codes, directions, and chemical target dosing in one phone screen keeps our six techs moving fast without calling the office.",
              name: "Callum Henderson",
              role: "Route Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/man-sunglasses-hat-drinking-cocktail-sitting-near-pool_176420-3986.jpg",
              imageAlt: "Man in sunglasses and hat drinking cocktail, sitting near pool",
              stats: [
                {
                  label: "Dosing errors",
                  value: "Zero missed"
                },
                {
                  label: "Tech headcount",
                  value: "6 pool techs"
                }
              ]
            },
            {
              company: "Apex Pool Service",
              quote: "Sending clean visit reports with photos directly to customers builds total trust. It is designed exactly for how working pool operators operate.",
              name: "Rachel Okafor",
              role: "Lead Pool Tech",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-smile-happy-relax-with-tablet-around-swimming-pool_74190-8620.jpg",
              imageAlt: "Portrait beautiful young asian woman smile happy relax with tablet around swimming pool ",
              stats: [
                {
                  label: "Customer reports",
                  value: "100% sent"
                },
                {
                  label: "Bid approvals",
                  value: "Same day"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          items={[
            {
              title: "Who is ChlorDesk for?",
              description: "Small to mid-size pool service companies with 2-25 technicians."
            },
            {
              title: "Is there a desktop app?",
              description: "Yes, office staff and owners can access the full desktop web app."
            },
            {
              title: "Does it work offline?",
              description: "Yes, the mobile app is designed to work without service and syncs when you're back online."
            },
            {
              title: "How does pricing work?",
              description: "$90 per field tech per month, unlimited pools. Office and owner logins on the desktop web app."
            },
            {
              title: "Who built ChlorDesk?",
              description: "Built by a pool service owner who was tired of tools made by people who've never cleaned a filter."
            }
          ]}
          help={{
            label: "Support",
            title: "Still have questions?",
            description: "Reach out to Luke Shaw and our team at hello@chlordesk.com.",
            cta: {
              text: "Get early access",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/young-guy-with-beard-works-cafe-freelancer-uses-tablet-does-project_1296-725.jpg",
            imageAlt: "young guy with a beard works in a cafe, freelancer uses a tablet, does a project"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          submitText="Request Early Access"
          successText="Thank you. We will be in touch shortly."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Name",
            email: "Email",
            company: "Company",
            message: "Number of Techs & Details"
          }}
          placeholders={{
            name: "Luke Shaw",
            email: "hello@chlordesk.com",
            company: "Valley Pool Care",
            message: "5 field techs, based in Fresno."
          }}
          title="Get Early Access to ChlorDesk"
        />
      </div>
    </>
  );
}
