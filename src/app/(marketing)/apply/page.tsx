import type { Metadata } from "next";
import { ApplyForm } from "./apply-form";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Apply for Access",
};

export default function ApplyPage() {
  return (
    <>
      <Reveal>
        <section className="ci-editorial ci-editorial--intro ci-editorial--soft" aria-labelledby="apply-intro-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Professional access</p>
              <h1 id="apply-intro-heading" className="ci-h1">
                Apply for portal access.
              </h1>
              <div className="ci-editorial__copy">
                <p>
                  Complete this form so we can verify your professional registration. Only approved
                  accounts may view pricing and place orders. This site does not sell to the public.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
      <hr className="ci-rule" />
      <section className="bg-white">
        <div className="ci-container py-[var(--space-8)]">
          {/* Wide shell for multi-column application fields (Global contact form is 36rem) */}
          <div className="mx-auto w-full max-w-[64rem]">
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  );
}
