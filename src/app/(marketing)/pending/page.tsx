import Link from "next/link";

export default function PendingPage() {
  return (
    <section className="ci-panel">
      <div className="ci-container max-w-[40rem] py-[var(--space-8)]">
        <p className="ci-eyebrow ci-eyebrow--accent">Novecy CP KZN</p>
        <h1 className="ci-h1">Account pending approval</h1>
        <p className="ci-lede mt-[var(--space-5)]">
          Your profile is registered but not yet cleared for ordering. If you recently submitted an
          application, our team will contact you after review. Approved prescribers and pharmacies
          receive portal access by email.
        </p>
        <div className="mt-[var(--space-6)] flex flex-wrap gap-3">
          <Link href="/apply" className="ci-btn ci-btn--primary">
            View application
          </Link>
          <Link href="/contact" className="ci-btn ci-btn--secondary">
            Contact the lab
          </Link>
        </div>
      </div>
    </section>
  );
}
