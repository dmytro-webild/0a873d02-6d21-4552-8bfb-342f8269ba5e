import { Clock, Mail, MessageSquare } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import EarlyAccessFormSection from "@/components/sections/contact/EarlyAccessFormSection";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

const EXPECT_STEPS = [
  {
    icon: Mail,
    title: "We read every sign-up",
    description: "Your note goes straight to our team — no automated sales maze or cold-call scripts.",
  },
  {
    icon: MessageSquare,
    title: "Quick check-in on your routes",
    description: "We'll ask how your techs handle stops, offline zones, dosing, and repair bids today.",
  },
  {
    icon: Clock,
    title: "Early access invite",
    description: "We're bringing on small and mid-size pool companies (2 to 25 techs) as early access spots open.",
  },
];

export default function ContactPage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section data-section="contact-hero" className="pb-[clamp(1rem,2vw,2rem)] pt-[clamp(6.5rem,10vw,9rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <p className="rounded-full bg-card px-4 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-[0_0.5rem_1.5rem_-0.75rem_color-mix(in_srgb,var(--deep)_18%,transparent)] ring-1 ring-border">
            Contact & Early Access
          </p>
          <MakroTitle
            tag="h1"
            immediate
            byLine
            text="Join the early access list."
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-5 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            Leave your name, company, number of techs, and email below — or write directly to{" "}
            <a href="mailto:hello@chlordesk.com" className="font-medium text-deep underline underline-offset-4">
              hello@chlordesk.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* Early Access Form */}
      <div id="early-access" data-section="contact-form">
        <EarlyAccessFormSection
          tag="Sign Up"
          title="Tell us about your crew"
          description="Built for small and mid-size pool service companies in Fresno and across the country running 2 to 25 techs."
          formTitle="Early access request"
          submitText="Join the early access list"
          className="!pt-[clamp(2rem,4vw,3.5rem)]"
        />
      </div>

      {/* What happens next */}
      <section data-section="contact-expectations" className="pb-[var(--section-space)] pt-[clamp(1rem,3vw,2rem)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-3">
            {EXPECT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal
                  key={step.title}
                  delay={idx * 0.07}
                  className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,2.4vw,2rem)] ring-1 ring-border"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-background text-deep">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h2 className="text-[length:calc(var(--text-h3)*0.8)] leading-[1.25]">
                    {step.title}
                  </h2>
                  <p className="text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
