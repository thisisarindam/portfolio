"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 160);
    setScrolled(latest > 60);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -90 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-all duration-500 ${
          scrolled ? "" : ""
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.32,0.72,0,1)" }}
      >
        <a
          href="#top"
          className={`glass-strong flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold tracking-tight transition-all duration-500 ${
            scrolled ? "opacity-100" : "opacity-90"
          }`}
          style={{ background: scrolled ? "rgba(12,12,14,0.7)" : "rgba(12,12,14,0.35)" }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: "#6d5efd", boxShadow: "0 0 12px rgba(109,94,253,0.9)" }}
          />
          Dev &amp; Design
        </a>

        <div className="glass-strong hidden items-center gap-1 rounded-full p-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-white/70 transition-colors duration-300 hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full px-4 py-2 text-[13px] font-medium text-white/80 transition-colors hover:text-white md:block"
        >
          Let&apos;s talk
        </a>
      </nav>
    </motion.header>
  );
}
