"use client";

import Link from "next/link";
import { useState } from "react";

import { siteNavItems } from "@/data/navigation";

import { ThemeToggle } from "./ThemeToggle";

type SiteHeaderProps = {
  isHome?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
};

function resolveHref(isHome: boolean, sectionId?: string, href?: string) {
  if (isHome && sectionId) {
    return `#${sectionId}`;
  }

  if (!isHome && href) {
    return href;
  }

  if (sectionId) {
    return `/#${sectionId}`;
  }

  return href ?? "/";
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export function SiteHeader({
  isHome = false,
  ctaHref = "/tutorial",
  ctaLabel = "Mulai Belajar",
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="topBar">
      <div className="topBarInner">
        <Link className="navBrand" href="/" onClick={closeMenu}>
          MERONA
        </Link>

        <nav className="desktopNav" aria-label="Navigasi utama">
          <ul className="navLinks">
            {siteNavItems.map((item) => (
              <li key={item.label}>
                <Link href={resolveHref(isHome, item.sectionId, item.href)}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="topBarActions">
          <Link className="navCta" href={ctaHref}>
            {ctaLabel}
          </Link>
          <ThemeToggle />
          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="menuToggle"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <div className={`mobileMenu${menuOpen ? " mobileMenuOpen" : ""}`} id="mobile-navigation">
        <ul className="mobileNavLinks">
          {siteNavItems.map((item) => (
            <li key={item.label}>
              <Link href={resolveHref(isHome, item.sectionId, item.href)} onClick={closeMenu}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobileMenuActions">
          <Link className="btn btnPrimary" href={ctaHref} onClick={closeMenu}>
            {ctaLabel}
          </Link>
          <Link className="btn btnOutline" href={resolveHref(isHome, "contact")} onClick={closeMenu}>
            Hubungi Kami
          </Link>
        </div>
      </div>
    </header>
  );
}
