"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { siteProfile } from "@/data/portfolio";

const navLinks = [
  { num: "01", label: "Apparel", id: "apparel-graphics", href: "/#apparel-graphics" },
  { num: "02", label: "Textile", id: "textile-print", href: "/#textile-print" },
  { num: "03", label: "Development", id: "design-development", href: "/#design-development" },
  { num: "05", label: "AI & Tech", id: "ai-technology", href: "/#ai-technology" },
  { num: "06", label: "About", id: "about", href: "/#about" },
  { num: "07", label: "Contact", id: "contact", href: "/#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
            <Link
              key={item.href}
              href={item.href}
              className={activeId === item.id ? "is-active" : ""}
              aria-current={activeId === item.id ? "true" : undefined}
            >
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

      {/* Razor-thin reading progress hairline */}
      <motion.div
        className="reading-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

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
