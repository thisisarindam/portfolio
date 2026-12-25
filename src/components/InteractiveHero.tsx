"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import DemoPlate from "@/components/artwork/DemoPlate";
import { portfolioStudies, siteProfile } from "@/data/portfolio";

export default function InteractiveHero() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Restrained editorial parallax shift between headline cover & layered folio plates
  const leadPlateY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const tearSheetY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  const featuredStudy = portfolioStudies[0];
  const textileSample = portfolioStudies[3];

  return (
    <section ref={containerRef} className="cover-hero section-shell" aria-label="Introduction">
      {/* Magazine masthead row */}
      <div className="cover-masthead">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {siteProfile.location.toUpperCase()}
          <span className="eyebrow-divider">/</span>
          {siteProfile.availability.toUpperCase()}
        </p>
        <span className="cover-issue">FOLIO · DEMO EDITION · 01–09</span>
      </div>

      {/* Oversized editorial cover headline */}
      <motion.h1
        className="cover-headline"
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        Design for the <em>garment.</em>
        <br />
        <span className="cover-headline-indent">Built for production.</span>
      </motion.h1>

      {/* Asymmetrical magazine cover spread */}
      <div className="cover-spread">
        <motion.div
          className="cover-copy-col"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-lead">
            I&apos;m <strong>{siteProfile.name}</strong>, an apparel graphic
            designer with over four years of experience across menswear
            graphics, textile prints, vector artwork, CAD mockups and
            production-ready preparation — supported by practical AI-assisted
            workflow tools.
          </p>

          <div className="hero-actions">
            <Link className="button button-dark" href="/#apparel-graphics">
              <span>Explore the folio</span>
              <ArrowDown size={15} strokeWidth={1.8} />
            </Link>
            <Link className="text-link" href="/#about">
              <span>Background &amp; experience</span>
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </Link>
          </div>

          <dl className="cover-facts">
            <div>
              <dt>EXPERIENCE</dt>
              <dd>4+ years in apparel &amp; menswear</dd>
            </div>
            <div>
              <dt>PRIMARY TOOLS</dt>
              <dd>CorelDRAW · Illustrator · Photoshop</dd>
            </div>
            <div>
              <dt>DISCIPLINES</dt>
              <dd>Graphics · Textile Print · Separation</dd>
            </div>
          </dl>
        </motion.div>

        <div className="cover-stage">
          <motion.div
            className="cover-lead-plate"
            style={prefersReducedMotion ? undefined : { y: leadPlateY }}
          >
            <Link
              href={`/work/${featuredStudy.slug}`}
              className="cover-plate-link"
              data-cursor="OPEN"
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

          <motion.div
            className="cover-tear-sheet"
            style={prefersReducedMotion ? undefined : { y: tearSheetY }}
          >
            <Link
              href={`/work/${textileSample.slug}`}
              className="tear-sheet-link"
              data-cursor="SWATCH"
            >
              <div className="tear-sheet-head">
                <span>SURFACE TEAR-SHEET</span>
                <span>04</span>
              </div>
              <div className="tear-sheet-swatch" aria-hidden="true">
                <span className="tile-botanical" />
                <span className="tile-earth" />
                <span className="tile-geo" />
              </div>
              <p>Textile repeats &amp; colourways — placeholder preview</p>
            </Link>
          </motion.div>
        </div>
      </div>

      <p className="cover-disclaimer">
        All visual studies on this preview are clearly labelled demonstration
        placeholders until curated original artwork is added.
      </p>
    </section>
  );
}
