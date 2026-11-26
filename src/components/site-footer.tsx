import Image from "next/image";
import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/for-providers", label: "Healthcare professionals" },
  { href: "/contact", label: "Contact" },
  { href: "/apply", label: "Apply for access" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[color:var(--color-border)] bg-[color:var(--novecy-white)] pb-[calc(var(--space-8)+env(safe-area-inset-bottom,0px))] pt-[var(--space-8)]">
      <div className="ci-container grid gap-[var(--space-6)]">
        <div className="grid gap-[var(--space-5)] md:grid-cols-[1fr_auto] md:items-center">
          <div className="inline-flex items-center gap-[var(--space-4)]">
            <Image
              src="/brand/icon.png"
              alt=""
              width={48}
              height={48}
              unoptimized
              className="relative top-[-6px] h-[2.85rem] w-[2.85rem] flex-shrink-0 object-contain md:h-12 md:w-12"
              aria-hidden
            />
            <BrandWordmark />
          </div>
          <nav aria-label="Footer">
            <ul className="m-0 flex list-none flex-wrap gap-x-[var(--space-5)] gap-y-[var(--space-4)] p-0">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] text-[color:var(--novecy-navy)] no-underline hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="grid gap-2 text-[length:var(--small)] leading-[1.55] text-[color:var(--color-text-muted)] sm:grid-cols-2 lg:grid-cols-4">
          <p className="m-0">
            <a href="tel:+27824544655" className="text-[color:var(--novecy-navy)] no-underline hover:underline">
              +27 82 454 4655
            </a>
          </p>
          <p className="m-0">
            <a href="mailto:office@novecy.net" className="text-[color:var(--novecy-navy)] no-underline hover:underline">
              office@novecy.net
            </a>
          </p>
          <p className="m-0">Mon–Thu 8am–5pm · Fri 7am–3pm · Sat &amp; Sun closed</p>
          <p className="m-0">Unit 22 The Station, North Point, R102, Ballito, 4420</p>
        </div>

        <p className="m-0 max-w-[36rem] text-[length:var(--small)] leading-[1.55] text-[color:var(--color-text-muted)]">
          Practitioner-only resources, pricing and ordering access are restricted to approved
          healthcare professionals.
        </p>

        <p className="m-0 text-[length:var(--small)] text-[color:var(--color-text-muted)]">
          © {year} Novecy CP KZN
        </p>
      </div>
    </footer>
  );
}
