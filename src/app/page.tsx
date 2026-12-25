import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import InteractiveHero from "@/components/InteractiveHero";
import {
  ApparelSpreadChapter,
  DevelopmentDossierChapter,
  TextileSwatchChapter,
} from "@/components/EditorialChapters";
import AiIndexSection from "@/components/AiIndexSection";
import MotionReveal from "@/components/MotionReveal";
import {
  disciplineSections,
  experienceList,
  getStudiesByDiscipline,
  siteProfile,
  skillGroups,
} from "@/data/portfolio";

export default function Home() {
  const apparelSection = disciplineSections[0];
  const textileSection = disciplineSections[1];
  const developmentSection = disciplineSections[2];

  return (
    <div id="top">
      <SiteHeader />

      <main id="main-content">
        {/* ── HOME / MAGAZINE COVER HERO ─────────────────────────────── */}
        <InteractiveHero />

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

        {/* Quiet chapter index bar */}
        <div className="section-shell intro-catalog-bar">
          <div className="catalog-summary">
            <span className="catalog-label">INSIDE THIS FOLIO</span>
            <p>
              Three distinct apparel chapters across <strong>9 demonstration studies</strong>.
              Inspect any plate full-screen, explore colourway previews, or open
              each brief for production notes.
            </p>
          </div>
          <div className="catalog-jumps" aria-label="Jump to section">
            <a href="#apparel-graphics">01 Apparel</a>
            <a href="#textile-print">02 Textile</a>
            <a href="#design-development">03 Development</a>
            <a href="#ai-technology">05 AI &amp; Tech</a>
          </div>
        </div>

        {/* ── 01. APPAREL GRAPHICS (Lookbook Spreads) ────────────────── */}
        <ApparelSpreadChapter
          section={apparelSection}
          studies={getStudiesByDiscipline("apparel-graphics")}
        />

        {/* ── 02. TEXTILE & PRINT DESIGN (Interactive Swatch Board) ──── */}
        <TextileSwatchChapter
          section={textileSection}
          studies={getStudiesByDiscipline("textile-print")}
        />

        {/* ── 03. DESIGN DEVELOPMENT (Technical Studio Dossier) ──────── */}
        <DevelopmentDossierChapter
          section={developmentSection}
          studies={getStudiesByDiscipline("design-development")}
        />

        {/* ── 04. DESIGN PROCESS ─────────────────────────────────────── */}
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

        {/* ── 05. AI & TECHNOLOGY (Dark Heritage Index) ──────────────── */}
        <AiIndexSection />

        {/* ── 06. ABOUT ──────────────────────────────────────────────── */}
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

      {/* ── 07. CONTACT ────────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  );
}
