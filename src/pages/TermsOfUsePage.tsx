import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import SmartLink from "@/components/kit/SmartLink";

export default function TermsOfUsePage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section
        data-section="terms-hero"
        className="pb-[clamp(2rem,4vw,3rem)] pt-[clamp(6.5rem,10vw,9rem)] text-foreground"
      >
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <p className="rounded-full bg-card px-4 py-1.5 text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-[0_0.5rem_1.5rem_-0.75rem_color-mix(in_srgb,var(--deep)_18%,transparent)] ring-1 ring-border">
            Legal
          </p>
          <MakroTitle
            tag="h1"
            immediate
            byLine
            text="Terms of Use"
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-4 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
            Last updated: December 27, 2026
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section
        data-section="terms-content"
        className="pb-[var(--section-space)] pt-[clamp(0.5rem,2vw,1.5rem)]"
      >
        <div className="mx-auto w-[var(--container)] max-w-[50rem]">
          <Reveal className="rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,4vw,3.25rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_16%,transparent)] ring-1 ring-border">
            <div className="flex flex-col divide-y divide-border">
              <div className="pb-8">
                <p className="text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  These Terms of Use apply to your use of the ChlorDesk website. By using this website, you agree to these terms. If you do not agree, please do not use the website.
                </p>
              </div>

              <article id="about-chlordesk" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  About ChlorDesk
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  ChlorDesk is pool service management software made by a pool service business in Fresno, California. The ChlorDesk app has not launched yet. This website describes the planned product and lets you join an early access list.
                </p>
              </article>

              <article id="early-access-list" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Early access list
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  Joining the early access list is free and does not create an account, a subscription, or any obligation for you or for us. We do not guarantee that you will be offered early access, or when.
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  When ChlorDesk launches, using the app will require agreeing to separate subscription terms. Those terms, not these, will cover the app, billing, and your business data.
                </p>
              </article>

              <article id="product-descriptions-and-pricing" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Product descriptions and pricing
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  Features, screens, and prices shown on this website describe ChlorDesk as we plan it today. They may change before or after launch. The price shown, $90 per field tech per month, is our planned price and is not an offer you can accept on this website. Screen images are illustrations and may not match the final app.
                </p>
              </article>

              <article id="use-of-the-website" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Use of the website
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  You agree not to:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground marker:text-accent">
                  <li>Use the website for anything unlawful</li>
                  <li>Submit false information or information about someone else without their permission</li>
                  <li>Try to break, overload, or get unauthorized access to the website or its systems</li>
                  <li>Copy or scrape the website&apos;s content for commercial use without our permission</li>
                </ul>
              </article>

              <article id="our-content" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Our content
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  The ChlorDesk name, logo, website text, and design belong to ChlorDesk or its licensors. You may view and share links to the website, but you may not copy or reuse its content without our written permission.
                </p>
              </article>

              <article id="no-warranties" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  No warranties
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  The website and its content are provided &quot;as is&quot; and &quot;as available,&quot; without warranties of any kind, express or implied, including warranties of accuracy, fitness for a particular purpose, and non-infringement. Information on this website is general product information and is not professional, chemical, or safety advice for any particular pool.
                </p>
              </article>

              <article id="limitation-of-liability" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Limitation of liability
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  To the fullest extent allowed by law, ChlorDesk will not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website. Our total liability for any claim related to this website will not exceed one hundred U.S. dollars ($100).
                </p>
              </article>

              <article id="links-to-other-sites" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Links to other sites
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  The website may link to other websites. We are not responsible for their content or practices.
                </p>
              </article>

              <article id="privacy" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Privacy
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  Our{" "}
                  <SmartLink
                    href="/privacy"
                    className="font-medium text-deep underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    Privacy Policy
                  </SmartLink>{" "}
                  explains how we handle information you give us on this website.
                </p>
              </article>

              <article id="governing-law" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Governing law
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  These terms are governed by the laws of the State of California, without regard to its conflict of law rules. Any dispute about this website will be handled in the state or federal courts located in Fresno County, California.
                </p>
              </article>

              <article id="changes-to-these-terms" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Changes to these terms
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We may update these terms from time to time. When we do, we will change the &quot;Last updated&quot; date above. Using the website after a change means you accept the updated terms.
                </p>
              </article>

              <article id="contact-us" className="scroll-mt-24 pt-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Contact us
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  Questions about these terms:{" "}
                  <a
                    href="mailto:hello@chlordesk.com"
                    className="font-medium text-deep underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    hello@chlordesk.com
                  </a>
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
