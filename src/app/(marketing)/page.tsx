import Link from "next/link";
import Image from "next/image";
import { HomeHeroSlideshow } from "@/components/marketing/home-hero-slideshow";
import { Reveal } from "@/components/ui/reveal";

export default function HomePage() {
  return (
    <>
      <section
        className="relative isolate overflow-hidden"
        aria-labelledby="home-hero-heading"
        style={{ minHeight: "clamp(24rem, 56vh, 36rem)" }}
      >
        <HomeHeroSlideshow />
        <div className="ci-container relative z-[1] flex min-h-[inherit] items-start">
          <div className="max-w-[34rem] pb-[var(--space-6)] pt-[5.25rem] max-[1024px]:max-w-[36rem] max-[1024px]:pb-[var(--space-6)] max-[1024px]:pt-[var(--space-7)]">
            <p className="ci-eyebrow">Novecy CP KZN</p>
            <h1 id="home-hero-heading" className="ci-display mb-[var(--space-5)]">
              Setting a higher standard for pharmaceutical compounding.
            </h1>
            <p className="ci-lede m-0 max-w-[var(--measure)]">
              Precision compounding support for healthcare professionals, grounded in quality,
              clinical responsibility, and reliable turnaround.
            </p>
            <div className="mt-[var(--space-6)] flex flex-wrap gap-3">
              <Link href="/contact" className="ci-btn ci-btn--primary">
                Contact our team
              </Link>
              <Link href="/auth/login" className="ci-btn ci-btn--secondary">
                Professional access
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="ci-panel border-t border-[color:var(--color-border)]">
          <div className="ci-container py-[var(--space-8)] text-center">
            <p className="ci-eyebrow">Who we are</p>
            <h2 className="ci-h1 mx-auto max-w-[46rem]">
              Quality-led compounding for KwaZulu-Natal.
            </h2>
            <div className="mx-auto mt-[var(--space-5)] grid max-w-[var(--measure-wide)] gap-[var(--space-4)] text-left sm:text-center">
              <p className="ci-lede mx-auto">
                Novecy CP KZN partners with healthcare professionals to provide{" "}
                <strong className="font-medium text-[color:var(--novecy-navy)]">customised</strong>{" "}
                compounded medicines for patient-specific treatment requirements where standard
                manufactured options may not be suitable.
              </p>
              <p className="ci-lede mx-auto">
                Built on clinical expertise, professional pharmacy practice and a commitment to
                quality-controlled compounding, Novecy CP KZN offers a trusted, modern approach to
                pharmaceutical compounding.
              </p>
            </div>
            <p className="mx-auto mt-[var(--space-5)] max-w-[var(--measure-wide)] text-[length:var(--small)] text-[color:var(--color-text-muted)]">
              Public website for information and enquiries. Practitioner-only resources, pricing
              and ordering access are restricted to approved healthcare professionals.
            </p>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="bg-[color:var(--white)]">
          <div className="ci-container grid items-center gap-[var(--space-6)] py-[var(--space-8)] lg:grid-cols-2 lg:gap-[var(--space-7)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sm)]">
              <Image
                src="/lab.png"
                alt="Novecy laboratory"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="max-w-[42rem]">
              <p className="ci-eyebrow">Compounding</p>
              <h2 className="ci-h1">
                Where standard medicine stops, compounding begins.
              </h2>
              <div className="mt-[var(--space-5)] grid gap-[var(--space-4)]">
                <p className="ci-lede">
                  Pharmaceutical compounding creates space for a{" "}
                  <strong className="font-medium text-[color:var(--novecy-navy)]">more precise</strong>{" "}
                  and responsive approach to treatment when standard manufactured medicines do not
                  fully meet clinical requirements.
                </p>
                <p className="ci-lede">
                  It gives healthcare professionals greater flexibility in how care is tailored —
                  whether that means adjusting strength, refining dosage form, combining ingredients
                  more purposefully or supporting treatment where commercially available options fall
                  short.
                </p>
                <p className="ci-lede">
                  In a healthcare landscape that increasingly demands individualised care,
                  compounding remains an{" "}
                  <strong className="font-medium text-[color:var(--novecy-navy)]">essential</strong>{" "}
                  part of modern pharmaceutical practice.
                </p>
              </div>
              <div className="mt-[var(--space-6)]">
                <Link href="/services" className="ci-btn ci-btn--primary">
                  Explore services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section className="ci-panel--navy">
          <div className="ci-container flex flex-col items-center py-[var(--space-8)] text-center">
            <p className="ci-eyebrow ci-eyebrow--on-navy">Connect</p>
            <h2 className="ci-h1 text-white">Work with Novecy CP KZN.</h2>
            <p
              className="mx-auto mt-[var(--space-5)] max-w-[var(--measure-wide)]"
              style={{ color: "color-mix(in srgb, var(--white) 82%, var(--novecy-grey))" }}
            >
              Talk to our team about compounding enquiries, professional access, or how we support
              practices across KwaZulu-Natal.
            </p>
            <div className="mt-[var(--space-6)] flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="ci-btn ci-btn--white ci-btn--large">
                Contact us
              </Link>
              <Link href="/apply" className="ci-btn ci-btn--large" style={{ color: "var(--white)", boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--white) 55%, transparent)" }}>
                Apply for access
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
