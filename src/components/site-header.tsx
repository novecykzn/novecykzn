"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";

const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/for-providers", label: "Healthcare professionals" },
  { href: "/contact", label: "Contact" },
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

  return (
    <header
      className="sticky top-0 z-50 border-b border-[color:var(--color-border)]"
      style={{
        background: "color-mix(in srgb, var(--white) 92%, transparent)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="ci-container flex min-h-[var(--header-height)] items-center justify-between gap-4 py-[1.2rem] pb-4">
        <BrandWordmark showTagline={false} />

        <nav
          className="hidden flex-1 items-center justify-end gap-[clamp(1.25rem,2.5vw,2.25rem)] xl:flex"
          aria-label="Primary"
        >
          <ul className="m-0 flex list-none items-center gap-[clamp(1rem,2vw,1.75rem)] p-0">
            {nav.map((item) => (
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
          <Link href="/auth/login" className="ci-btn ci-btn--header">
            Professional access
          </Link>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Link href="/auth/login" className="ci-btn ci-btn--header text-xs sm:text-sm">
            Access
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[color:var(--color-border)] text-[color:var(--novecy-navy)]"
            aria-label="Toggle menu"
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
        <nav
          className="border-t border-[color:var(--color-border)] bg-[color:var(--novecy-white)] px-[var(--gutter)] py-4 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="m-0 space-y-1 p-0 list-none">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[color:var(--novecy-navy)] no-underline hover:bg-white"
                >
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
