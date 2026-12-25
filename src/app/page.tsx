import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WorkGallery from "@/components/WorkGallery";
import DemoPlate from "@/components/artwork/DemoPlate";
import MotionReveal from "@/components/MotionReveal";
import {
  aiPrototypes,
  disciplineSections,
  experienceList,
  getStudiesByDiscipline,
  portfolioStudies,
  siteProfile,
  skillGroups,
} from "@/data/portfolio";

export default function Home() {
  const apparelSection = disciplineSections[0];
  const textileSection = disciplineSections[1];
  const developmentSection = disciplineSections[2];

  const featuredHeroStudy = portfolioStudies[0];

  return (
    <div id="top">
      <SiteHeader />

      <main id="main-content">
        {/* ── HOME / HERO ───────────────────────────────────────────── */}
        <section className="hero section-shell" aria-label="Introduction">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {siteProfile.location.toUpperCase()}
              <span className="eyebrow-divider">/</span>
              {siteProfile.availability.toUpperCase()}
            </p>

            <h1>
              Design for the <em>garment.</em>
              <br />
              Built for production.
            </h1>

            <p className="hero-lead">
              I&apos;m <strong>{siteProfile.name}</strong>, an apparel graphic
              designer with over four years of experience across menswear
              graphics, textile prints, vector artwork, CAD mockups and
              production-ready preparation — with practical AI-assisted tools as
              a supporting edge.
            </p>

            <div className="hero-actions">
              <Link className="button button-dark" href="/#apparel-graphics">
                <span>Explore selected studies</span>
                <ArrowDown size={15} strokeWidth={1.8} />
              </Link>
              <Link className="text-link" href="/#about">
                <span>Background &amp; experience</span>
                <ArrowUpRight size={13} strokeWidth={1.8} />
              </Link>
            </div>

            <div className="hero-meta">
              <span>4+ YEARS IN APPAREL DESIGN</span>
              <span>CORELDRAW · ILLUSTRATOR · PHOTOSHOP</span>
              <span>VECTOR &amp; PRINT READY</span>
            </div>
          </div>

          <MotionReveal className="hero-visual-wrap" y={22}>
            <div className="hero-editorial-frame">
              <div className="visual-topline">
                <span>PORTFOLIO FOLIO / DEMO EDITION</span>
                <span>01 — 09 STUDIES</span>
              </div>

              <div className="hero-plate-stack">
                <DemoPlate
                  kind="placement-chest"
                  swatches={featuredHeroStudy.swatches}
                  stamp="FRONT STUDY · 01"
                  footnote="LAYOUT PLACEHOLDER — REPLACE WITH YOUR ARTWORK"
                />
                <div className="hero-swatch-strip">
                  <span className="hero-swatch-label">TEXTILE &amp; COLOUR DIRECTION</span>
                  <div className="hero-swatch-tiles">
                    <span className="tile-botanical" />
                    <span className="tile-earth" />
                    <span className="tile-geo" />
                  </div>
                </div>
              </div>

              <div className="visual-bottomline">
                <span>APPAREL · TEXTILE · SEPARATION</span>
                <span>DEMO PLACEHOLDER</span>
              </div>
            </div>

            <p className="visual-disclaimer">
              All artwork panels on this preview are clearly labelled demo
              placeholders until final curated portfolio work is added.
            </p>
          </MotionReveal>
        </section>

        {/* Quiet discipline ribbon */}
        <div className="discipline-strip" aria-label="Core apparel disciplines">
          <span>APPAREL GRAPHICS</span>
          <b aria-hidden="true">·</b>
          <span>MENSWEAR DESIGN</span>
          <b aria-hidden="true">·</b>
          <span>TEXTILE &amp; REPEAT PRINTS</span>
          <b aria-hidden="true">·</b>
          <span>CAD MOCKUPS</span>
          <b aria-hidden="true">·</b>
          <span>SPOT-COLOUR SEPARATION</span>
          <b aria-hidden="true">·</b>
          <span>AI WORKFLOW SUPPORT</span>
        </div>

        {/* Portfolio Preview Notice */}
        <div className="section-shell intro-catalog-bar">
          <div className="catalog-summary">
            <span className="catalog-label">CURATED STRUCTURE</span>
            <p>
              Three core apparel chapters showcasing <strong>9 demonstration layouts</strong>.
              Select any study to inspect the full brief, multi-plate sheet and
              production considerations.
            </p>
          </div>
          <div className="catalog-jumps" aria-label="Jump to section">
            <a href="#apparel-graphics">01 Apparel</a>
            <a href="#textile-print">02 Textile</a>
            <a href="#design-development">03 Development</a>
            <a href="#ai-technology">05 AI &amp; Tech</a>
          </div>
        </div>

        {/* ── 01. APPAREL GRAPHICS ──────────────────────────────────── */}
        <WorkGallery
          section={apparelSection}
          studies={getStudiesByDiscipline("apparel-graphics")}
          surface="paper"
          layoutVariant="featured"
        />

        {/* ── 02. TEXTILE & PRINT DESIGN ────────────────────────────── */}
        <WorkGallery
          section={textileSection}
          studies={getStudiesByDiscipline("textile-print")}
          surface="warm"
          layoutVariant="grid"
        />

        {/* ── 03. DESIGN DEVELOPMENT ────────────────────────────────── */}
        <WorkGallery
          section={developmentSection}
          studies={getStudiesByDiscipline("design-development")}
          surface="paper"
          layoutVariant="technical"
        />

        {/* ── 04. DESIGN APPROACH ───────────────────────────────────── */}
        <section id="approach" className="approach-section">
          <div className="section-shell approach-inner">
            <MotionReveal className="approach-heading">
              <p className="eyebrow">04 / DESIGN PROCESS</p>
              <h2>
                Creative direction.
                <br />
                <em>Production clarity.</em>
              </h2>
              <p className="approach-intro">
                Good garment graphics balance visual appeal with how ink,
                thread, fabric ground and print screens behave once the artwork
                leaves the studio.
              </p>
            </MotionReveal>

            <div className="approach-steps">
              <MotionReveal delay={0.05}>
                <article>
                  <span>01</span>
                  <div>
                    <h3>Brief, garment &amp; placement</h3>
                    <p>
                      Clarify the category, target wearer, silhouette, fabric
                      ground and intended print location before drawing the
                      first path.
                    </p>
                  </div>
                </article>
              </MotionReveal>
              <MotionReveal delay={0.1}>
                <article>
                  <span>02</span>
                  <div>
                    <h3>Vector artwork &amp; colourways</h3>
                    <p>
                      Build clean scalable graphics, seamless repeats and
                      seasonal colourway options that maintain contrast across
                      light and dark bases.
                    </p>
                  </div>
                </article>
              </MotionReveal>
              <MotionReveal delay={0.15}>
                <article>
                  <span>03</span>
                  <div>
                    <h3>CAD mockups &amp; colour separation</h3>
                    <p>
                      Prepare accurate CAD placement sheets, spot-colour
                      separations and well-organised artwork packs ready for
                      sampling and bulk print.
                    </p>
                  </div>
                </article>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* ── 05. AI & TECHNOLOGY (SECONDARY) ───────────────────────── */}
        <section id="ai-technology" className="ai-section section-shell">
          <div className="ai-header-grid">
            <MotionReveal>
              <p className="eyebrow">05 / AI &amp; TECHNOLOGY — SUPPORTING CAPABILITY</p>
              <h2>
                Practical tools that
                <br />
                support <em>studio work.</em>
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.08} className="ai-copy">
              <p>
                Alongside my primary career in apparel graphic design, I use AI
                coding assistants to prototype practical tools for fashion
                research, visual audits and workflow tracking. My strength is
                understanding the real apparel problem, shaping requirements,
                testing outputs and iterating for everyday usefulness.
              </p>
              <p className="ai-clarifier">
                Transparency note: These are AI-assisted prototypes and workflow
                experiments — I am an apparel designer using modern tools, not a
                software engineer presenting enterprise products.
              </p>
            </MotionReveal>
          </div>

          <div className="ai-grid">
            {aiPrototypes.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.05} className="ai-card">
                <div className="ai-card-top">
                  <span className="ai-num">{item.number}</span>
                  <span className="ai-status">{item.status}</span>
                </div>
                <p className="ai-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p className="ai-summary">{item.summary}</p>
                <div className="ai-role">
                  <span>MY CONTRIBUTION</span>
                  <p>{item.myRole}</p>
                </div>
                <p className="ai-note">{item.note}</p>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* ── 06. ABOUT ─────────────────────────────────────────────── */}
        <section id="about" className="about-section">
          <div className="section-shell about-grid">
            <MotionReveal className="about-left">
              <p className="eyebrow">06 / ABOUT</p>
              <h2>
                Apparel is the core.
                <br />
                <em>Curiosity expands it.</em>
              </h2>

              <div className="portrait-placeholder">
                <div className="portrait-frame">
                  <span className="portrait-monogram">{siteProfile.monogram}</span>
                  <span className="portrait-caption">
                    PORTRAIT PLACEHOLDER
                    <br />
                    Replace with studio headshot
                  </span>
                </div>
                <p className="portrait-meta">
                  {siteProfile.name} · {siteProfile.location}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="about-copy">
              <p className="about-lead">
                I&apos;m Arindam Maity, an apparel graphic designer based in
                Kolkata, India, with more than four years of professional
                experience across commercial apparel and menswear design.
              </p>
              <p>
                My day-to-day craft focuses on vector-based garment graphics,
                menswear placement artwork, textile prints, surface colourways,
                CAD mockups, spot-colour separation and production-ready file
                preparation in CorelDRAW, Adobe Illustrator and Adobe Photoshop.
              </p>
              <p>
                Beyond visual design, I care about how a studio operates. I
                explore AI-assisted prototyping to digitise repetitive tracking,
                structure competitor research and simplify visual review
                workflows around fashion teams.
              </p>

              <div className="experience-list">
                {experienceList.map((exp) => (
                  <div className="experience-row" key={exp.company}>
                    <span className="exp-period">{exp.period}</span>
                    <div className="exp-body">
                      <strong>{exp.company}</strong>
                      <small className="exp-role">{exp.role}</small>
                      <p>{exp.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* Expertise Summary Strip */}
        <section className="expertise-section section-shell" aria-label="Core skills and tools">
          <p className="eyebrow">SKILLS &amp; STUDIO TOOLKIT</p>
          <div className="expertise-grid">
            {skillGroups.map((group) => (
              <div key={group.number} className="expertise-col">
                <span className="expertise-num">{group.number}</span>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ── 07. CONTACT ───────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  );
}
