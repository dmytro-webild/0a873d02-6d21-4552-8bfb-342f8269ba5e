import { useState } from "react";
import { Check, Laptop, Smartphone, Users } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

const PRICE_PER_TECH = 90;

const INCLUDED_FEATURES = [
  "Tech phone app that works offline and syncs later",
  "Daily routes with stop order, gate codes, and directions",
  "Chemical readings, chemicals added, photos, and notes at every stop",
  "Dosing help with target ranges",
  "Filter cleans, repairs, and bids with owner approval for big bids",
  "Customer visit reports",
  "Parts list and pricing catalog",
  "Roles and permissions for owners, office staff, and techs",
];

export default function PricingPage() {
  const [techCount, setTechCount] = useState(5);
  const monthlyEstimate = techCount * PRICE_PER_TECH;

  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section data-section="pricing-hero" className="pb-[clamp(2rem,4vw,3rem)] pt-[clamp(6.5rem,10vw,9rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <p className="rounded-full bg-card px-4 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-[0_0.5rem_1.5rem_-0.75rem_color-mix(in_srgb,var(--deep)_18%,transparent)] ring-1 ring-border">
            Pricing
          </p>
          <MakroTitle
            tag="h1"
            immediate
            byLine
            text="One simple price per field tech."
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-5 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            $90 per field tech per month with unlimited pools. Office and owner logins on the desktop web app are included.
          </p>
        </div>
      </section>

      {/* Main Pricing Card */}
      <div id="plan" data-section="pricing-plan">
        <PricingTrayPlans
          title="Everything included,"
          highlight="unlimited pools"
          description="No per-pool overages, no separate desktop web seat charges, and no confusing tier charts."
          items={[
            {
              name: "Field Tech Plan",
              description: "Full mobile field app plus desktop office and owner web access.",
              price: "$90",
              period: "per field tech, per month",
              note: "Unlimited pools · Desktop web logins included",
              highlighted: true,
              features: INCLUDED_FEATURES,
              cta: {
                text: "Join the early access list",
                href: "/contact",
              },
            },
          ]}
          enterprise={{
            label: "Growing Crews",
            title: "Running more than 25 field techs?",
            description: "Reach out before launch and we'll walk through onboarding and route setup with your team directly.",
            cta: {
              text: "Talk with us",
              href: "/contact",
            },
          }}
        />
      </div>

      {/* Team Size Estimator */}
      <section data-section="pricing-estimator" className="py-[clamp(2rem,5vw,4rem)]">
        <div className="mx-auto w-[var(--container)]">
          <Reveal className="grid grid-cols-1 gap-8 rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,3.5vw,3rem)] shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_20%,transparent)] ring-1 ring-border lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)]">
                  Estimate your monthly total
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3.5 py-1 text-[length:var(--text-label)] text-deep ring-1 ring-border">
                  <Users className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  {techCount} field {techCount === 1 ? "tech" : "techs"}
                </span>
              </div>

              <p className="text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                Slide to match your field crew size (2 to 25 field techs). Pool counts stay unlimited, and office and owner desktop web logins are included.
              </p>

              <div className="pt-2">
                <label htmlFor="tech-count-slider" className="sr-only">Number of field techs</label>
                <input
                  id="tech-count-slider"
                  type="range"
                  min={2}
                  max={25}
                  step={1}
                  value={techCount}
                  onChange={(e) => setTechCount(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#007acc]"
                />
                <div className="mt-2 flex justify-between text-[length:var(--text-small)] text-muted-foreground">
                  <span>2 techs</span>
                  <span>12 techs</span>
                  <span>25 techs</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-[var(--radius-image)] bg-background p-4 ring-1 ring-border/70">
                  <Smartphone className="mt-0.5 size-4.5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <p className="text-[length:var(--text-body)] font-medium">Field techs</p>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">$90 / tech / month</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[var(--radius-image)] bg-background p-4 ring-1 ring-border/70">
                  <Laptop className="mt-0.5 size-4.5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <p className="text-[length:var(--text-body)] font-medium">Office & owner web logins</p>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">Included on desktop web app</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-6 rounded-[var(--radius-card)] bg-deep p-[clamp(1.75rem,3vw,2.5rem)] text-white">
              <div>
                <p className="text-[length:var(--text-label)] text-white/75">Estimated monthly cost</p>
                <p className="mt-2 font-[family-name:var(--font-heading)] text-[length:clamp(2.75rem,4.5vw,4rem)] leading-[1] tracking-[-0.04em] text-white">
                  ${monthlyEstimate.toLocaleString()}
                  <span className="ml-1.5 text-[length:var(--text-body-lg)] font-normal text-white/75">/mo</span>
                </p>
                <p className="mt-3 text-[length:var(--text-small)] leading-[1.5] text-white/75">
                  {techCount} field techs × $90/month · Unlimited pools
                </p>
              </div>

              <ul className="flex flex-col gap-2 text-[length:var(--text-small)] text-white/85">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-white" strokeWidth={2} aria-hidden="true" />
                  <span>Unlimited pools across every route</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-white" strokeWidth={2} aria-hidden="true" />
                  <span>Desktop web app for owners & office</span>
                </li>
              </ul>

              <SmartLink href="/contact" className="btn-primary btn-lime w-full">
                Join early access
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQ */}
      <div data-section="pricing-faq">
        <FaqTrayAccordion
          tag="Pricing FAQ"
          title="Good to"
          highlight="know"
          items={[
            {
              title: "Are there pool limits?",
              description: "No. Every field tech seat includes unlimited pools, so you can grow your routes without bumping into a surprise tier.",
            },
            {
              title: "Do office staff and owners cost extra?",
              description: "No. Office and owner logins on the desktop web app are included with your field tech seats.",
            },
            {
              title: "Does offline access cost extra?",
              description: "No. Offline mode and automatic syncing are built right into the standard field tech app.",
            },
            {
              title: "When do we start billing?",
              description: "ChlorDesk is in early access right now. Join the list and we'll reach out with rollout details before anything begins.",
            },
          ]}
        />
      </div>
    </>
  );
}
