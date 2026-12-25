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
  educationList,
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
    <div id="top" className="page-shell">
      <SiteHeader />

      <main id="main-content">
        {/* ── HOME / APPLE GLASS HERO ────────────────────────────────── */}
        <InteractiveHero />

        {/* Frosted Chapter Quick-Jump Strip */}
        <div className="section-shell">
          <div className="glass-surface chapter-dock" aria-label="Jump to section">
            <a href="#apparel-graphics">
              <span>01</span> Apparel Graphics
            </a>
            <a href="#textile-print">
              <span>02</span> Textile &amp; Print
            </a>
            <a href="#design-development">
              <span>03</span> Design Development
            </a>
            <a href="#ai-technology">
              <span>05</span> AI &amp; Tech
            </a>
            <a href="#about">
              <span>06</span> About
            </a>
          </div>
        </div>

        {/* ── 01. APPAREL GRAPHICS ───────────────────────────────────── */}
        <ApparelSpreadChapter
          section={apparelSection}
          studies={getStudiesByDiscipline("apparel-graphics")}
        />

        {/* ── 02. TEXTILE & PRINT DESIGN ─────────────────────────────── */}
        <TextileSwatchChapter
          section={textileSection}
          studies={getStudiesByDiscipline("textile-print")}
        />

        {/* ── 03. DESIGN DEVELOPMENT ─────────────────────────────────── */}
        <DevelopmentDossierChapter
          section={developmentSection}
          studies={getStudiesByDiscipline("design-development")}
        />

        {/* ── 04. DESIGN PROCESS ─────────────────────────────────────── */}
        <section id="approach" className="glass-section">
          <div className="section-shell">
            <MotionReveal className="chapter-head">
              <div>
                <p className="eyebrow">04 / DESIGN PROCESS</p>
                <h2>
                  Creative direction.{" "}
                  <span className="heading-muted">Production clarity.</span>
                </h2>
              </div>
              <p className="section-intro">
                Every garment graphic is built with ink behaviour, fabric ground,
                placement proportion and vendor handoff in mind.
              </p>
            </MotionReveal>

            <div className="process-glass-grid">
              <MotionReveal delay={0.04} className="glass-surface process-glass-card">
                <span className="process-badge">01</span>
                <h3>Brief, garment &amp; placement</h3>
                <p>
                  Clarify the product category, target wearer, silhouette, fabric
                  base and placement zone before drawing the first path.
                </p>
              </MotionReveal>
              <MotionReveal delay={0.09} className="glass-surface process-glass-card">
                <span className="process-badge">02</span>
                <h3>Vector artwork &amp; colourways</h3>
                <p>
                  Develop crisp scalable graphics, seamless repeats and balanced
                  colourways tested across light and dark grounds.
                </p>
              </MotionReveal>
              <MotionReveal delay={0.14} className="glass-surface process-glass-card">
                <span className="process-badge">03</span>
                <h3>CAD mockups &amp; separation</h3>
                <p>
                  Prepare accurate CAD placement sheets, spot-colour separations
                  and clean production files ready for print houses.
                </p>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* ── 05. AI & TECHNOLOGY (Obsidian Glass Band) ──────────────── */}
        <AiIndexSection />

        {/* ── 06. ABOUT, EXPERIENCE, EDUCATION & SKILLS ──────────────── */}
        <section id="about" className="glass-section">
          <div className="section-shell">
            <div className="glass-surface about-glass-panel">
              <MotionReveal className="about-portrait-col">
                <p className="eyebrow">06 / ABOUT</p>
                <div className="portrait-glass-frame">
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
                <div className="language-pills" aria-label="Languages spoken">
                  <span className="language-label">LANGUAGES</span>
                  <div>
                    {siteProfile.languages.map((lang) => (
                      <span key={lang} className="lang-pill">{lang}</span>
                    ))}
                  </div>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.06} className="about-copy-col">
                <h2>
                  Apparel is the core.{" "}
                  <span className="heading-muted">Curiosity expands it.</span>
                </h2>
                <p className="about-lead">{siteProfile.summary}</p>

                <div className="experience-glass-list">
                  {experienceList.map((exp) => (
                    <div className="experience-glass-row" key={exp.company}>
                      <span className="exp-pill">{exp.period}</span>
                      <div>
                        <strong>{exp.company}</strong>
                        <small>{exp.role}</small>
                        <ul className="exp-highlights">
                          {exp.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>

            {/* Education Glass Panel */}
            <MotionReveal className="glass-surface education-glass-panel">
              <div className="education-head">
                <p className="eyebrow">EDUCATION</p>
                <h3>Academic &amp; design foundation</h3>
              </div>
              <div className="education-list">
                {educationList.map((edu) => (
                  <div className="education-row" key={`${edu.year}-${edu.qualification}`}>
                    <span className="edu-year">{edu.year}</span>
                    <div>
                      <strong>{edu.qualification}</strong>
                      <small>{edu.institution}</small>
                    </div>
                  </div>
                ))}
              </div>
            </MotionReveal>

            {/* Skills & Expertise Glass Grid (4 groups matching CV) */}
            <div className="toolkit-glass-grid toolkit-four" aria-label="Skills and expertise">
              {skillGroups.map((group) => (
                <MotionReveal key={group.number} className="glass-surface toolkit-glass-card">
                  <span className="toolkit-num">{group.number}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── 07. CONTACT ────────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  );
}
