import type { Metadata } from "next";
import { ApplyForm } from "./apply-form";

export const metadata: Metadata = {
  title: "Apply for Access",
};

export default function ApplyPage() {
  return (
    <>
      <section className="ci-panel border-b border-[color:var(--color-border)]">
        <div className="ci-container py-[var(--space-8)] text-center">
          <p className="ci-eyebrow">Novecy CP KZN</p>
          <h1 className="ci-h1">Apply for portal access</h1>
          <p className="ci-lede mx-auto mt-[var(--space-5)] text-center">
            Complete this form so we can verify your professional registration. Only approved
            accounts may view pricing and place orders. This site does not sell to the public.
          </p>
        </div>
      </section>
      <section className="bg-white">
        <div className="ci-container max-w-[40rem] py-[var(--space-8)]">
          <ApplyForm />
        </div>
      </section>
    </>
  );
}
