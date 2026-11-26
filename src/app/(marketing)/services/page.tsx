import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Services",
};

const dosageForms = [
  { name: "Capsules", src: "/capsule-icon.png", alt: "Capsules icon" },
  { name: "Oral Liquids", src: "/flavored-syrup.png", alt: "Oral liquids icon" },
  { name: "Topical Preparations", src: "/cream.png", alt: "Topical preparations icon" },
  {
    name: "Implants & Transdermal Preparations",
    src: "/patch.png",
    alt: "Implants and transdermal preparations icon",
  },
  {
    name: "Sterile & Non-Sterile Injectables",
    src: "/syringe.png",
    alt: "Sterile and non-sterile injectables icon",
  },
  {
    name: "Sublingual, Buccal & Rectal Dosage Forms",
    src: "/lips.png",
    alt: "Sublingual, buccal and rectal dosage forms icon",
  },
] as const;

const applications = [
  "Hormone Optimisation",
  "Dermatology",
  "Nutritional Therapy",
  "Integrative & Functional Medicine",
  "Pain Management",
  "Weight Management",
];

export default function ServicesPage() {
  return (
    <>
      <section className="ci-panel border-b border-[color:var(--color-border)]">
        <div className="ci-container py-[var(--space-8)] text-center">
          <p className="ci-eyebrow">Novecy CP KZN</p>
          <h1 className="ci-h1">Services</h1>
        </div>
      </section>

      <Reveal>
        <section className="bg-white">
          <div className="ci-container grid items-center gap-[var(--space-6)] py-[var(--space-8)] lg:grid-cols-2 lg:gap-[var(--space-7)]">
            <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden rounded-[var(--radius-sm)] lg:max-w-none">
              <Image
                src="/servicesimage.png"
                alt="Novecy compounding services"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="max-w-[42rem]">
              <p className="ci-eyebrow">Compounding</p>
              <h2 className="ci-h1">
                A broad scope of compounding services
              </h2>
              <p className="ci-lede mt-[var(--space-5)]">
                Novecy CP KZN supports healthcare professionals across a wide range of compounded
                dosage forms and treatment applications.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={40}>
        <section className="ci-panel">
          <div className="ci-container py-[var(--space-8)]">
            <h2 className="ci-h1 text-center">Dosage forms include</h2>
            <ul className="mx-auto mt-[var(--space-7)] grid max-w-[72rem] list-none gap-x-[var(--space-6)] gap-y-[var(--space-7)] p-0 sm:grid-cols-2 lg:grid-cols-3">
              {dosageForms.map((item) => (
                <li key={item.name} className="flex flex-col items-center text-center">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                  <p className="ci-h3 mt-[var(--space-3)] max-w-[14rem]">{item.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <hr className="ci-rule" />

      <Reveal delayMs={60}>
        <section className="bg-white">
          <div className="ci-container py-[var(--space-8)]">
            <h2 className="ci-h1 text-center">Areas of application may include</h2>
            <ul className="mx-auto mt-[var(--space-6)] grid max-w-[56rem] list-none gap-[var(--space-3)] p-0 sm:grid-cols-2 lg:grid-cols-3">
              {applications.map((item, i) => (
                <li
                  key={item}
                  className="border border-[color:var(--color-border)] bg-[color:var(--novecy-white)] px-[var(--space-5)] py-[var(--space-5)] text-center"
                >
                  <span className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="ci-h3 mt-[var(--space-3)]">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>
    </>
  );
}
