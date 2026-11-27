import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Services",
};

const dosageForms = [
  { n: "01", name: "Capsules", src: "/capsule-icon.png", alt: "Capsules icon" },
  { n: "02", name: "Oral liquids", src: "/flavored-syrup.png", alt: "Oral liquids icon" },
  { n: "03", name: "Topical preparations", src: "/cream.png", alt: "Topical preparations icon" },
  {
    n: "04",
    name: "Implants & transdermal preparations",
    src: "/patch.png",
    alt: "Implants and transdermal preparations icon",
  },
  {
    n: "05",
    name: "Sterile & non-sterile injectables",
    src: "/syringe.png",
    alt: "Sterile and non-sterile injectables icon",
  },
  {
    n: "06",
    name: "Sublingual, buccal & rectal dosage forms",
    src: "/lips.png",
    alt: "Sublingual, buccal and rectal dosage forms icon",
  },
] as const;

const applications = [
  { n: "01", title: "Hormone optimisation" },
  { n: "02", title: "Dermatology" },
  { n: "03", title: "Nutritional therapy" },
  { n: "04", title: "Integrative & functional medicine" },
  { n: "05", title: "Pain management" },
  { n: "06", title: "Weight management" },
];

export default function ServicesPage() {
  return (
    <>
      <Reveal>
        <section className="ci-editorial ci-editorial--intro" id="services-intro" aria-labelledby="services-intro-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Services</p>
              <h1 id="services-intro-heading" className="ci-h1">
                A broad scope of compounding services.
              </h1>
              <div className="ci-editorial__copy">
                <p>
                  Novecy CP KZN supports healthcare professionals across a wide range of compounded
                  dosage forms and treatment applications.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delayMs={20}>
        <section className="ci-image-text ci-image-text--soft" aria-labelledby="services-scope-heading">
          <div className="ci-container ci-image-text__grid ci-image-text__grid--reverse">
            <div className="ci-image-text__copy">
              <p className="ci-eyebrow ci-eyebrow--accent">Compounding</p>
              <h2 id="services-scope-heading" className="ci-h1">
                Formulations for clinical need.
              </h2>
              <div className="ci-image-text__body">
                <p>
                  From capsules and oral liquids to sterile injectables and transdermal
                  preparations, our compounding scope is built to support prescribed,
                  patient-specific care.
                </p>
              </div>
              <Link href="/contact" className="ci-btn ci-btn--primary ci-btn--large">
                Enquire about a formulation
              </Link>
            </div>
            <div className="ci-image-text__media">
              <Image
                src="/servicesimage.png"
                alt="Novecy compounding services"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-panels" aria-labelledby="dosage-heading">
          <div className="ci-container">
            <div className="ci-panels__header">
              <p className="ci-eyebrow ci-eyebrow--accent">Dosage forms</p>
              <h2 id="dosage-heading" className="ci-h2">
                Dosage forms include
              </h2>
            </div>
            <div className="ci-panels__grid ci-panels__grid--3">
              {dosageForms.map((item) => (
                <article key={item.n} className="ci-panel-card" style={{ background: "var(--novecy-white)" }}>
                  <p className="ci-panel-card__meta">{item.n}</p>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                  <h3 className="ci-h3">{item.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        <section className="ci-panels ci-panels--soft" aria-labelledby="applications-heading">
          <div className="ci-container">
            <div className="ci-panels__header">
              <p className="ci-eyebrow ci-eyebrow--accent">Applications</p>
              <h2 id="applications-heading" className="ci-h2">
                Areas of application may include
              </h2>
            </div>
            <div className="ci-panels__grid ci-panels__grid--3">
              {applications.map((item) => (
                <article key={item.n} className="ci-panel-card">
                  <p className="ci-panel-card__meta">{item.n}</p>
                  <h3 className="ci-h3">{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section className="ci-editorial ci-editorial--navy" aria-labelledby="services-connect-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--on-navy">Connect with Novecy</p>
              <h2 id="services-connect-heading" className="ci-h1">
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
