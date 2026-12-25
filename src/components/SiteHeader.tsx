"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteProfile } from "@/data/portfolio";

const navLinks = [
  { num: "01", label: "Apparel", href: "/#apparel-graphics" },
  { num: "02", label: "Textile", href: "/#textile-print" },
  { num: "03", label: "Development", href: "/#design-development" },
  { num: "05", label: "AI & Tech", href: "/#ai-technology" },
  { num: "06", label: "About", href: "/#about" },
  { num: "07", label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header-bar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-header">
        <Link
          className="wordmark"
          href="/"
          aria-label={`${siteProfile.name} home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark-mark">{siteProfile.monogram}</span>
          <span>{siteProfile.name.toUpperCase()}</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <a
            className="header-cta"
            href={`mailto:${siteProfile.email}?subject=Apparel%20Design%20Portfolio%20Enquiry`}
          >
            Connect <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="section-shell mobile-nav-inner">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-num">{item.num}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            <a
              className="mobile-nav-email"
              href={`mailto:${siteProfile.email}?subject=Apparel%20Design%20Portfolio%20Enquiry`}
            >
              {siteProfile.email} ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
