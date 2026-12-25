export const siteProfile = {
  name: "Arindam Maity",
  monogram: "AM",
  role: "Apparel Graphic Designer",
  secondaryRole: "AI Integration & Automation",
  tagline: "Garment Graphics · Textile Prints · Vector Artwork · AI-Assisted Tools",
  summary:
    "Apparel graphic designer with 4+ years of experience creating vector-based garment graphics, textile prints, illustrations and production-ready artwork for menswear and wider apparel categories. Skilled in CorelDRAW, Adobe Illustrator and Photoshop, CAD mockups, spot-colour separation and print preparation. Also uses AI coding assistants to develop practical tools for fashion competitor research and workflow improvement.",
  location: "Kolkata, West Bengal, India",
  availability: "Open to apparel design opportunities",
  phone: "+91 8013154154",
  phoneHref: "tel:+918013154154",
  email: "maityarindam1010@gmail.com",
  linkedin: "https://www.linkedin.com/in/arindammaitydesigner/",
  github: "https://github.com/thisisarindam",
  languages: ["Bengali", "English", "Hindi"],
  resumePath: "/Arindam_Maity_CV_2027.pdf",
  resumeFileName: "Arindam_Maity_CV_2027.pdf",
  resumeLabel: "Download Resume (PDF)",
  isResumePlaceholder: false,
};

export type DisciplineId =
  | "apparel-graphics"
  | "textile-print"
  | "design-development";

export type DemoPlateKind =
  | "placement-chest"
  | "editorial-back"
  | "emblem-labels"
  | "repeat-botanical"
  | "colourway-study"
  | "repeat-geometric"
  | "cad-spec-flat"
  | "spot-separation"
  | "production-pack"
  | "studio-mockup"
  | "detail-crop"
  | "palette-sheet";

export interface StudyPlate {
  id: string;
  label: string;
  caption: string;
  kind: DemoPlateKind;
  aspect: "wide" | "tall" | "square";
  /**
   * TO REPLACE A PLACEHOLDER WITH YOUR OWN ARTWORK:
   * 1. Place your image inside public/artwork/ (e.g. public/artwork/my-tee-front.jpg)
   * 2. Uncomment or set imageSrc: "/artwork/my-tee-front.jpg"
   * 3. Update imageAlt and set isPlaceholder to false on the project or plate.
   */
  imageSrc?: string;
  imageAlt?: string;
  swatches?: { name: string; hex: string }[];
}

export interface PortfolioStudy {
  slug: string;
  number: string;
  discipline: DisciplineId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  isPlaceholder: boolean;
  coverKind: DemoPlateKind;
  /** Optional real image path in /public/artwork/... to replace the cover demo plate */
  coverImageSrc?: string;
  coverImageAlt?: string;
  swatches: { name: string; hex: string }[];
  tags: string[];
  objective: string;
  category: string;
  contribution: string;
  development: string;
  software: string[];
  production: string;
  plates: StudyPlate[];
}

export interface DisciplineSection {
  id: DisciplineId;
  index: string;
  eyebrow: string;
  headingLead: string;
  headingEm: string;
  intro: string;
  note: string;
}

export const disciplineSections: DisciplineSection[] = [
  {
    id: "apparel-graphics",
    index: "01",
    eyebrow: "01 / APPAREL GRAPHICS",
    headingLead: "Garment graphics &",
    headingEm: "placement artwork.",
    intro:
      "Chest placements, back graphics, vector illustrations and trim/label systems built to sit naturally on the silhouette — never floating on a flat artboard.",
    note: "Demo layout slots below illustrate presentation structure. Replace each plate with approved menswear and apparel graphics.",
  },
  {
    id: "textile-print",
    index: "02",
    eyebrow: "02 / TEXTILE & PRINT DESIGN",
    headingLead: "Repeat patterns &",
    headingEm: "surface colourways.",
    intro:
      "All-over prints, motif families and balanced seasonal colourways developed with repeat flow, garment scale and fabric weight in mind.",
    note: "These surface studies are graphic demonstrations created for layout preview only and do not represent past employer prints.",
  },
  {
    id: "design-development",
    index: "03",
    eyebrow: "03 / DESIGN DEVELOPMENT",
    headingLead: "CAD mockups &",
    headingEm: "production prep.",
    intro:
      "Technical garment flats, scaled placement sheets, spot-colour separations and organised artwork handoff files prepared for print houses and vendors.",
    note: "Specification sheets shown here are illustrative templates designed to showcase how finished development packs will be presented.",
  },
];

export const portfolioStudies: PortfolioStudy[] = [
  // ── 01. APPAREL GRAPHICS ────────────────────────────────────────────────
  {
    slug: "placement-chest-graphic-study",
    number: "01",
    discipline: "apparel-graphics",
    categoryLabel: "APPAREL GRAPHICS · PLACEMENT",
    title: "Chest placement graphic layout",
    subtitle: "Structured vector artwork tailored for knitwear proportion.",
    summary:
      "Template study showing how a finished chest graphic, typography hierarchy and garment colour pairing are presented together.",
    isPlaceholder: true,
    coverKind: "placement-chest",
    swatches: [
      { name: "Forest Ink", hex: "#1f2e26" },
      { name: "Sage Moss", hex: "#4b6556" },
      { name: "Terracotta", hex: "#b56f52" },
      { name: "Raw Ecru", hex: "#e9e2d4" },
    ],
    tags: ["Placement Graphic", "Vector Artwork", "Menswear"],
    objective:
      "Placeholder brief — describe the garment category, season, target customer and visual mood behind your chosen placement graphic.",
    category: "Apparel Graphics — Chest Placement & Vector Illustration",
    contribution:
      "Concept exploration, vector illustration, typography lockup, proportion testing on garment flat and final print-ready file preparation.",
    development:
      "Document how the composition moves from rough sketch to clean vector paths, checking line weight, negative space and readability across fabric colours.",
    software: ["CorelDRAW", "Adobe Illustrator", "Adobe Photoshop"],
    production:
      "Specify print method (e.g., water-based screen print, plastisol or discharge), recommended chest width, distance from collar seam and spot-colour count.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · ORIGINAL ARTWORK",
        caption: "Dedicated space for your isolated vector graphic on neutral ground.",
        kind: "placement-chest",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · GARMENT MOCKUP",
        caption: "Place a flat-lay or CAD garment mockup to show real chest proportion.",
        kind: "studio-mockup",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · COLOURWAY OPTIONS",
        caption: "Display alternate base-garment and ink pairings for the same graphic.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · PRINT SPEC SHEET",
        caption: "Attach dimensions, collar-drop placement and spot-colour notes.",
        kind: "cad-spec-flat",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "menswear-back-print-study",
    number: "02",
    discipline: "apparel-graphics",
    categoryLabel: "APPAREL GRAPHICS · ILLUSTRATION",
    title: "Oversized back-print composition",
    subtitle: "Layered botanical & typographic graphic storytelling.",
    summary:
      "Demonstration frame for large-format back prints, combining line-art illustration, editorial typography and ink-coverage balance.",
    isPlaceholder: true,
    coverKind: "editorial-back",
    swatches: [
      { name: "Charcoal Pine", hex: "#28352e" },
      { name: "Clay Rust", hex: "#a86147" },
      { name: "Warm Sand", hex: "#d6cab6" },
      { name: "Parchment", hex: "#f2ede3" },
    ],
    tags: ["Back Print", "Illustration", "Typography"],
    objective:
      "Placeholder brief — outline the theme, silhouette (relaxed/oversized tee or sweatshirt) and commercial positioning for your back-print project.",
    category: "Apparel Graphics — Large-Format Back Print",
    contribution:
      "Original visual direction, hand-refined vector drawing, typographic hierarchy, front-to-back balance and artwork clean-up for production.",
    development:
      "Show thumbnail layout variations, contrast checks on dark vs. light jersey grounds and refinement of halftone or distressed textures if used.",
    software: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW"],
    production:
      "Note maximum screen frame size, soft-hand ink feel considerations for heavy ink coverage and front pocket/left-chest companion placement.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · BACK-PRINT ARTWORK",
        caption: "Full-scale presentation slot for your primary back illustration.",
        kind: "editorial-back",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · LINE & TEXTURE DETAIL",
        caption: "Close-up crop showing crisp vector paths, hatching or grain finish.",
        kind: "detail-crop",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · GARMENT APPLICATION",
        caption: "Swap in your approved rear-view CAD mockup or studio garment photo.",
        kind: "studio-mockup",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · SEPARATION PREVIEW",
        caption: "Optional slot showing how colours break into print screens.",
        kind: "spot-separation",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "vector-emblem-label-system",
    number: "03",
    discipline: "apparel-graphics",
    categoryLabel: "APPAREL GRAPHICS · TRIMS & MARKS",
    title: "Vector emblems & garment marks",
    subtitle: "Cohesive badge, neck-print and woven-label hierarchy.",
    summary:
      "Layout placeholder for small-scale garment branding: crest marks, heat-transfer neck prints, hem tabs and hangtag graphics.",
    isPlaceholder: true,
    coverKind: "emblem-labels",
    swatches: [
      { name: "Deep Olive", hex: "#3c4b3f" },
      { name: "Muted Ochre", hex: "#b88a55" },
      { name: "Linen Ground", hex: "#dfd5c3" },
      { name: "Carbon Ink", hex: "#1d2420" },
    ],
    tags: ["Vector Marks", "Neck Prints", "Trim Graphics"],
    objective:
      "Placeholder brief — explain how a collection's secondary graphics, badges and inner neck details reinforce cohesive garment identity.",
    category: "Apparel Graphics — Vector Marks & Garment Trims",
    contribution:
      "Badge geometry, monoline iconography, inner neck-label typography, scale testing at small print sizes and production vector outlining.",
    development:
      "Include minimum-size legibility checks, stroke-weight compensation for embroidery vs. screen print and consistent corner/spacing systems.",
    software: ["CorelDRAW", "Adobe Illustrator"],
    production:
      "Detail stitch-friendly curve minimums for woven/embroidered badges, tagless heat-transfer ink notes and trim placement measurements.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · MARK FAMILY",
        caption: "Grid presentation for badges, crests and companion icons.",
        kind: "emblem-labels",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · DETAIL STUDY",
        caption: "Close view of stroke consistency and micro-typography spacing.",
        kind: "detail-crop",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · COLOUR PALETTE",
        caption: "Primary and tonal thread/ink pairings across fabric stories.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · APPLICATION GUIDE",
        caption: "Add garment placement notes for neck, sleeve or hem applications.",
        kind: "production-pack",
        aspect: "wide",
      },
    ],
  },

  // ── 02. TEXTILE & PRINT DESIGN ──────────────────────────────────────────
  {
    slug: "half-drop-botanical-repeat",
    number: "04",
    discipline: "textile-print",
    categoryLabel: "TEXTILE & PRINT · ALL-OVER REPEAT",
    title: "Organic motif repeat direction",
    subtitle: "Balanced half-drop rhythm engineered for seamless yardage.",
    summary:
      "Placeholder swatch board demonstrating repeat tile logic, negative-space flow and multi-scale application for woven or knit garments.",
    isPlaceholder: true,
    coverKind: "repeat-botanical",
    swatches: [
      { name: "Eucalyptus", hex: "#405b4d" },
      { name: "Terracotta Rose", hex: "#c48469" },
      { name: "Warm Cream", hex: "#ece5d8" },
      { name: "Deep Slate", hex: "#283932" },
    ],
    tags: ["All-Over Print", "Repeat Pattern", "Surface Graphic"],
    objective:
      "Placeholder brief — describe the fabric type (poplin, viscose, single jersey, etc.), end-use garment and desired movement of the repeat.",
    category: "Textile & Print Design — Seamless Repeat Pattern",
    contribution:
      "Motif drawing, repeat tile construction, seam testing across multiple yardage repeats and base-to-accent colour balance.",
    development:
      "Present the isolated hero motif, the stepped repeat tile showing edge continuity and a zoomed-out yardage view to check unwanted striping.",
    software: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW"],
    production:
      "Record repeat dimensions in centimetres/inches, drop type (straight, half-drop or brick), rotary screen count or digital sublimation specs.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · YARDAGE REPEAT VIEW",
        caption: "Full swatch tile showing how the seamless pattern breathes at scale.",
        kind: "repeat-botanical",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · MOTIF & DETAIL CROP",
        caption: "Highlight hand-drawn edge quality and balanced spacing.",
        kind: "detail-crop",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · COLOUR STORY",
        caption: "Show ground and motif colour balance ready for fabric dyeing.",
        kind: "colourway-study",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · GARMENT PREVIEW",
        caption: "Swap in a shirt or resort-wear CAD filled with your actual print.",
        kind: "studio-mockup",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "seasonal-colourway-development",
    number: "05",
    discipline: "textile-print",
    categoryLabel: "TEXTILE & PRINT · COLOURWAYS",
    title: "Multi-colourway print story",
    subtitle: "Adapting one artwork architecture across seasonal palettes.",
    summary:
      "Exhibition plate showing how a single textile concept translates into light, earthy and dark colourways while preserving contrast.",
    isPlaceholder: true,
    coverKind: "colourway-study",
    swatches: [
      { name: "Ochre Earth", hex: "#b88a55" },
      { name: "Brick Clay", hex: "#a85d44" },
      { name: "Sage Leaf", hex: "#5b7464" },
      { name: "Oatmeal", hex: "#e4dccd" },
    ],
    tags: ["Colourways", "Print Development", "Palette System"],
    objective:
      "Placeholder brief — explain the seasonal colour direction and how alternate colourways broaden commercial range without adding screens.",
    category: "Textile & Print Design — Colourway Development",
    contribution:
      "Palette curation, foreground/background value checks, indexed colour swaps and visual presentation boards for buyer or design review.",
    development:
      "Document value contrast tests between dark, mid-tone and light grounds so every colourway retains clarity from a distance and up close.",
    software: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW"],
    production:
      "Note screen-reusability across colourways, physical strike-off reference notes and lighting conditions used for colour sign-off.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · COLOURWAY MATRIX",
        caption: "Side-by-side comparison slot for 3 to 4 approved colourways.",
        kind: "colourway-study",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · SWATCH CHIPS",
        caption: "Document your actual dye, fabric or Pantone TCX/TPG references here.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · REPEAT SCALE",
        caption: "Verify pattern density across dark and light ground grounds.",
        kind: "repeat-geometric",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · LINEUP APPLICATION",
        caption: "Place side-by-side garment flats showing the colourway range.",
        kind: "studio-mockup",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "geometric-surface-print-study",
    number: "06",
    discipline: "textile-print",
    categoryLabel: "TEXTILE & PRINT · SURFACE GRAPHIC",
    title: "Structured geometric repeat",
    subtitle: "Minimal woven-inspired rhythm for contemporary menswear.",
    summary:
      "Demonstration board built for clean linear stripes, modular motifs and tonal micro-prints suitable for shirting and casual layers.",
    isPlaceholder: true,
    coverKind: "repeat-geometric",
    swatches: [
      { name: "Deep Forest", hex: "#203028" },
      { name: "Stone Taupe", hex: "#8e8474" },
      { name: "Sienna", hex: "#9d5b42" },
      { name: "Ivory Paper", hex: "#efeae0" },
    ],
    tags: ["Geometric Print", "Shirting", "Vector Repeat"],
    objective:
      "Placeholder brief — define the visual restraint, stripe/grid cadence and garment category targeted by your geometric surface pattern.",
    category: "Textile & Print Design — Geometric Surface Print",
    contribution:
      "Mathematical grid layout, vector motif construction, tonal density testing and micro-scale legibility checks on woven textures.",
    development:
      "Walk through spacing ratios, line-weight softening for print bleed and how the print pairs with plain trims, buttons and pockets.",
    software: ["Adobe Illustrator", "CorelDRAW"],
    production:
      "Specify minimum crisp line width for target fabric weave, selvedge alignment notes and pocket-matching tolerances if required.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · GEOMETRIC SWATCH",
        caption: "Full-width placeholder for your seamless geometric repeat artwork.",
        kind: "repeat-geometric",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · LINE-WEIGHT DETAIL",
        caption: "Close view illustrating clean spacing and tonal contrast.",
        kind: "detail-crop",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · COLOUR PALETTE",
        caption: "Muted earth-toned colour story built for shirting or overshirts.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · APPLICATION NOTE",
        caption: "Include collar, cuff and pocket alignment mockups when available.",
        kind: "cad-spec-flat",
        aspect: "wide",
      },
    ],
  },

  // ── 03. DESIGN DEVELOPMENT ──────────────────────────────────────────────
  {
    slug: "garment-cad-placement-sheet",
    number: "07",
    discipline: "design-development",
    categoryLabel: "DESIGN DEVELOPMENT · CAD MOCKUP",
    title: "Garment CAD & placement flat",
    subtitle: "Clear front/back technical flats with scaled graphic callouts.",
    summary:
      "Technical layout placeholder demonstrating silhouette line drawing, stitch lines, artwork coordinates and review annotations.",
    isPlaceholder: true,
    coverKind: "cad-spec-flat",
    swatches: [
      { name: "Blueprint Pine", hex: "#2d4237" },
      { name: "Callout Clay", hex: "#b56f52" },
      { name: "Drafting Grey", hex: "#768077" },
      { name: "Vellum Sheet", hex: "#ece7dc" },
    ],
    tags: ["CAD Mockups", "Technical Flats", "Placement Guide"],
    objective:
      "Placeholder brief — describe how the CAD flat aligns designers, merchandisers and print vendors before sampling begins.",
    category: "Design Development — Technical CAD & Placement Specification",
    contribution:
      "Garment flat drawing, construction stitch detailing, true-scale artwork placement, dimension callouts and clear vendor revision notes.",
    development:
      "Outline garment proportion accuracy, seam clearances so prints avoid side seams unintentionally and front/back visual reference consistency.",
    software: ["CorelDRAW", "Adobe Illustrator"],
    production:
      "Reference measurement points (from HPS/collar seam/centre front), grading notes for larger sizes and base fabric colour references.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · TECHNICAL CAD FLAT",
        caption: "Front and back line drawing slot with placement callout lines.",
        kind: "cad-spec-flat",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · GARMENT CONTEXT",
        caption: "Show final visualised mockup alongside the technical drawing.",
        kind: "studio-mockup",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · DETAIL CALLOUT",
        caption: "Zoom in on neck rib, sleeve hem or seam-edge clearance notes.",
        kind: "detail-crop",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · PRODUCTION CHECKLIST",
        caption: "Summary frame for artwork revision dates and file handoff details.",
        kind: "production-pack",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "spot-colour-separation-sheet",
    number: "08",
    discipline: "design-development",
    categoryLabel: "DESIGN DEVELOPMENT · SEPARATION",
    title: "Spot-colour separation study",
    subtitle: "Breaking finished artwork into crisp, press-ready ink layers.",
    summary:
      "Illustrative channel breakdown showing how multi-colour apparel graphics separate cleanly into registration-checked screen layers.",
    isPlaceholder: true,
    coverKind: "spot-separation",
    swatches: [
      { name: "Screen 01 · Base", hex: "#283931" },
      { name: "Screen 02 · Mid", hex: "#506c5b" },
      { name: "Screen 03 · Accent", hex: "#b56f52" },
      { name: "Screen 04 · Highlight", hex: "#e5dac8" },
    ],
    tags: ["Spot-Colour Separation", "Screen Print", "Print Ready"],
    objective:
      "Placeholder brief — note the target print count, base garment shade and why disciplined colour separation improves sharpness and cost.",
    category: "Design Development — Spot-Colour Separation",
    contribution:
      "Colour reduction, underbase planning, trapping/choke awareness, individual channel export and registration-mark setup.",
    development:
      "Demonstrate side-by-side comparison of the composite artwork and each separated ink film so hiring managers see true production fluency.",
    software: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW"],
    production:
      "Specify underbase white requirements on dark fabrics, screen print sequence, ink opacity notes and halftone LPI guidance where applicable.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · CHANNEL BREAKDOWN",
        caption: "Four-plate demonstration showing separate ink layers and registration marks.",
        kind: "spot-separation",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · COMPOSITE ARTWORK",
        caption: "Insert your final combined graphic next to the separated films.",
        kind: "placement-chest",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · INK ORDER SWATCHES",
        caption: "List actual spot-ink references and print flash sequence.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · REGISTRATION & SPEC",
        caption: "Upload a snapshot of your actual separated file output.",
        kind: "production-pack",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "production-artwork-pack",
    number: "09",
    discipline: "design-development",
    categoryLabel: "DESIGN DEVELOPMENT · HANDOFF",
    title: "Production artwork spec pack",
    subtitle: "Organised vendor handoff from approved sample to bulk print.",
    summary:
      "Template frame illustrating clean folder naming, outlined fonts, scale proofs, wash-care notes and final quality-check checklists.",
    isPlaceholder: true,
    coverKind: "production-pack",
    swatches: [
      { name: "Ink Charcoal", hex: "#1d2822" },
      { name: "Archive Sage", hex: "#5a7062" },
      { name: "Rust Tab", hex: "#b56f52" },
      { name: "Kraft Cream", hex: "#e7e0d2" },
    ],
    tags: ["Production Files", "Handoff Sheet", "Artwork QA"],
    objective:
      "Placeholder brief — summarise how structured artwork packs reduce back-and-forth errors between design studios and factory printers.",
    category: "Design Development — Production File Preparation",
    contribution:
      "Layer organisation, font outlining, embedded/linked asset checks, dimension verification and readable spec-sheet formatting.",
    development:
      "Present an anonymised version of a real artwork handoff sheet (no confidential buyer codes, prices or internal factory details).",
    software: ["CorelDRAW", "Adobe Illustrator", "Adobe Photoshop"],
    production:
      "Include exported file types (CDR, AI, PDF, high-DPI PSD), artwork scale lock, colour profile notes and strike-off approval sign-off area.",
    plates: [
      {
        id: "plate-a",
        label: "PLATE A · HANDOFF SHEET OVERVIEW",
        caption: "Structured demonstration layout for print-ready artwork documentation.",
        kind: "production-pack",
        aspect: "wide",
      },
      {
        id: "plate-b",
        label: "PLATE B · GARMENT FLAT CHECK",
        caption: "Pair your technical drawing with exact print dimensions.",
        kind: "cad-spec-flat",
        aspect: "square",
      },
      {
        id: "plate-c",
        label: "PLATE C · INK & FABRIC NOTES",
        caption: "List fabric colour, print finish and Pantone swatch targets.",
        kind: "palette-sheet",
        aspect: "square",
      },
      {
        id: "plate-d",
        label: "PLATE D · SEPARATION REFERENCE",
        caption: "Optional slot for final separated film thumbnail check.",
        kind: "spot-separation",
        aspect: "wide",
      },
    ],
  },
];

export interface AiPrototype {
  number: string;
  title: string;
  tag: string;
  status: string;
  summary: string;
  myRole: string;
  note: string;
  githubUrl?: string;
}

export const aiPrototypes: AiPrototype[] = [
  {
    number: "01",
    title: "VM Compliance Scanner",
    tag: "VISUAL MERCHANDISING PROTOTYPE",
    status: "AI-assisted prototype",
    summary:
      "Independent AI-assisted prototype for reviewing retail visual-merchandising materials and generating structured audit checks.",
    myRole:
      "Defined visual merchandising review criteria, tested outputs against real audit scenarios and iterated on the structured checklist format using AI coding assistants.",
    note: "Presented strictly as a practical retail audit prototype rather than an enterprise software product.",
    githubUrl: "https://github.com/thisisarindam/vmppt",
  },
  {
    number: "02",
    title: "Fashion Competitor Research Tools",
    tag: "PRODUCT RESEARCH UTILITIES",
    status: "AI-assisted tools",
    summary:
      "Tools built and iterated with AI coding assistants to collect competitor product listings and organise research data for fashion design planning.",
    myRole:
      "Defined the product attributes relevant to apparel design teams, structured outputs for visual review and guided iterative improvements with AI assistants.",
    note: "Focused on supporting apparel competitor research and faster collection planning.",
    githubUrl: "https://github.com/thisisarindam/.dscraper",
  },
  {
    number: "03",
    title: "DesignTrack",
    tag: "INTERNAL WORKFLOW CONTRIBUTION",
    status: "Internal workflow contribution",
    summary:
      "An internal purchase-order and design-tracking workflow built to improve stage visibility across design and coordination tasks.",
    myRole:
      "Contributed to requirements definition, role-based workflow rules, Excel data validation needs and user testing for the internal tracker.",
    note: "No confidential employer records, PO numbers or internal data are published here.",
  },
];

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  highlights: string[];
}

export const experienceList: ExperienceItem[] = [
  {
    period: "MAY 2024 — PRESENT",
    company: "CITISTYLE (RG'S Fashions Pvt Ltd.)",
    role: "Graphic Designer (Apparel)",
    highlights: [
      "Developed garment graphics, print concepts and contemporary apparel artwork across product categories, from initial concepts to production-ready technical files.",
      "Created vector artwork, CAD mockups and print-ready files using CorelDRAW, Adobe Illustrator and Photoshop, with attention to colour separation and production requirements.",
      "Used AI coding assistants to build and iterate practical tools for collecting and organising competitor product information for fashion research and design planning.",
      "Contributed to an internal purchase-order and design-tracking workflow through requirements definition, role-based rules, Excel validation needs and user testing.",
    ],
  },
  {
    period: "AUGUST 2022 — APRIL 2024",
    company: "Outdoor Textile Company",
    role: "Graphic Designer (Menswear)",
    highlights: [
      "Developed menswear garment illustrations, graphic concepts and print artwork tailored to menswear collections.",
      "Created scalable vector graphics and production-ready textile-print artwork, including spot-colour separation and technical file preparation.",
    ],
  },
];

export interface EducationItem {
  year: string;
  qualification: string;
  institution: string;
}

export const educationList: EducationItem[] = [
  {
    year: "2022",
    qualification: "Diploma in Graphic & Web Design",
    institution: "Maya Academy of Advanced Cinematics (MAAC)",
  },
  {
    year: "2015",
    qualification: "Bachelor of Arts",
    institution: "Kishore Bharati Bhagini Nivedita College, University of Calcutta",
  },
  {
    year: "2011",
    qualification: "Higher Secondary",
    institution: "Vidyanagar MP School, WBCHSE",
  },
  {
    year: "2009",
    qualification: "Secondary",
    institution: "Vidyanagar MP School, WBBSE",
  },
];

export const skillGroups = [
  {
    number: "01",
    title: "Apparel & Textile Design",
    items: [
      "Apparel graphics & menswear graphics",
      "Garment illustrations & vector artwork",
      "Textile prints & repeat concepts",
      "CAD mockups & placement sheets",
      "Spot-colour separation & print preparation",
    ],
  },
  {
    number: "02",
    title: "Design Software",
    items: [
      "CorelDRAW",
      "Adobe Illustrator",
      "Adobe Photoshop",
    ],
  },
  {
    number: "03",
    title: "AI & Workflow Tools",
    items: [
      "Generative AI tools & prompt engineering",
      "AI-assisted application development",
      "Prototype development",
      "Workflow automation & competitor research",
    ],
  },
  {
    number: "04",
    title: "Web Foundations (Working Familiarity)",
    items: [
      "HTML & CSS",
      "JavaScript",
      "Bootstrap",
    ],
  },
];

export function getStudiesByDiscipline(discipline: DisciplineId): PortfolioStudy[] {
  return portfolioStudies.filter((item) => item.discipline === discipline);
}

export function getStudyBySlug(slug: string): PortfolioStudy | undefined {
  return portfolioStudies.find((item) => item.slug === slug);
}
