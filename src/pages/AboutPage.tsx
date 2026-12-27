import { CloudOff, MapPin, ShieldCheck, Sun, Wrench } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import SmartLink from "@/components/kit/SmartLink";
import Media from "@/components/kit/Media";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

const PRINCIPLES = [
  {
    icon: Wrench,
    title: "Built from the truck, not a boardroom",
    description: "Every screen starts with how a real pool stop works — wet hands, bright sun, tight schedules, and equipment pads tucked behind sheds.",
  },
  {
    icon: CloudOff,
    title: "Offline is mandatory",
    description: "If a tool stops working the moment a tech walks behind a block wall, it slows down the whole day. Saving offline and syncing later comes first.",
  },
  {
    icon: ShieldCheck,
    title: "Sized for 2 to 25 tech crews",
    description: "You shouldn't have to buy bloated enterprise software or juggle spreadsheets. ChlorDesk fits small and mid-size pool service companies.",
  },
  {
    icon: Sun,
    title: "Plain talk, honest pricing",
    description: "One simple monthly rate per field tech, unlimited pools, and desktop web logins included for owners and office staff.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section data-section="about-hero" className="pb-[clamp(2.5rem,5vw,4rem)] pt-[clamp(6.5rem,10vw,9rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-[0_0.5rem_1.5rem_-0.75rem_color-mix(in_srgb,var(--deep)_18%,transparent)] ring-1 ring-border">
            <MapPin className="size-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
            Built in Fresno, California
          </p>
          <MakroTitle
            tag="h1"
            immediate
            byLine
            text="Built by a pool service owner who was tired of bad tools."
            className="mt-5 max-w-[16ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-5 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            Too much pool software feels like it was designed by people who’ve never cleaned a filter, chased a gate code, or balanced a backyard pool in Fresno summer heat. ChlorDesk is being built to fix that.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section data-section="about-story" className="py-[clamp(2rem,5vw,4rem)]">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <Reveal className="overflow-hidden rounded-[var(--radius-card)] bg-card p-3 shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_22%,transparent)] ring-1 ring-border">
            <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-image)]">
              <Media
                src="https://img.b2bpic.net/free-photo/beautiful-outdoor-swimming-pool-with-bed-deck-chair-umbrella-resort-travel-vacation_74190-7923.jpg"
                alt="Sunny outdoor swimming pool with clear blue water"
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="px-3 pb-2 pt-4">
              <p className="text-[length:var(--text-small)] font-medium text-deep">Fresno, California</p>
              <p className="mt-1 text-[length:var(--text-body)] text-muted-foreground">
                Shaped around real residential pool routes, filter cleans, repairs, and daily dispatch.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-5 text-left">
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Why ChlorDesk exists
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
              When you run a small or mid-size pool company, software is supposed to give your day back — not add extra taps, broken offline screens, and confusing menus nobody on the crew wants to touch.
            </p>
            <p className="text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
              A working pool service owner in Fresno started ChlorDesk after years of fighting tools made by people who’ve never cleaned a DE grid, waited for a backyard signal to load, or caught an unapproved bid before it went to a homeowner.
            </p>
            <p className="text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
              The goal is simple: keep field techs fast on their phones, give owners clear visibility on the desktop web app, and keep pricing straightforward as your routes grow.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <SmartLink href="/features" className="btn-primary">
                Explore features
              </SmartLink>
              <SmartLink href="/contact" className="btn-secondary bg-card">
                Join early access
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guiding Principles */}
      <section data-section="about-principles" data-tone="deep" className="py-[calc(var(--section-space)/2)]">
        <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[clamp(3.5rem,6vw,5.5rem)] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[40%] -z-1 size-[30rem] rounded-full bg-accent/35 blur-3xl" />

          <div className="mx-auto w-[var(--container)]">
            <Reveal className="max-w-[38rem]">
              <p className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-[length:var(--text-label)] text-white ring-1 ring-white/25">
                How we build
              </p>
              <h2 className="mt-4 text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)] text-white">
                Practical choices for real pool businesses.
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2">
              {PRINCIPLES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.title}
                    delay={idx * 0.06}
                    className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-white/10 p-[clamp(1.5rem,2.6vw,2.25rem)] ring-1 ring-white/15 backdrop-blur-md"
                  >
                    <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="mt-1 text-[length:calc(var(--text-h3)*0.85)] leading-[1.25] text-white">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] leading-[1.6] text-white/80">
                      {item.description}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Note */}
      <section data-section="about-cta" className="py-[clamp(3.5rem,6vw,5.5rem)]">
        <div className="mx-auto w-[var(--container)]">
          <Reveal className="mx-auto flex max-w-[46rem] flex-col items-center gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(2rem,4vw,3.5rem)] text-center shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_20%,transparent)] ring-1 ring-border">
            <p className="rounded-full bg-background px-3.5 py-1 text-[length:var(--text-label)] text-deep ring-1 ring-border">
              Early Access
            </p>
            <h2 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]">
              Want to help shape ChlorDesk?
            </h2>
            <p className="max-w-[34rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              We&apos;re onboarding a focused early access group of pool service owners first. Tell us about your routes or email{" "}
              <a href="mailto:hello@chlordesk.com" className="font-medium text-deep underline underline-offset-4">
                hello@chlordesk.com
              </a>
              .
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <SmartLink href="/contact" className="btn-primary">
                Join the early access list
              </SmartLink>
              <a href="mailto:hello@chlordesk.com" className="btn-secondary">
                Email us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
