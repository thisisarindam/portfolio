"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Layers,
  Mail,
  Menu,
  Shirt,
  Sparkles,
  SwatchBook,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteProfile } from "@/data/portfolio";

const navLinks = [
  { label: "Home", id: "top", href: "/#top", Icon: Home, mobileDock: true },
  { label: "Apparel", id: "apparel-graphics", href: "/#apparel-graphics", Icon: Shirt, mobileDock: true },
  { label: "Textile", id: "textile-print", href: "/#textile-print", Icon: SwatchBook, mobileDock: true },
  { label: "Dev", id: "design-development", href: "/#design-development", Icon: Layers, mobileDock: false },
  { label: "AI", id: "ai-technology", href: "/#ai-technology", Icon: Sparkles, mobileDock: true },
  { label: "About", id: "about", href: "/#about", Icon: User, mobileDock: false },
  { label: "Contact", id: "contact", href: "/#contact", Icon: Mail, mobileDock: true },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const [isOverDark, setIsOverDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const aiEl = document.getElementById("ai-technology");
      if (aiEl) {
        const rect = aiEl.getBoundingClientRect();
        // Flip menubar ink to white strictly while its center sits over the dark obsidian section
        setIsOverDark(rect.top <= 48 && rect.bottom >= 28);
      } else {
        setIsOverDark(false);
      }
      if (y < 260) {
        setActiveId("top");
      } else if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveId("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id).filter((id) => id !== "top");
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setActiveId("top");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -54% 0px", threshold: [0.05, 0.2, 0.45] }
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

  const dockLinks = navLinks.filter((item) => item.mobileDock);

  return (
    <>
      <header className={`glass-nav-wrapper ${scrolled ? "is-scrolled" : ""} ${isOverDark ? "is-over-dark" : ""}`}>
        <div className="lg-nav-shell">
          <Link
            className="lg-brand-pill"
            href="/"
            aria-label={`${siteProfile.name} home`}
            onClick={() => {
              setActiveId("top");
              setMenuOpen(false);
            }}
          >
            <span className="wordmark-mark">{siteProfile.monogram}</span>
            <span className="wordmark-name">{siteProfile.name}</span>
          </Link>

          {/* Iconic Liquid Glass Capsule Tab Bar with Sliding Prismatic Droplet */}
          <nav className="lg-capsule-nav" aria-label="Main navigation">
            {navLinks.map((item) => {
              const Icon = item.Icon;
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`lg-tab ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActiveId(item.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="liquidDropletDesktop"
                      className="lg-droplet"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                        mass: 0.72,
                      }}
                    />
                  )}
                  <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} className="lg-tab-icon" />
                  <span className="lg-tab-label">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="header-right">
            <a
              className="lg-connect-pill"
              href={`mailto:${siteProfile.email}?subject=Apparel%20Design%20Portfolio%20Enquiry`}
            >
              Connect
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav lg-pane"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {navLinks.map((item) => {
                const Icon = item.Icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMenuOpen(false);
                    }}
                  >
                    <Icon size={16} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <a
                className="mobile-nav-email"
                href={`mailto:${siteProfile.email}?subject=Apparel%20Design%20Portfolio%20Enquiry`}
              >
                {siteProfile.email}
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Bottom Floating Liquid Glass Tab Capsule (just like the reference video!) */}
      <nav className={`lg-mobile-dock ${isOverDark ? "is-over-dark" : ""}`} aria-label="Quick navigation">
        {dockLinks.map((item) => {
          const Icon = item.Icon;
          const isActive = activeId === item.id;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`lg-mobile-tab ${isActive ? "is-active" : ""}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="liquidDropletMobile"
                  className="lg-droplet"
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 26,
                    mass: 0.72,
                  }}
                />
              )}
              <Icon size={19} strokeWidth={isActive ? 2.2 : 1.75} className="lg-tab-icon" />
              <span className="lg-tab-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
