import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
};

const qualityItems = [
  "SAPC & NDoH-registered and Licenced Facility",
  "Raw Materials Sourced from SAHPRA-approved, cGWP-licensed Suppliers",
  "Pharmacopeial-grade Ingredients Supported by Certificates of Analysis",
  "Validated ISO-classified Environments & Certified Cleanroom Infrastructure",
  "Pharmacist-led Quality Assurance & Quality Control Processes",
];

export default function AboutPage() {
  return (
    <>
      <section className="ci-panel border-b border-[color:var(--color-border)]">
        <div className="ci-container py-[var(--space-8)] text-center">
          <p className="ci-eyebrow">Novecy CP KZN</p>
          <h1 className="ci-h1">About us</h1>
        </div>
      </section>

      <Reveal>
        <section className="bg-white">
          <div className="ci-container grid items-center gap-[var(--space-6)] py-[var(--space-8)] lg:grid-cols-2 lg:gap-[var(--space-7)]">
            <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden rounded-[var(--radius-sm)] lg:max-w-none">
              <Image
                src="/aboutimage.png"
                alt="Novecy CP KZN"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="max-w-[42rem]">
              <p className="ci-eyebrow">Leadership</p>
              <h2 className="ci-h1">
                Led by experience.
                <br />
                Built for modern practice.
              </h2>
              <p className="ci-lede mt-[var(--space-5)]">
                Novecy CP KZN is guided by an{" "}
                <strong className="font-medium text-[color:var(--novecy-navy)]">experienced</strong>{" "}
                pharmacist with a longstanding presence in the industry, bringing trusted insight,
                professional credibility and a strong understanding of modern pharmaceutical
                practice.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-panel">
          <div className="ci-container py-[var(--space-8)] text-center">
            <p className="ci-h2 mx-auto max-w-[46rem]">
              Supported by the wider Novecy network, the branch reflects a quality-led approach to
              compounding designed to support healthcare professionals with confidence.
            </p>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        <section className="bg-white">
          <div className="ci-container py-[var(--space-8)]">
            <div className="mx-auto max-w-[52rem] text-center">
              <p className="ci-eyebrow">Quality &amp; compliance</p>
              <h2 className="ci-h1">
                Professional oversight at every level.
              </h2>
              <p className="ci-lede mx-auto mt-[var(--space-5)]">
                Novecy CP KZN operates within a quality-controlled compounding environment shaped by
                recognised professional standards, regulatory alignment and careful pharmacy
                oversight.
              </p>
            </div>

            <ol className="mx-auto mt-[var(--space-7)] grid max-w-[56rem] list-none gap-[var(--space-4)] p-0 sm:grid-cols-2">
              {qualityItems.map((item, i) => (
                <li
                  key={item}
                  className="border border-[color:var(--color-border)] bg-[color:var(--novecy-white)] px-[var(--space-5)] py-[var(--space-5)]"
                >
                  <span className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="ci-h3 mt-[var(--space-3)]">{item}</p>
                </li>
              ))}
            </ol>

            <p className="ci-h2 mx-auto mt-[var(--space-8)] max-w-[46rem] text-center">
              This commitment to quality and governance underpins every formulation prepared through
              the pharmacy.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal delayMs={80}>
        <section className="ci-panel--navy">
          <div className="ci-container flex flex-col items-center py-[var(--space-8)] text-center">
            <h2 className="ci-h1 text-white">Get in touch with our team of experts</h2>
            <Link href="/contact" className="ci-btn ci-btn--white ci-btn--large mt-[var(--space-6)]">
              Contact us
            </Link>
          </div>
        </section>
      </Reveal>
    </>
  );
}
