import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Healthcare professionals",
};

export default function ForProvidersPage() {
  return (
    <>
      <Reveal>
        <section
          className="ci-editorial ci-editorial--intro ci-editorial--soft"
          id="providers-intro"
          aria-labelledby="providers-intro-heading"
        >
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Healthcare professionals</p>
              <h1 id="providers-intro-heading" className="ci-h1 ci-h1--single-line">
                Built for professional practice.
              </h1>
              <div className="ci-editorial__copy">
                <p>
                  Novecy CP KZN is structured to support registered healthcare professionals seeking
                  access to high-quality pharmaceutical compounding within a controlled and
                  professionally governed environment.
                </p>
                <p>
                  Practitioner-only resources, pricing and ordering access are reserved for approved
                  users. The public-facing site provides general information and contact access,
                  while the professional side is designed to support registered prescribers and
                  healthcare partners more directly.
                </p>
                <p>
                  Whether supporting individual prescriptions, practice requirements or ongoing
                  professional relationships, Novecy CP KZN works alongside healthcare professionals
                  with a focus on responsiveness, discretion and professional standards.
                </p>
              </div>
              <div className="ci-editorial__actions">
                <Link href="/auth/login" className="ci-btn ci-btn--primary ci-btn--large">
                  Professional access
                </Link>
                <Link href="/contact" className="ci-btn ci-btn--secondary ci-btn--large">
                  Contact our team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-editorial" aria-labelledby="apply-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Portal access</p>
              <h2 id="apply-heading" className="ci-h2">
                Need a new account?
              </h2>
              <div className="ci-editorial__copy">
                <p>
                  Apply for portal access so our compliance team can verify your professional
                  registration. Only approved accounts may view pricing and place orders.
                </p>
              </div>
              <div className="ci-editorial__actions">
                <Link href="/apply" className="ci-btn ci-btn--primary ci-btn--large">
                  Apply for portal access
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section
          className="ci-editorial ci-editorial--navy"
          aria-labelledby="providers-connect-heading"
        >
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--on-navy">Connect with Novecy</p>
              <h2 id="providers-connect-heading" className="ci-h1">
                Start the conversation.
              </h2>
              <div className="ci-editorial__actions">
                <Link href="/contact" className="ci-btn ci-btn--white ci-btn--large">
                  Contact Novecy CP KZN
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
