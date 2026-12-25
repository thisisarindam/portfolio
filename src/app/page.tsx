const email = "maityarindam1010@gmail.com";
const linkedin = "https://www.linkedin.com/in/arindammaitydesigner/";
const github = "https://github.com/thisisarindam";

function ShirtIllustration() {
  return (
    <svg viewBox="0 0 360 340" role="img" aria-label="Illustrative garment graphic layout">
      <defs>
        <pattern id="shirtPrint" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M17 2 C22 9 29 12 31 18 C24 19 20 25 17 32 C14 25 10 19 3 18 C5 12 12 9 17 2Z" fill="#d7a08a" opacity=".85" />
          <circle cx="17" cy="17" r="3" fill="#314d43" />
        </pattern>
      </defs>
      <path d="M112 56 145 37 C156 54 171 62 180 62 C189 62 204 54 215 37 L248 56 302 85 274 142 244 128 244 300 116 300 116 128 86 142 58 85Z" fill="#e8e0d4" stroke="#33473d" strokeWidth="3" />
      <path d="M145 39 C151 76 165 90 180 90 C195 90 209 76 215 39" fill="none" stroke="#33473d" strokeWidth="3" />
      <path d="M116 128 116 300 244 300 244 128 274 142 302 85 248 56 215 37 C204 54 189 62 180 62 C171 62 156 54 145 37 L112 56 58 85 86 142Z" fill="url(#shirtPrint)" opacity=".95" />
      <path d="M116 128 86 142 58 85 112 56M244 128 274 142 302 85 248 56" fill="none" stroke="#33473d" strokeWidth="3" />
      <path d="M150 117h60" stroke="#33473d" strokeWidth="2" opacity=".55" />
      <text x="180" y="157" fill="#314d43" fontSize="12" letterSpacing="3" textAnchor="middle" fontWeight="700">FIELD NOTES</text>
    </svg>
  );
}

function TechnicalIllustration() {
  return (
    <svg viewBox="0 0 500 340" role="img" aria-label="Illustrative garment technical drawing">
      <g fill="none" stroke="#345046" strokeWidth="2">
        <path d="M104 78 142 58 C153 75 168 84 181 84 C194 84 209 75 220 58 L258 78 294 104 272 148 247 134 247 274 115 274 115 134 90 148 68 104Z" />
        <path d="M142 59 C147 89 162 105 181 105 C200 105 215 89 220 59" />
        <path d="M115 134 90 148 68 104M247 134 272 148 294 104" />
        <path d="M115 274H247M181 105V274M115 134H247" strokeDasharray="5 5" opacity=".55" />
        <path d="M320 84H430M320 112H412M320 140H439M320 168H396M320 196H427M320 224H406" opacity=".55" />
        <path d="M306 70V244" strokeDasharray="3 7" opacity=".35" />
      </g>
      <g fill="#345046" fontSize="10" letterSpacing="2">
        <text x="320" y="57">FRONT VIEW</text>
        <text x="320" y="265">PLACEMENT / SCALE</text>
      </g>
      <g stroke="#bd7f65" strokeWidth="1.5" fill="none">
        <path d="M258 78H300V104" />
        <path d="M247 134H294V160" />
        <path d="M181 274V302H258" />
      </g>
    </svg>
  );
}

function ProjectPlaceholder({ kind }: { kind: "garment" | "print" | "technical" }) {
  if (kind === "garment") {
    return (
      <div className="artwork artwork-garment">
        <span className="artwork-stamp">LAYOUT STUDY · 01</span>
        <div className="garment-layout">
          <div className="swatch-stack"><i /><i /><i /><i /></div>
          <ShirtIllustration />
          <div className="artwork-side-note">PLACEMENT<br />GRAPHIC<br />DEVELOPMENT</div>
        </div>
        <span className="artwork-foot">DEMO VISUAL — REPLACE WITH YOUR ARTWORK</span>
      </div>
    );
  }

  if (kind === "print") {
    return (
      <div className="artwork artwork-print">
        <span className="artwork-stamp">SURFACE STUDY · 02</span>
        <div className="print-board">
          <div className="print-pattern pattern-one" />
          <div className="print-pattern pattern-two" />
          <div className="print-pattern pattern-three" />
        </div>
        <span className="artwork-foot">DEMO VISUAL — REPLACE WITH YOUR ARTWORK</span>
      </div>
    );
  }

  return (
    <div className="artwork artwork-technical">
      <span className="artwork-stamp">DEVELOPMENT SHEET · 03</span>
      <TechnicalIllustration />
      <span className="artwork-foot">DEMO VISUAL — REPLACE WITH YOUR ARTWORK</span>
    </div>
  );
}

const projects = [
  {
    number: "01",
    kind: "garment" as const,
    category: "APPAREL GRAPHICS",
    title: "Garment graphic development",
    description: "Vector-led graphics, garment illustrations and placement artwork designed with the final product in mind.",
    details: "Garment graphics · Vector artwork · Placement concepts",
  },
  {
    number: "02",
    kind: "print" as const,
    category: "TEXTILE & PRINT",
    title: "Textile print direction",
    description: "Print concepts, repeat patterns, colour exploration and surface graphics for apparel applications.",
    details: "Textile prints · Colourways · Surface graphics",
  },
  {
    number: "03",
    kind: "technical" as const,
    category: "DESIGN DEVELOPMENT",
    title: "Artwork & production preparation",
    description: "CAD mockups and production-ready artwork, with attention to print requirements and colour separation.",
    details: "CAD mockups · Spot-colour separation · File preparation",
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Arindam Maity home">
          <span className="wordmark-mark">AM</span>
          <span>ARINDAM MAITY</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href={`mailto:${email}?subject=Portfolio%20enquiry`}>Let&apos;s connect <span>↗</span></a>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> KOLKATA, INDIA <span className="eyebrow-divider">/</span> OPEN TO APPAREL DESIGN OPPORTUNITIES</p>
          <h1>Design for the <em>garment.</em><br />Made for the real world.</h1>
          <p className="hero-lead">
            I&apos;m an apparel graphic designer working across garment graphics, textile prints and production-ready artwork — with a practical interest in bringing AI into the design process.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <span>↓</span></a>
            <a className="text-link" href="#about">A little about me <span>↗</span></a>
          </div>
          <div className="hero-meta">
            <span>4+ YEARS IN APPAREL DESIGN</span>
            <span>VECTOR-FIRST DESIGN PRACTICE</span>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-visual">
            <div className="visual-topline"><span>DESIGN JOURNAL / 001</span><span>APPAREL · PRINT · PROCESS</span></div>
            <div className="visual-paper">
              <div className="visual-fabric fabric-a" />
              <div className="visual-fabric fabric-b" />
              <div className="visual-fabric fabric-c" />
              <div className="visual-shirt"><ShirtIllustration /></div>
              <div className="visual-caption">
                <span>FORM / SURFACE / FUNCTION</span>
                <strong>Ideas into<br /><i>wearable</i> form.</strong>
              </div>
            </div>
            <div className="visual-bottomline"><span>VISUAL DIRECTION PREVIEW</span><span>ARTWORK PLACEHOLDER</span></div>
          </div>
          <p className="visual-disclaimer">The visual studies on this demo are layout placeholders, not portfolio work.</p>
        </div>
      </section>

      <div className="discipline-strip" aria-label="Areas of practice">
        <span>APPAREL GRAPHICS</span><b>✳</b><span>TEXTILE PRINTS</span><b>✳</b><span>VECTOR ARTWORK</span><b>✳</b><span>PRINT DEVELOPMENT</span><b>✳</b><span>AI INTEGRATION</span>
      </div>

      <section id="work" className="work-section section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">01 / SELECTED WORK</p><h2>A closer look at<br /><em>the craft.</em></h2></div>
          <p className="section-intro">A curated portfolio should show more than a finished graphic. It should show the thinking, the print, the placement and the preparation behind it.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <ProjectPlaceholder kind={project.kind} />
              <div className="project-info">
                <p className="project-category">{project.number} / {project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-details">{project.details}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="portfolio-note"><span>NOTE</span><p>This is the first design demo. We&apos;ll replace each visual placeholder with your own selected artwork before publishing the finished portfolio.</p></div>
      </section>

      <section id="approach" className="approach-section">
        <div className="section-shell approach-inner">
          <div className="approach-heading"><p className="eyebrow">02 / DESIGN APPROACH</p><h2>Creative thinking.<br /><em>Production awareness.</em></h2></div>
          <div className="approach-steps">
            <article><span>01</span><div><h3>Understand the brief</h3><p>Start with the garment, audience, product category and the intended print or placement.</p></div></article>
            <article><span>02</span><div><h3>Develop the artwork</h3><p>Build clear vector graphics, illustrations, colour directions and print concepts.</p></div></article>
            <article><span>03</span><div><h3>Prepare for application</h3><p>Translate the design into CAD mockups and organised artwork files with production needs in mind.</p></div></article>
          </div>
        </div>
      </section>

      <section className="ai-section section-shell">
        <div className="ai-copy">
          <p className="eyebrow">03 / AI & TECHNOLOGY</p>
          <h2>Curious about what<br />technology can <em>make possible.</em></h2>
          <p>I use AI coding assistants to explore and build practical tools around research and workflow problems. My contribution starts with understanding the task, shaping the requirements, testing the result and refining it for usefulness.</p>
          <p className="ai-clarifier">AI-assisted prototyping is a supporting capability alongside my core apparel design practice.</p>
        </div>
        <div className="ai-capabilities">
          <div><span>01</span><h3>Research support</h3><p>Tools and experiments for gathering and organising fashion product information.</p></div>
          <div><span>02</span><h3>Visual analysis experiments</h3><p>Exploring how AI can help structure observations from visual merchandising references.</p></div>
          <div><span>03</span><h3>Workflow prototyping</h3><p>Using AI-assisted tools to turn clearly defined workflow ideas into practical prototypes.</p></div>
          <p className="ai-footnote">Selected case studies can be added after reviewing what is appropriate to share publicly.</p>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-shell about-grid">
          <div><p className="eyebrow">04 / ABOUT</p><h2>Design is the core.<br /><em>Technology is the extension.</em></h2></div>
          <div className="about-copy">
            <p className="about-lead">I&apos;m Arindam Maity, an apparel graphic designer based in Kolkata, India, with more than four years of professional experience in apparel and menswear design.</p>
            <p>My work centres on vector-based garment graphics, textile prints, illustrations, CAD mockups and production-ready artwork. I enjoy understanding how a design moves from an initial concept into a garment application.</p>
            <p>Alongside design, I explore AI-assisted development as a way to prototype useful research and workflow tools for the apparel and retail space.</p>
            <div className="experience-list">
              <div><span>2024 — PRESENT</span><strong>Citi Style · RGS Fashions Pvt Ltd.</strong><small>Apparel graphic design</small></div>
              <div><span>2022 — 2024</span><strong>Outdoor Textiles Company</strong><small>Menswear graphic design</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="expertise-section section-shell">
        <p className="eyebrow">05 / EXPERTISE</p>
        <div className="expertise-grid">
          <div><h3>Apparel & print</h3><p>Apparel graphics · Textile prints · Garment illustrations · Print development</p></div>
          <div><h3>Design production</h3><p>CorelDRAW · Adobe Illustrator · Adobe Photoshop · CAD mockups · Spot-colour separation</p></div>
          <div><h3>AI integration</h3><p>AI-assisted application development · Prompt iteration · Workflow requirements · User testing</p></div>
        </div>
      </section>

      <footer id="contact" className="contact-section">
        <div className="section-shell contact-inner">
          <div><p className="eyebrow">06 / CONTACT</p><h2>Have a role or<br />a collection in <em>mind?</em></h2></div>
          <div className="contact-details">
            <p>I&apos;m open to connecting with apparel brands, design teams and recruiters looking for a designer with an interest in practical AI integration.</p>
            <a className="contact-email" href={`mailto:${email}`}>{email} <span>↗</span></a>
            <div className="social-links"><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`mailto:${email}?subject=Resume%20request`}>Request resume ↗</a></div>
          </div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} ARINDAM MAITY</span><span>APPAREL GRAPHICS · TEXTILE PRINTS · AI INTEGRATION</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
