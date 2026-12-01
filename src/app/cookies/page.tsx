import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "What cookies tskservices.org.gh uses — and doesn't use — and how to control them in your browser.",
};

export default function CookiesPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-6 xl:px-10 py-16 sm:py-20">
          <p className="font-display uppercase tracking-[0.2em] text-orange font-semibold text-sm mb-3">
            Legal
          </p>
          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
            Cookie Policy
          </h1>
          <p className="mt-4 text-white/60 text-sm">Last updated: 25 November 2026</p>
        </div>
      </section>

      <section className="py-20 bg-paper">
        <Reveal className="mx-auto max-w-3xl px-6 xl:px-10 space-y-10 text-ink/80 leading-relaxed">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              1. What are cookies
            </h2>
            <p>
              Cookies are small text files that a website can place on your
              device to remember information. Some are set by the website
              you&apos;re visiting (&quot;first-party&quot;), and some by
              other services whose content is embedded on that page
              (&quot;third-party&quot;).
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              2. Cookies this Site uses
            </h2>
            <p className="mb-3">
              tskservices.org.gh does not run analytics, advertising, or
              tracking scripts, and does not set first-party cookies to
              track your behaviour on the Site.
            </p>
            <p>
              Our{" "}
              <a href="/contact" className="text-orange-ink font-semibold hover:text-navy">
                Contact page
              </a>{" "}
              embeds a Google Map so you can see our office location. Loading
              that embed may allow Google to set its own cookies, governed by{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-ink font-semibold hover:text-navy"
              >
                Google&apos;s Privacy Policy
              </a>
              , independent of us. We have no control over those cookies.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              3. Controlling cookies
            </h2>
            <p>
              Most browsers let you view, manage, and delete cookies in their
              settings, and you can block third-party cookies entirely if you
              prefer &mdash; this may mean the embedded map above does not
              load. Since this Site does not rely on cookies for its own
              functionality, blocking cookies will not affect your ability to
              browse the rest of the Site.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              4. Changes to this policy
            </h2>
            <p>
              If we ever add analytics or other cookie-based tools to the
              Site, we will update this page to describe what is used and
              why. The &quot;Last updated&quot; date above shows when this
              policy was last revised.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-navy mb-3">
              5. Contact us
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href="mailto:info@tskservices.org.gh"
                className="text-orange-ink font-semibold hover:text-navy"
              >
                info@tskservices.org.gh
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
