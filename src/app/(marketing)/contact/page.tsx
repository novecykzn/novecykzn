import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Contact & enquiries",
};

export default function ContactPage() {
  const whatsappHref = process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/27824544655";

  return (
    <>
      <Reveal>
        <section
          className="ci-editorial ci-editorial--intro ci-editorial--soft"
          id="contact-intro"
          aria-labelledby="contact-intro-heading"
        >
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Contact</p>
              <h1 id="contact-intro-heading" className="ci-h1">
                Contact &amp; enquiries.
              </h1>
              <div className="ci-editorial__copy">
                <p>
                  For general enquiries, practitioner support or further information about Novecy CP
                  KZN, our team is available to assist directly.
                </p>
                <p>
                  Healthcare professionals are welcome to contact the pharmacy regarding compounding
                  enquiries, access requests and general support.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-container ci-detail-grid ci-detail-grid--2" aria-label="Contact details">
          <article className="ci-detail-card">
            <p className="ci-panel-card__meta">01 / Reach us</p>
            <h2 className="ci-h3">Telephone &amp; email</h2>
            <p className="ci-lede" style={{ textAlign: "center" }}>
              <a href="tel:+27824544655" className="no-underline hover:underline">
                +27 82 454 4655
              </a>
              <br />
              <a href="mailto:office@novecy.net" className="no-underline hover:underline">
                office@novecy.net
              </a>
            </p>
            <a href="mailto:office@novecy.net" className="ci-btn ci-btn--primary ci-btn--large">
              Email our team
            </a>
          </article>
          <article className="ci-detail-card">
            <p className="ci-panel-card__meta">02 / Message</p>
            <h2 className="ci-h3">WhatsApp</h2>
            <p className="ci-lede" style={{ textAlign: "center" }}>
              Prefer messaging? Reach the pharmacy on WhatsApp during trading hours.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ci-btn ci-btn--primary ci-btn--large"
            >
              Message on WhatsApp
            </a>
          </article>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        <section className="ci-editorial ci-editorial--soft" aria-labelledby="visit-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Visit</p>
              <h2 id="visit-heading" className="ci-h2">
                Ballito, KwaZulu-Natal.
              </h2>
              <div className="ci-editorial__copy">
                <p>
                  Unit 22 The Station, North Point, R102, Ballito, 4420
                </p>
                <p>
                  Monday – Thursday: 8am – 5pm
                  <br />
                  Friday: 7am – 3pm
                  <br />
                  Saturday &amp; Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section className="ci-editorial ci-editorial--navy" aria-labelledby="contact-connect-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--on-navy">Professional access</p>
              <h2 id="contact-connect-heading" className="ci-h1">
                Need portal access?
              </h2>
              <div className="ci-editorial__copy">
                <p>
                  Approved healthcare professionals can sign in to the professional portal, or apply
                  for access if you do not yet have an account.
                </p>
              </div>
              <div className="ci-editorial__actions">
                <Link href="/auth/login" className="ci-btn ci-btn--white ci-btn--large">
                  Professional access
                </Link>
                <Link
                  href="/apply"
                  className="ci-btn ci-btn--large"
                  style={{
                    color: "var(--white)",
                    boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--white) 55%, transparent)",
                  }}
                >
                  Apply for access
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
