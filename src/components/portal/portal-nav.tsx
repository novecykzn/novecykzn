"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";

const navLinks = [
  { href: "/portal", label: "Dashboard", match: (path: string) => path === "/portal" },
  {
    href: "/portal/products",
    label: "Catalogue",
    match: (path: string) => path.startsWith("/portal/products"),
  },
  { href: "/portal/cart", label: "Cart", match: (path: string) => path.startsWith("/portal/cart") },
  {
    href: "/portal/orders",
    label: "Order history",
    match: (path: string) => path.startsWith("/portal/orders"),
  },
  {
    href: "/portal/profile",
    label: "Profile",
    match: (path: string) => path.startsWith("/portal/profile"),
  },
];

function linkClass(active: boolean) {
  return active ? "app-header__link app-header__link--active" : "app-header__link";
}

export function PortalNav({ profileLabel }: { profileLabel: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__top">
          <div className="app-header__brand">
            <BrandWordmark showTagline={false} className="origin-left scale-[0.78] sm:scale-[0.9]" />
            <div className="app-header__meta">
              <span className="app-badge">Professional portal</span>
              <p className="mt-0.5 truncate text-[10px] text-[color:var(--color-text-muted)] sm:text-xs">
                {profileLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="app-header__mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="portal-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            Menu
            <span aria-hidden="true">{menuOpen ? "▲" : "▼"}</span>
          </button>

          <nav className="app-header__nav" aria-label="Portal">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.match(pathname))}>
                {link.label}
              </Link>
            ))}
            <form action="/portal/sign-out" method="post">
              <button type="submit" className="app-btn app-btn--ghost !min-h-8 !px-3 !text-xs">
                Sign out
              </button>
            </form>
          </nav>
        </div>

        {menuOpen ? (
          <nav id="portal-mobile-nav" className="app-header__mobile-nav" aria-label="Portal mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={linkClass(link.match(pathname))}
              >
                {link.label}
              </Link>
            ))}
            <form action="/portal/sign-out" method="post" className="pt-1">
              <button type="submit" className="app-btn app-btn--ghost w-full justify-start">
                Sign out
              </button>
            </form>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
