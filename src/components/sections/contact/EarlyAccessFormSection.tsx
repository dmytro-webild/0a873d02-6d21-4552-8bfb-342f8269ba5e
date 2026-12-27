import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, MapPin } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";

type EarlyAccessFormSectionProps = {
  tag?: string;
  title?: string;
  description?: string;
  formTitle?: string;
  submitText?: string;
  showContactSide?: boolean;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

export default function EarlyAccessFormSection({
  tag = "Early Access",
  title = "Join the early access list",
  description = "Tell us a little about your crew. We're onboarding small and mid-size pool service companies first.",
  formTitle = "Reserve your spot",
  submitText = "Join the early access list",
  showContactSide = true,
  className = "",
}: EarlyAccessFormSectionProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section aria-label={title} className={`relative py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(2rem,5vw,5rem)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col items-start gap-5">
          {tag && (
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground ring-1 ring-border">
              {tag}
            </p>
          )}
          <MakroTitle
            text={title}
            className="max-w-[12ch] text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)]"
          />
          {description && (
            <p className="max-w-[28rem] text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
              {description}
            </p>
          )}

          {showContactSide && (
            <div className="mt-2 flex w-full max-w-[26rem] flex-col gap-3">
              <a
                href="mailto:hello@chlordesk.com"
                className="flex items-center gap-3.5 rounded-[var(--radius-image)] bg-card p-4 text-card-foreground ring-1 ring-border transition-colors hover:bg-muted"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-deep">
                  <Mail className="size-4.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[length:var(--text-small)] text-muted-foreground">Email us directly</p>
                  <p className="truncate text-[length:var(--text-body-lg)] font-medium text-foreground">hello@chlordesk.com</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-[var(--radius-image)] bg-card p-4 text-card-foreground ring-1 ring-border">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-deep">
                  <MapPin className="size-4.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[length:var(--text-small)] text-muted-foreground">Built in</p>
                  <p className="text-[length:var(--text-body-lg)] font-medium text-foreground">Fresno, California</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_35%,transparent)]"
        >
          {formTitle && (
            <h3 className="px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(1rem,2vw,1.5rem)] pt-[clamp(1.25rem,2.4vw,1.75rem)] text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] text-white">
              {formTitle}
            </h3>
          )}

          <form
            onSubmit={form.onSubmit}
            className="flex flex-1 flex-col gap-[clamp(1.25rem,2.2vw,1.75rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1.25rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.25rem)] text-card-foreground"
          >
            {form.honeypot}

            <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.75rem)] sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] font-medium leading-[1.4]">
                  Name
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-accent disabled:opacity-60"
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="text-[length:var(--text-body)] font-medium leading-[1.4]">
                  Company
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  required
                  autoComplete="organization"
                  placeholder="Your pool company"
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-accent disabled:opacity-60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.75rem)] sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-techs`} className="text-[length:var(--text-body)] font-medium leading-[1.4]">
                  Number of techs
                </label>
                <input
                  id={`${uid}-techs`}
                  name="techs"
                  type="number"
                  min={1}
                  max={500}
                  required
                  placeholder="How many techs?"
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-accent disabled:opacity-60"
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] font-medium leading-[1.4]">
                  Email
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder=""
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-accent disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] font-medium leading-[1.4]">
                Notes <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={3}
                placeholder="Anything you're hoping ChlorDesk solves for your routes?"
                disabled={form.sent}
                className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-accent disabled:opacity-60"
              />
            </div>

            <div className="mt-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="btn-primary w-full disabled:cursor-default disabled:opacity-60"
              >
                {form.sending ? "Sending..." : form.failed ? "Try again" : form.sent ? "You're on the list" : submitText}
              </button>

              {form.failed && (
                <p role="alert" className="text-center text-[length:var(--text-small)] text-destructive">
                  {form.error || "Could not send right now. Please try again or email hello@chlordesk.com."}
                </p>
              )}

              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring()}
                    className="text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
                  >
                    Thanks for signing up! We&apos;ll reach out to you as early access opens.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
