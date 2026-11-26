import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact & enquiries",
};

export default function ContactPage() {
  const whatsappHref = process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/27824544655";

  return (
    <>
      <section className="ci-panel border-b border-[color:var(--color-border)]">
        <div className="ci-container py-[var(--space-8)] text-center">
          <p className="ci-eyebrow">Novecy CP KZN</p>
          <h1 className="ci-h1">Contact &amp; enquiries</h1>
          <div className="mx-auto mt-[var(--space-5)] grid max-w-[var(--measure-wide)] gap-[var(--space-4)]">
            <p className="ci-lede mx-auto text-center">
              For general enquiries, practitioner support or further information about Novecy CP
              KZN, our team is available to assist directly.
            </p>
            <p className="ci-lede mx-auto text-center">
              Healthcare professionals are welcome to contact the pharmacy regarding compounding
              enquiries, access requests and general support.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="ci-container max-w-[40rem] py-[var(--space-8)]">
          <dl className="m-0 grid gap-[var(--space-6)] border border-[color:var(--color-border)] bg-[color:var(--novecy-white)] p-[var(--space-6)]">
            <div>
              <dt className="ci-eyebrow mb-2">Telephone</dt>
              <dd className="m-0">
                <a href="tel:+27824544655" className="text-[color:var(--novecy-navy)] no-underline hover:underline">
                  +27 82 454 4655
                </a>
              </dd>
            </div>
            <div>
              <dt className="ci-eyebrow mb-2">Email</dt>
              <dd className="m-0">
                <a href="mailto:office@novecy.net" className="text-[color:var(--novecy-navy)] no-underline hover:underline">
                  office@novecy.net
                </a>
              </dd>
            </div>
            <div>
              <dt className="ci-eyebrow mb-2">WhatsApp</dt>
              <dd className="m-0">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[color:var(--novecy-navy)] no-underline hover:underline"
                >
                  Message us on WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt className="ci-eyebrow mb-2">Physical address</dt>
              <dd className="m-0 text-[color:var(--color-text-muted)]">
                Unit 22 The Station,
                <br />
                North Point, R102,
                <br />
                Ballito, 4420
              </dd>
            </div>
            <div>
              <dt className="ci-eyebrow mb-2">Trading hours</dt>
              <dd className="m-0 text-[color:var(--color-text-muted)]">
                Monday – Thursday: 8am – 5pm
                <br />
                Friday: 7am – 3pm
                <br />
                Saturday &amp; Sunday: Closed
              </dd>
            </div>
          </dl>

          <div className="mt-[var(--space-7)] flex flex-wrap gap-3">
            <a href="mailto:office@novecy.net" className="ci-btn ci-btn--primary">
              Email our team
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ci-btn ci-btn--secondary"
            >
              WhatsApp us
            </a>
            <Link href="/" className="ci-btn" style={{ textTransform: "none", letterSpacing: "0.01em" }}>
              ← Back to overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
