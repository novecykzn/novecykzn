"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";

const navLinks = [
  {
    href: "/admin",
    label: "Applications",
    match: (path: string) => path === "/admin" || path.startsWith("/admin/applications"),
  },
  { href: "/admin/orders", label: "Orders", match: (path: string) => path.startsWith("/admin/orders") },
  { href: "/", label: "Public site", match: () => false },
];

function linkClass(active: boolean) {
  return active ? "app-header__link app-header__link--active" : "app-header__link";
}

export function AdminNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__top">
          <div className="app-header__brand">
            <BrandWordmark showTagline={false} className="origin-left scale-[0.78] sm:scale-[0.9]" />
            <span className="app-badge shrink-0">Admin</span>
          </div>

          <button
            type="button"
            className="app-header__mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="admin-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            Menu
            <span aria-hidden="true">{menuOpen ? "▲" : "▼"}</span>
          </button>

          <nav className="app-header__nav" aria-label="Admin">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.match(pathname))}>
                {link.label}
              </Link>
            ))}
            <form action="/auth/sign-out" method="post">
              <button type="submit" className="app-btn app-btn--ghost !min-h-8 !px-3 !text-xs">
                Sign out
              </button>
            </form>
          </nav>
        </div>

        {menuOpen ? (
          <nav id="admin-mobile-nav" className="app-header__mobile-nav" aria-label="Admin mobile">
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
            <form action="/auth/sign-out" method="post" className="pt-1">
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
