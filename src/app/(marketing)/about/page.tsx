import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PanelGrid } from "@/components/marketing/panel-grid";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
};

const qualityItems = [
  {
    n: "01",
    title: "Registered facility",
    body: "SAPC & NDoH-registered and licenced facility.",
  },
  {
    n: "02",
    title: "Approved suppliers",
    body: "Raw materials sourced from SAHPRA-approved, cGWP-licensed suppliers.",
  },
  {
    n: "03",
    title: "Pharmacopeial grade",
    body: "Pharmacopeial-grade ingredients supported by certificates of analysis.",
  },
  {
    n: "04",
    title: "Cleanroom infrastructure",
    body: "Validated ISO-classified environments and certified cleanroom infrastructure.",
  },
  {
    n: "05",
    title: "Pharmacist-led QA",
    body: "Pharmacist-led quality assurance and quality control processes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Reveal>
        <section className="ci-editorial ci-editorial--intro" id="about-intro" aria-labelledby="about-intro-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">About us</p>
              {/* Global page openers use SectionHeading display = --h1, not hero --display */}
              <h1 id="about-intro-heading" className="ci-h1">
                Led by experience.
                <br />
                Built for modern practice.
              </h1>
              <div className="ci-editorial__copy">
                <p>
                  Novecy CP KZN is guided by an experienced pharmacist with a longstanding presence
                  in the industry, bringing trusted insight, professional credibility and a strong
                  understanding of modern pharmaceutical practice.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delayMs={20}>
        <div className="ci-story-band">
          <Image
            src="/about-story-band.png"
            alt="Organized compounding pharmacy storage at Novecy CP KZN"
            fill
            priority
            quality={100}
            unoptimized
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-editorial ci-editorial--soft" id="our-story" aria-labelledby="our-story-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--accent">Our story</p>
              <h2 id="our-story-heading" className="ci-h1">
                Supported by the wider Novecy network.
              </h2>
              <div className="ci-editorial__copy">
                <p>
                  The branch reflects a quality-led approach to compounding designed to support
                  healthcare professionals with confidence — connected to the wider Novecy network
                  while serving practices across KwaZulu-Natal.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        {/* White page + grey cards — invert of Global soft/white Our Values */}
        <section className="ci-panels" id="quality" aria-labelledby="quality-heading">
          <div className="ci-container">
            <div className="ci-panels__header">
              <p className="ci-eyebrow ci-eyebrow--accent">Quality &amp; compliance</p>
              <h2 id="quality-heading" className="ci-h1">
                Professional oversight at every level.
              </h2>
              <p className="ci-lede" style={{ textAlign: "center" }}>
                Novecy CP KZN operates within a quality-controlled compounding environment shaped by
                recognised professional standards, regulatory alignment and careful pharmacy
                oversight.
              </p>
            </div>
            <PanelGrid className="ci-panels__grid ci-panels__grid--five" equalize="last">
              {qualityItems.map((item) => (
                <article key={item.n} className="ci-panel-card">
                  <p className="ci-panel-card__meta">
                    {item.n} / {item.title}
                  </p>
                  <h3 className="ci-h3">{item.title}</h3>
                  <p className="ci-panel-card__body">{item.body}</p>
                </article>
              ))}
            </PanelGrid>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={70}>
        {/* Soft grey editorial band — Global statement density, not a thin strip */}
        <section
          className="ci-editorial ci-editorial--statement ci-editorial--soft"
          aria-labelledby="quality-statement"
        >
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack ci-editorial__stack--statement">
              <p id="quality-statement" className="ci-statement">
                This commitment to quality and governance underpins every formulation prepared
                through the pharmacy.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={80}>
        <section className="ci-editorial ci-editorial--navy" id="connect" aria-labelledby="about-connect-heading">
          <div className="ci-container ci-editorial__inner ci-editorial__inner--center">
            <div className="ci-editorial__stack">
              <p className="ci-eyebrow ci-eyebrow--on-navy">Connect with Novecy</p>
              <h2 id="about-connect-heading" className="ci-h1">
                Get in touch with our team of experts.
              </h2>
              <div className="ci-editorial__actions">
                <Link href="/contact" className="ci-btn ci-btn--white ci-btn--large">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
