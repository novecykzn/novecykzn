import Link from "next/link";
import Image from "next/image";
import { HomeHeroSlideshow } from "@/components/marketing/home-hero-slideshow";
import { Reveal } from "@/components/ui/reveal";

export default function HomePage() {
  return (
    <>
      <section className="ci-hero" aria-labelledby="home-hero-heading">
        {/* Content before media in DOM — desktop overlays via absolute media; mobile stacks text then image */}
        <div className="ci-container ci-hero__content">
          <div className="ci-hero__copy">
            <h1 id="home-hero-heading" className="ci-display">
              Setting a higher standard for pharmaceutical compounding.
            </h1>
            <div className="ci-hero__body">
              <p>
                Precision compounding support for healthcare professionals, grounded in quality,
                clinical responsibility, and reliable turnaround.
              </p>
              <p>
                Novecy CP KZN partners with practitioners across KwaZulu-Natal to prepare
                patient-specific formulations when standard manufactured options may not meet
                clinical needs.
              </p>
            </div>
          </div>
        </div>
        <div className="ci-hero__media">
          <HomeHeroSlideshow />
        </div>
      </section>

      <Reveal>
        <section className="ci-image-text ci-image-text--soft" id="who-we-are" aria-labelledby="who-we-are-heading">
          <div className="ci-container ci-image-text__grid ci-image-text__grid--reverse">
            <div className="ci-image-text__copy">
              <p className="ci-eyebrow ci-eyebrow--accent">Who we are</p>
              <h2 id="who-we-are-heading" className="ci-h1">
                Expertise with purpose.
              </h2>
              <div className="ci-image-text__body">
                <p>
                  Novecy CP KZN partners with healthcare professionals to provide customised
                  compounded medicines for patient-specific treatment requirements where standard
                  manufactured options may not be suitable.
                </p>
                <p>
                  Built on clinical expertise, professional pharmacy practice and a commitment to
                  quality-controlled compounding, Novecy CP KZN offers a trusted, modern approach to
                  pharmaceutical compounding.
                </p>
              </div>
              <Link href="/about" className="ci-btn ci-btn--primary ci-btn--large">
                Learn about Novecy CP KZN
              </Link>
            </div>
            <div className="ci-image-text__media">
              <Image
                src="/aboutimage.png"
                alt="Novecy CP KZN compounding environment"
                fill
                className="object-cover"
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-image-text" id="compounding" aria-labelledby="compounding-heading">
          <div className="ci-container ci-image-text__grid">
            <div className="ci-image-text__copy">
              <p className="ci-eyebrow ci-eyebrow--accent">Understanding compounding</p>
              <h2 id="compounding-heading" className="ci-h1">
                Where standard medicine stops, compounding begins.
              </h2>
              <div className="ci-image-text__body">
                <p>
                  Pharmaceutical compounding creates space for a more precise and responsive
                  approach to treatment when standard manufactured medicines do not fully meet
                  clinical requirements.
                </p>
                <p>
                  It gives healthcare professionals greater flexibility in how care is tailored —
                  whether that means adjusting strength, refining dosage form, combining ingredients
                  more purposefully or supporting treatment where commercially available options fall
                  short.
                </p>
                <p>
                  In a healthcare landscape that increasingly demands individualised care,
                  compounding remains an essential part of modern pharmaceutical practice.
                </p>
              </div>
              <Link href="/services" className="ci-btn ci-btn--primary ci-btn--large">
                Explore our services
              </Link>
            </div>
            <div className="ci-image-text__media">
              <Image
                src="/lab.png"
                alt="Novecy laboratory"
                fill
                className="object-cover"
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        <section className="ci-panels ci-panels--soft" aria-labelledby="focus-heading">
          <div className="ci-container">
            <div className="ci-panels__header">
              <p className="ci-eyebrow ci-eyebrow--accent">Our focus</p>
              <h2 id="focus-heading" className="ci-h2">
                Clinical care. Quality first. Professional access.
              </h2>
              <p className="ci-lede" style={{ textAlign: "center" }}>
                Public information and enquiries sit alongside a secure professional portal for
                approved healthcare professionals.
              </p>
            </div>
            <div className="ci-panels__grid ci-panels__grid--3">
              {[
                {
                  n: "01",
                  title: "Clinical focus",
                  body: "Patient-specific treatment support for prescribers and care teams.",
                },
                {
                  n: "02",
                  title: "Quality first",
                  body: "Structured compounding processes with strong quality control oversight.",
                },
                {
                  n: "03",
                  title: "Professional access",
                  body: "Secure professional portal for approved healthcare professionals.",
                },
              ].map((item) => (
                <article key={item.n} className="ci-panel-card">
                  <p className="ci-panel-card__meta">
                    {item.n} / {item.title}
                  </p>
                  <h3 className="ci-h3">{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-[var(--space-6)] flex justify-center">
              <Link href="/for-providers" className="ci-btn ci-btn--primary ci-btn--large">
                For healthcare professionals
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section className="ci-editorial ci-editorial--navy" id="connect" aria-labelledby="connect-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--on-navy">Connect with Novecy</p>
              <h2 id="connect-heading" className="ci-h1">
                Start the conversation.
              </h2>
              <div className="ci-editorial__copy">
                <p>
                  For compounding enquiries, professional collaboration, or portal access, contact
                  the Novecy CP KZN team.
                </p>
              </div>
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
