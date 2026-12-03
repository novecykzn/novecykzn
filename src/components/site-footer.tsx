import Image from "next/image";
import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";

const footerNav = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/for-providers", label: "Healthcare professionals" },
  { href: "/contact", label: "Contact us" },
  { href: "/apply", label: "Apply for access" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="ci-footer">
      <div className="ci-container ci-footer__inner">
        <div className="ci-footer__top">
          <div className="ci-footer__brand">
            <Image
              src="/brand/icon.png"
              alt=""
              width={48}
              height={48}
              unoptimized
              className="ci-footer__mark"
              aria-hidden
            />
            <BrandWordmark />
          </div>
          <nav aria-label="Footer">
            <ul className="ci-footer__list">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="ci-footer__copy">
          Practitioner-only resources, pricing and ordering access are restricted to approved
          healthcare professionals.
        </p>
        <p className="ci-footer__copy">© {year} Novecy CP KZN</p>
      </div>
    </footer>
  );
}
