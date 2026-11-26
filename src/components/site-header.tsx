"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";

/** Primary nav — CTA sits outside the list (Global pattern). */
const primaryNav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/for-providers", label: "Healthcare professionals" },
  { href: "/apply", label: "Apply for access" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.navOpen = open ? "true" : "false";
    return () => {
      delete document.body.dataset.navOpen;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="ci-header">
      <div className="ci-container ci-header__inner">
        <BrandWordmark priority />

        <nav className="ci-header__desktop" aria-label="Primary">
          <ul className="ci-header__list">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="ci-header__link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="ci-header__link">
                Contact
              </Link>
            </li>
          </ul>
          <Link href="/auth/login" className="ci-btn ci-btn--header">
            Professional access
          </Link>
        </nav>

        <div className="ci-header__mobile-tools">
          <Link href="/auth/login" className="ci-btn ci-btn--header">
            Access
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[color:var(--color-border)] text-[color:var(--novecy-navy)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="ci-header__mobile-panel" aria-label="Mobile primary">
          <ul>
            {[...primaryNav, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
