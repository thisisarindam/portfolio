"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import DemoPlate from "@/components/artwork/DemoPlate";
import { portfolioStudies, siteProfile } from "@/data/portfolio";

export default function InteractiveHero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const leftFloatY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const rightFloatY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const featuredStudy = portfolioStudies[0];
  const textileSample = portfolioStudies[3];

  return (
    <section ref={sectionRef} className="apple-hero section-shell" aria-label="Introduction">
      <motion.div
        className="hero-top-copy"
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="glass-status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{siteProfile.location} · {siteProfile.availability}</span>
        </div>

        <h1 className="apple-display">
          Apparel design,
          <br />
          <span className="apple-display-soft">refined for production.</span>
        </h1>

        <p className="apple-hero-lead">
          I&apos;m <strong>{siteProfile.name}</strong> — an apparel graphic designer
          with over four years of experience across menswear graphics, textile
          prints, CAD mockups and spot-colour separation, complemented by
          practical AI-assisted workflow tools.
        </p>

        <div className="hero-cta-row">
          <Link className="btn-primary" href="/#apparel-graphics">
            <span>Explore selected work</span>
            <ArrowDownRight size={16} strokeWidth={1.8} />
          </Link>
          <Link className="btn-glass" href="/#about">
            <span>About Arindam</span>
            <ArrowRight size={15} strokeWidth={1.8} />
          </Link>
        </div>

        <div className="hero-spec-pills" aria-label="Key capabilities">
          <span>4+ years experience</span>
          <span>CorelDRAW · Illustrator · Photoshop</span>
          <span>Vector &amp; print-ready</span>
        </div>
      </motion.div>

      {/* Luminous Floating Liquid-Glass Showcase Stage with subtle refracting print washes underneath */}
      <div className="hero-glass-stage">
        <div className="hero-refract-underlay" aria-hidden="true">
          <span className="refract-band band-coral" />
          <span className="refract-band band-blue" />
          <span className="refract-band band-sage" />
        </div>

        <motion.div
          className="hero-glass-window"
          style={prefersReducedMotion ? undefined : { scale: stageScale, y: stageY }}
        >
          <div className="glass-window-chrome">
            <div className="chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="chrome-title">Folio Preview · 01 — 09 Studies</span>
            <span className="chrome-badge">DEMO</span>
          </div>

          <Link
            href={`/work/${featuredStudy.slug}`}
            className="hero-window-body"
          >
            <DemoPlate
              kind="placement-chest"
              swatches={featuredStudy.swatches}
              stamp="COVER STUDY · 01"
              footnote="DEMO PLACEHOLDER — REPLACE WITH YOUR ARTWORK"
              imageSrc={featuredStudy.coverImageSrc}
              imageAlt={featuredStudy.coverImageAlt ?? featuredStudy.title}
            />
          </Link>
        </motion.div>

        {/* Translucent floating liquid-glass textile chip */}
        <motion.div
          className="floating-glass-card float-left"
          style={prefersReducedMotion ? undefined : { y: leftFloatY }}
        >
          <Link href={`/work/${textileSample.slug}`} className="floating-card-inner">
            <span className="floating-label">TEXTILE DIRECTION</span>
            <div className="floating-swatches" aria-hidden="true">
              <span className="tile-botanical" />
              <span className="tile-earth" />
              <span className="tile-geo" />
            </div>
            <small>Seamless repeats &amp; colourways</small>
          </Link>
        </motion.div>

        {/* Translucent floating liquid-glass production chip */}
        <motion.div
          className="floating-glass-card float-right"
          style={prefersReducedMotion ? undefined : { y: rightFloatY }}
        >
          <Link href="/#design-development" className="floating-card-inner">
            <span className="floating-label">PRODUCTION READY</span>
            <strong>CAD · Spot Separation</strong>
            <small>Press-checked vector handoff</small>
          </Link>
        </motion.div>
      </div>

      <p className="hero-disclaimer">
        All visual panels shown here are clearly labelled demonstration
        placeholders until curated original artwork is added.
      </p>
    </section>
  );
}
