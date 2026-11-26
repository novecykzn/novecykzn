import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Healthcare professionals",
};

export default function ForProvidersPage() {
  return (
    <>
      <section className="ci-panel border-b border-[color:var(--color-border)]">
        <div className="ci-container py-[var(--space-8)] text-center">
          <p className="ci-eyebrow">Novecy CP KZN</p>
          <h1 className="ci-h1">For healthcare professionals</h1>
          <div className="mx-auto mt-[var(--space-5)] grid max-w-[var(--measure-wide)] gap-[var(--space-4)]">
            <p className="ci-lede mx-auto text-center">
              Novecy CP KZN is structured to support registered healthcare professionals seeking
              access to high-quality pharmaceutical compounding within a controlled and
              professionally governed environment.
            </p>
            <p className="ci-lede mx-auto text-center">
              Practitioner-only resources, pricing and ordering access are reserved for approved
              users. The public-facing site provides general information and contact access, while
              the professional side is designed to support registered prescribers and healthcare
              partners more directly.
            </p>
            <p className="ci-lede mx-auto text-center">
              Whether supporting individual prescriptions, practice requirements or ongoing
              professional relationships, Novecy CP KZN works alongside healthcare professionals
              with a focus on responsiveness, discretion and professional standards.
            </p>
          </div>
          <div className="mt-[var(--space-6)] flex flex-wrap justify-center gap-3">
            <Link href="/auth/login" className="ci-btn ci-btn--primary">
              Professional access
            </Link>
            <Link href="/contact" className="ci-btn ci-btn--secondary">
              Contact our team
            </Link>
          </div>
          <p className="mt-[var(--space-5)] text-[length:var(--small)] text-[color:var(--color-text-muted)]">
            Need a new account?{" "}
            <Link href="/apply" className="text-[color:var(--novecy-navy)] underline-offset-[0.18em] hover:underline">
              Apply for portal access
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
