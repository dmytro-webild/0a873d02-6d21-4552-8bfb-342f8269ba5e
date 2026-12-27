import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

export default function PrivacyPolicyPage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Page Hero */}
      <section
        data-section="privacy-hero"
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
            text="Privacy Policy"
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] leading-[1.12] tracking-[var(--heading-tracking)]"
          />
          <p className="mt-4 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
            Last updated: December 27, 2026
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section
        data-section="privacy-content"
        className="pb-[var(--section-space)] pt-[clamp(0.5rem,2vw,1.5rem)]"
      >
        <div className="mx-auto w-[var(--container)] max-w-[50rem]">
          <Reveal className="rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,4vw,3.25rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.75rem_color-mix(in_srgb,var(--deep)_16%,transparent)] ring-1 ring-border">
            <div className="flex flex-col divide-y divide-border">
              <div className="pb-8">
                <p className="text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  This Privacy Policy explains how ChlorDesk (&ldquo;ChlorDesk,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects and uses information on the ChlorDesk website. ChlorDesk is pool service management software made by a pool service business in Fresno, California. The ChlorDesk app has not launched yet. Right now this website only describes the product and collects early access sign-ups.
                </p>
              </div>

              <article id="information-we-collect" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Information we collect
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  <strong className="font-medium text-foreground">Information you give us.</strong>{" "}
                  When you join the early access list, we collect your name, company name, number of field techs, email address, and anything you choose to write in the optional notes field. If you email us at{" "}
                  <a
                    href="mailto:hello@chlordesk.com"
                    className="font-medium text-deep underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    hello@chlordesk.com
                  </a>
                  , we receive your email address and whatever you include in your message.
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  <strong className="font-medium text-foreground">Information collected automatically.</strong>{" "}
                  Like most websites, our hosting provider may automatically record basic technical information when you visit, such as your IP address, browser type, device type, pages viewed, and the date and time of your visit. We do not sell this information.
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We do not knowingly collect sensitive personal information, and we do not ask for payment information on this website.
                </p>
              </article>

              <article id="how-we-use-your-information" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  How we use your information
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We use the information you give us to:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground marker:text-accent">
                  <li>Contact you about early access to ChlorDesk, including launch updates and pricing</li>
                  <li>Answer your questions and requests</li>
                  <li>Understand which pool service companies are interested in ChlorDesk, so we can plan the product</li>
                  <li>Keep the website working and secure</li>
                </ul>
                <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  You can ask us to stop contacting you at any time by emailing{" "}
                  <a
                    href="mailto:hello@chlordesk.com"
                    className="font-medium text-deep underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    hello@chlordesk.com
                  </a>{" "}
                  or by using the unsubscribe option in any marketing email we send.
                </p>
              </article>

              <article id="how-we-share" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  How we share your information
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We do not sell or rent your personal information, and we do not share it for cross-context behavioral advertising.
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We share information only with service providers who help us run this website and contact you, such as our website builder and hosting provider (Webild, which hosts sites on Vercel) and our email provider. They may use your information only to provide services to us. We may also disclose information if required by law, to protect our rights, or as part of a sale or transfer of the business.
                </p>
              </article>

              <article id="how-long-we-keep-it" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  How long we keep it
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We keep early access sign-up information until ChlorDesk launches and for a reasonable time after, or until you ask us to delete it, whichever comes first.
                </p>
              </article>

              <article id="your-choices-and-rights" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Your choices and rights
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  You can ask us to:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground marker:text-accent">
                  <li>Tell you what personal information we have about you</li>
                  <li>Correct it</li>
                  <li>Delete it</li>
                  <li>Stop sending you marketing emails</li>
                </ul>
                <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  To make a request, email{" "}
                  <a
                    href="mailto:hello@chlordesk.com?subject=Privacy%20request."
                    className="font-medium text-deep underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    hello@chlordesk.com
                  </a>{" "}
                  with the subject &ldquo;Privacy request.&rdquo; We will respond within 45 days. We will not treat you differently for making a request.
                </p>
                <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  <strong className="font-medium text-foreground">California residents.</strong>{" "}
                  California law gives California residents rights over their personal information, including the rights to know, correct, and delete it, and to opt out of its sale or sharing. We do not sell or share personal information as those terms are defined by California law. We honor the requests listed above for everyone, wherever you live.
                </p>
                <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  <strong className="font-medium text-foreground">Do Not Track.</strong>{" "}
                  Some browsers send &ldquo;Do Not Track&rdquo; signals. Because there is no common standard for these signals, this website does not currently respond to them.
                </p>
              </article>

              <article id="children" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Children
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  This website is meant for pool service business owners. It is not directed to children under 16, and we do not knowingly collect information from them. If you believe a child has given us information, email us and we will delete it.
                </p>
              </article>

              <article id="security" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Security
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We take reasonable steps to protect the information you give us, but no website or email system is completely secure.
                </p>
              </article>

              <article id="changes-to-this-policy" className="scroll-mt-24 py-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Changes to this policy
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  We may update this Privacy Policy from time to time. When we do, we will change the &ldquo;Last updated&rdquo; date above. If we make a significant change, we will let people on the early access list know by email.
                </p>
              </article>

              <article id="contact-us" className="scroll-mt-24 pt-8">
                <h2 className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
                  Contact us
                </h2>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
                  Questions or requests about privacy:{" "}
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
