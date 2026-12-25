import { useId } from "react";
import Image from "next/image";
import type { DemoPlateKind } from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";

interface Swatch {
  name: string;
  hex: string;
}

interface DemoPlateProps {
  kind: DemoPlateKind;
  swatches?: Swatch[];
  stamp?: string;
  footnote?: string;
  imageSrc?: string;
  imageAlt?: string;
  compact?: boolean;
}

function CropMarks() {
  return (
    <>
      <span className="plate-crop crop-tl" aria-hidden="true" />
      <span className="plate-crop crop-tr" aria-hidden="true" />
      <span className="plate-crop crop-bl" aria-hidden="true" />
      <span className="plate-crop crop-br" aria-hidden="true" />
    </>
  );
}

function PlacementChestArt({ swatches }: { swatches: Swatch[] }) {
  const dark = swatches[0]?.hex ?? "#1f2e26";
  const mid = swatches[1]?.hex ?? "#4b6556";
  const accent = swatches[2]?.hex ?? "#b56f52";
  const paper = swatches[3]?.hex ?? "#e9e2d4";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: chest placement garment graphic layout">
      <rect x="0" y="0" width="560" height="400" fill={paper} />
      {/* Subtle studio ruler lines */}
      <g stroke={dark} strokeOpacity="0.1" strokeWidth="1">
        <line x1="280" y1="24" x2="280" y2="376" strokeDasharray="4 6" />
        <line x1="40" y1="158" x2="520" y2="158" strokeDasharray="4 6" />
        <circle cx="280" cy="158" r="118" fill="none" />
      </g>
      {/* Tee chest frame */}
      <g>
        <path
          d="M174 52 L222 30 C238 56 260 68 280 68 C300 68 322 56 338 30 L386 52 L462 96 L422 178 L374 156 L374 374 L186 374 L186 156 L138 178 L98 96 Z"
          fill="#f6f1e7"
          stroke={dark}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M222 31 C230 76 252 94 280 94 C308 94 330 76 338 31"
          fill="none"
          stroke={dark}
          strokeWidth="2.2"
        />
        <path
          d="M186 156 L186 122 M374 156 L374 122"
          stroke={dark}
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Chest placement graphic box */}
        <rect x="218" y="138" width="124" height="142" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="3 4" />
        {/* Stylized botanical arch graphic */}
        <path d="M234 252 V190 C234 164 254 148 280 148 C306 148 326 164 326 190 V252 Z" fill={mid} />
        <circle cx="280" cy="186" r="24" fill={accent} />
        <path d="M280 252 V190 M280 228 C264 220 256 206 252 192 M280 228 C296 220 304 206 308 192 M280 242 C264 238 250 226 244 212 M280 242 C296 238 310 226 316 212" fill="none" stroke={paper} strokeWidth="2.4" strokeLinecap="round" />
        <text x="280" y="271" textAnchor="middle" fill={dark} fontSize="11" fontWeight="700" letterSpacing="3">
          BOTANICAL · 01
        </text>
      </g>
      {/* Left dimension marker */}
      <g fill={dark} fontSize="9" fontWeight="600" letterSpacing="1.6" opacity="0.65">
        <line x1="66" y1="138" x2="66" y2="280" stroke={dark} strokeOpacity="0.4" />
        <line x1="59" y1="138" x2="73" y2="138" stroke={dark} strokeOpacity="0.4" />
        <line x1="59" y1="280" x2="73" y2="280" stroke={dark} strokeOpacity="0.4" />
        <text x="66" y="302" textAnchor="middle">PLACEMENT</text>
        <text x="66" y="314" textAnchor="middle">ZONE</text>
      </g>
      {/* Right ink chip stack */}
      <g transform="translate(466, 200)">
        {swatches.slice(0, 4).map((sw, idx) => (
          <g key={sw.name} transform={`translate(0, ${idx * 34})`}>
            <rect width="54" height="26" fill={sw.hex} stroke={dark} strokeOpacity="0.2" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function EditorialBackArt({ swatches }: { swatches: Swatch[] }) {
  const dark = swatches[0]?.hex ?? "#28352e";
  const accent = swatches[1]?.hex ?? "#a86147";
  const sand = swatches[2]?.hex ?? "#d6cab6";
  const paper = swatches[3]?.hex ?? "#f2ede3";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: oversized back-print composition">
      <rect width="560" height="400" fill={dark} />
      {/* Paper poster frame sitting inside dark garment ground */}
      <rect x="116" y="42" width="328" height="316" fill={paper} />
      <rect x="132" y="58" width="296" height="284" fill="none" stroke={dark} strokeWidth="1.2" />
      <text x="280" y="96" textAnchor="middle" fill={dark} fontFamily="Georgia, serif" fontSize="29" letterSpacing="4">
        FIELD STUDY
      </text>
      <line x1="176" y1="112" x2="384" y2="112" stroke={accent} strokeWidth="1.8" />
      <g transform="translate(280, 210)">
        <circle cx="0" cy="0" r="76" fill={sand} />
        <path d="M-76 18 Q-36 -30 0 -10 T76 -20 L76 76 L-76 76 Z" fill={accent} opacity="0.88" />
        <path d="M-76 34 Q-30 2 10 24 T76 10 L76 76 L-76 76 Z" fill={dark} />
        <circle cx="24" cy="-32" r="15" fill={paper} />
        <g stroke={dark} strokeOpacity="0.18" strokeWidth="1">
          <line x1="-88" y1="0" x2="88" y2="0" />
          <line x1="0" y1="-88" x2="0" y2="88" />
        </g>
      </g>
      <text x="280" y="318" textAnchor="middle" fill={dark} fontSize="10" fontWeight="700" letterSpacing="3.4">
        BACK PRINT · STUDY 02
      </text>
      <g stroke={paper} strokeOpacity="0.28" strokeWidth="1">
        <line x1="78" y1="42" x2="78" y2="358" />
        <line x1="482" y1="42" x2="482" y2="358" />
      </g>
    </svg>
  );
}

function EmblemLabelsArt({ swatches }: { swatches: Swatch[] }) {
  const olive = swatches[0]?.hex ?? "#3c4b3f";
  const ochre = swatches[1]?.hex ?? "#b88a55";
  const linen = swatches[2]?.hex ?? "#dfd5c3";
  const ink = swatches[3]?.hex ?? "#1d2420";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: vector emblems and woven label family">
      <rect width="560" height="400" fill={linen} />
      {/* Card 1: Circular emblem */}
      <g transform="translate(115, 118)">
        <rect x="-72" y="-66" width="144" height="148" fill="#f5f0e6" stroke={ink} strokeOpacity="0.16" />
        <circle cx="0" cy="2" r="46" fill="none" stroke={ink} strokeWidth="2.2" />
        <circle cx="0" cy="2" r="39" fill="none" stroke={ochre} strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M0 -24 L14 2 L0 28 L-14 2 Z" fill={olive} />
        <circle cx="0" cy="2" r="5" fill="#f5f0e6" />
        <text x="0" y="66" textAnchor="middle" fill={ink} fontSize="8" fontWeight="700" letterSpacing="2">CHEST CREST</text>
      </g>
      {/* Card 2: Woven neck label */}
      <g transform="translate(280, 118)">
        <rect x="-72" y="-66" width="144" height="148" fill={olive} />
        <rect x="-56" y="-22" width="112" height="48" fill="#f5f0e6" />
        <rect x="-50" y="-16" width="100" height="36" fill="none" stroke={olive} strokeWidth="1.2" />
        <text x="0" y="0" textAnchor="middle" fill={ink} fontFamily="Georgia, serif" fontSize="13" letterSpacing="1.6">EDITION</text>
        <text x="0" y="13" textAnchor="middle" fill={ochre} fontSize="7" fontWeight="700" letterSpacing="2.6">STANDARD FIT</text>
        <text x="0" y="66" textAnchor="middle" fill="#f5f0e6" fontSize="8" fontWeight="700" letterSpacing="2">NECK LABEL</text>
      </g>
      {/* Card 3: Shield mark */}
      <g transform="translate(445, 118)">
        <rect x="-72" y="-66" width="144" height="148" fill="#f5f0e6" stroke={ink} strokeOpacity="0.16" />
        <path d="M-30 -32 H30 V6 C30 28 0 42 0 42 C0 42 -30 28 -30 6 Z" fill={ink} />
        <path d="M-16 -14 H16 M-16 0 H16 M-10 14 H10" stroke={ochre} strokeWidth="3" strokeLinecap="round" />
        <text x="0" y="66" textAnchor="middle" fill={ink} fontSize="8" fontWeight="700" letterSpacing="2">HEM BADGE</text>
      </g>
      {/* Bottom hangtag strip */}
      <g transform="translate(43, 224)">
        <rect width="474" height="118" fill="#f5f0e6" stroke={ink} strokeOpacity="0.16" />
        <circle cx="48" cy="59" r="24" fill={ochre} />
        <circle cx="48" cy="59" r="9" fill="#f5f0e6" />
        <line x1="100" y1="26" x2="100" y2="92" stroke={ink} strokeOpacity="0.16" />
        <text x="128" y="48" fill={ink} fontFamily="Georgia, serif" fontSize="22" letterSpacing="2">GARMENT MARK SYSTEM</text>
        <text x="128" y="70" fill={olive} fontSize="9.5" fontWeight="700" letterSpacing="2.4">VECTOR OUTLINES · MINIMUM-SIZE LEGIBILITY · TRIM SPECS</text>
        <line x1="128" y1="84" x2="430" y2="84" stroke={ochre} strokeWidth="1.5" strokeDasharray="6 5" />
      </g>
    </svg>
  );
}

function RepeatBotanicalArt({ swatches }: { swatches: Swatch[] }) {
  const patternId = useId();
  const green = swatches[0]?.hex ?? "#405b4d";
  const rose = swatches[1]?.hex ?? "#c48469";
  const cream = swatches[2]?.hex ?? "#ece5d8";
  const slate = swatches[3]?.hex ?? "#283932";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: half-drop organic textile repeat swatch">
      <defs>
        <pattern id={patternId} width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill={cream} />
          {/* Primary motif */}
          <path d="M48 16 C60 28 60 48 48 60 C36 48 36 28 48 16 Z" fill={green} />
          <circle cx="48" cy="36" r="6" fill={cream} />
          {/* Half-drop offset accents */}
          <path d="M0 64 C12 72 16 86 6 96 C-4 86 -4 72 0 64 Z" fill={rose} />
          <path d="M96 64 C108 72 112 86 102 96 C92 86 92 72 96 64 Z" fill={rose} />
          <circle cx="14" cy="22" r="9" fill={rose} />
          <circle cx="82" cy="74" r="9" fill={slate} />
          <circle cx="18" cy="80" r="3" fill={green} />
          <circle cx="78" cy="18" r="3" fill={slate} />
        </pattern>
      </defs>
      <rect width="560" height="400" fill={`url(#${patternId})`} />
      {/* Repeat tile bounding box demonstration */}
      <g transform="translate(232, 152)">
        <rect width="96" height="96" fill="none" stroke={slate} strokeWidth="2" strokeDasharray="6 4" />
        <rect x="0" y="-18" width="96" height="16" fill={slate} />
        <text x="48" y="-7" textAnchor="middle" fill={cream} fontSize="7.5" fontWeight="700" letterSpacing="1.6">
          1× REPEAT TILE
        </text>
      </g>
    </svg>
  );
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}

function ColourwayStudyArt({ swatches }: { swatches: Swatch[] }) {
  const c1 = swatches[3]?.hex ?? "#e4dccd";
  const c2 = swatches[2]?.hex ?? "#5b7464";
  const c3 = swatches[1]?.hex ?? "#a85d44";
  const c4 = swatches[0]?.hex ?? "#26332c";

  const rawBands = [
    { bg: c1, dot: c3, label: "CW · 01" },
    { bg: c2, dot: c4, label: "CW · 02" },
    { bg: c3, dot: c4, label: "CW · 03" },
    { bg: c4, dot: c3, label: "CW · 04" },
  ];

  const bands = rawBands.map((b) => ({
    ...b,
    fg: isLightHex(b.bg) ? "#1d2822" : "#f3efe6",
    pillBg: isLightHex(b.bg) ? "rgba(29,40,34,0.08)" : "rgba(255,255,255,0.14)",
  }));

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: four-column colourway print matrix">
      {bands.map((band, i) => (
        <g key={band.label} transform={`translate(${i * 140}, 0)`}>
          <rect width="140" height="400" fill={band.bg} />
          {[70, 175, 280].map((y) => (
            <g key={y} transform={`translate(70, ${y})`}>
              <path d="M0 -34 L28 0 L0 34 L-28 0 Z" fill={band.fg} opacity="0.92" />
              <circle cx="0" cy="0" r="10" fill={band.dot} />
            </g>
          ))}
          <rect x="24" y="338" width="92" height="24" fill={band.pillBg} stroke={band.fg} strokeOpacity="0.48" />
          <text x="70" y="354" textAnchor="middle" fill={band.fg} fontSize="9" fontWeight="700" letterSpacing="2">
            {band.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RepeatGeometricArt({ swatches }: { swatches: Swatch[] }) {
  const patternId = useId();
  const forest = swatches[0]?.hex ?? "#203028";
  const taupe = swatches[1]?.hex ?? "#8e8474";
  const sienna = swatches[2]?.hex ?? "#9d5b42";
  const ivory = swatches[3]?.hex ?? "#efeae0";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: structured geometric woven-inspired print repeat">
      <defs>
        <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
          <rect width="72" height="72" fill={ivory} />
          <rect x="0" y="0" width="36" height="36" fill={forest} opacity="0.1" />
          <rect x="36" y="36" width="36" height="36" fill={forest} opacity="0.1" />
          <path d="M18 0 V72 M54 0 V72" stroke={taupe} strokeWidth="1" opacity="0.45" />
          <path d="M0 18 H72 M0 54 H72" stroke={taupe} strokeWidth="1" opacity="0.45" />
          <rect x="12" y="12" width="12" height="12" fill={forest} />
          <rect x="48" y="48" width="12" height="12" fill={sienna} />
          <circle cx="54" cy="18" r="4" fill={forest} />
          <circle cx="18" cy="54" r="4" fill={sienna} />
        </pattern>
      </defs>
      <rect width="560" height="400" fill={`url(#${patternId})`} />
      {/* Layered swatch card */}
      <g transform="translate(340, 210)">
        <rect width="176" height="132" fill={ivory} stroke={forest} strokeWidth="1.5" />
        <rect x="16" y="16" width="144" height="46" fill={forest} />
        <rect x="16" y="70" width="68" height="22" fill={sienna} />
        <rect x="92" y="70" width="68" height="22" fill={taupe} />
        <text x="16" y="114" fill={forest} fontSize="8.5" fontWeight="700" letterSpacing="2">
          GRID / SHIRTING SCALE
        </text>
      </g>
    </svg>
  );
}

function CadSpecFlatArt({ swatches }: { swatches: Swatch[] }) {
  const pine = swatches[0]?.hex ?? "#2d4237";
  const clay = swatches[1]?.hex ?? "#b56f52";
  const grey = swatches[2]?.hex ?? "#768077";
  const vellum = swatches[3]?.hex ?? "#ece7dc";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: technical garment CAD flat with placement callouts">
      <rect width="560" height="400" fill={vellum} />
      {/* Drafting border */}
      <rect x="24" y="24" width="512" height="352" fill="none" stroke={pine} strokeOpacity="0.2" strokeWidth="1" />
      {/* Front flat */}
      <g transform="translate(46, 72)" fill="none" stroke={pine} strokeWidth="2">
        <path d="M58 26 L92 10 C102 24 114 31 124 31 C134 31 146 24 156 10 L190 26 L232 54 L208 102 180 90 180 242 68 242 68 90 40 102 16 54 Z" fill="#f7f3eb" />
        <path d="M92 11 C96 39 109 50 124 50 C139 50 152 39 156 11" />
        <line x1="68" y1="230" x2="180" y2="230" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
        <line x1="124" y1="50" x2="124" y2="242" strokeDasharray="4 5" strokeWidth="1" opacity="0.45" />
        {/* Chest placement box */}
        <rect x="92" y="88" width="64" height="72" stroke={clay} strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="124" y="268" textAnchor="middle" fill={pine} fontSize="9" fontWeight="700" letterSpacing="2" stroke="none">FRONT FLAT</text>
      </g>
      {/* Back flat */}
      <g transform="translate(292, 72)" fill="none" stroke={pine} strokeWidth="2">
        <path d="M58 26 L92 10 C102 18 114 22 124 22 C134 22 146 18 156 10 L190 26 L232 54 L208 102 180 90 180 242 68 242 68 90 40 102 16 54 Z" fill="#f7f3eb" />
        <path d="M92 11 C100 26 112 31 124 31 C136 31 148 26 156 11" />
        <rect x="84" y="76" width="80" height="106" stroke={clay} strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="68" y1="230" x2="180" y2="230" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
        <text x="124" y="268" textAnchor="middle" fill={pine} fontSize="9" fontWeight="700" letterSpacing="2" stroke="none">BACK FLAT</text>
      </g>
      {/* Callout notes */}
      <g stroke={clay} strokeWidth="1.2" fill="none">
        <path d="M202 178 H250" />
        <circle cx="250" cy="178" r="2.5" fill={clay} />
        <path d="M376 168 H326" />
        <circle cx="326" cy="168" r="2.5" fill={clay} />
      </g>
      <text x="280" y="182" textAnchor="middle" fill={grey} fontSize="7.5" fontWeight="700" letterSpacing="1.5">SCALE</text>
    </svg>
  );
}

function SpotSeparationArt({ swatches }: { swatches: Swatch[] }) {
  const s1 = swatches[0]?.hex ?? "#283931";
  const s2 = swatches[1]?.hex ?? "#506c5b";
  const s3 = swatches[2]?.hex ?? "#b56f52";
  const s4 = swatches[3]?.hex ?? "#e5dac8";

  const films = [
    { label: "01 · BASE", color: s1, shape: "base" },
    { label: "02 · MIDTONE", color: s2, shape: "mid" },
    { label: "03 · ACCENT", color: s3, shape: "accent" },
    { label: "04 · HIGHLIGHT", color: s4, shape: "high" },
  ];

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: four-channel spot-colour separation breakdown">
      <rect width="560" height="400" fill="#ebe5d9" />
      {films.map((film, idx) => (
        <g key={film.label} transform={`translate(${26 + idx * 130}, 56)`}>
          <rect width="116" height="248" fill="#f7f4ee" stroke="#1d2822" strokeOpacity="0.22" strokeWidth="1" />
          {/* Registration crosshairs */}
          <g stroke="#1d2822" strokeOpacity="0.45" strokeWidth="1">
            <circle cx="58" cy="24" r="6" fill="none" />
            <line x1="48" y1="24" x2="68" y2="24" />
            <line x1="58" y1="14" x2="58" y2="34" />
            <circle cx="58" cy="224" r="6" fill="none" />
            <line x1="48" y1="224" x2="68" y2="224" />
            <line x1="58" y1="214" x2="58" y2="234" />
          </g>
          {/* Separated layer graphic */}
          {film.shape === "base" && <rect x="24" y="64" width="68" height="118" rx="4" fill={film.color} />}
          {film.shape === "mid" && <path d="M24 140 Q58 62 92 140 L92 182 H24 Z" fill={film.color} />}
          {film.shape === "accent" && <circle cx="58" cy="116" r="28" fill={film.color} />}
          {film.shape === "high" && <path d="M36 96 H80 M36 116 H80 M44 136 H72" stroke="#1d2822" strokeWidth="8" strokeLinecap="round" opacity="0.18" />}
          {film.shape === "high" && <path d="M36 96 H80 M36 116 H80 M44 136 H72" stroke={film.color} strokeWidth="6" strokeLinecap="round" />}
          <rect x="0" y="258" width="116" height="30" fill={film.color} stroke="#1d2822" strokeOpacity="0.18" />
          <text
            x="58"
            y="277"
            textAnchor="middle"
            fill={film.shape === "high" ? "#1d2822" : "#f7f4ee"}
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {film.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ProductionPackArt({ swatches }: { swatches: Swatch[] }) {
  const ink = swatches[0]?.hex ?? "#1d2822";
  const sage = swatches[1]?.hex ?? "#5a7062";
  const rust = swatches[2]?.hex ?? "#b56f52";
  const cream = swatches[3]?.hex ?? "#e7e0d2";

  return (
    <svg viewBox="0 0 560 400" className="plate-svg" role="img" aria-label="Demo placeholder: organised production artwork handoff sheet">
      <rect width="560" height="400" fill={cream} />
      <rect x="38" y="34" width="484" height="332" fill="#f7f3eb" stroke={ink} strokeOpacity="0.22" />
      {/* Header strip */}
      <rect x="38" y="34" width="484" height="46" fill={ink} />
      <text x="58" y="62" fill="#f3f0e8" fontSize="10" fontWeight="700" letterSpacing="2.4">
        PRODUCTION HANDOFF · TEMPLATE SHEET
      </text>
      <circle cx="496" cy="57" r="6" fill={rust} />
      {/* Left column rows */}
      <g transform="translate(58, 108)" fill={ink}>
        {["ARTWORK FORMAT · CDR / AI / PDF", "TYPE STATUS · CURVES OUTLINED", "COLOUR MODE · SPOT CHANNELS", "SCALE · 1:1 FINAL PRINT SIZE", "SEAM CLEARANCE · CHECKED"].map((label, i) => (
          <g key={label} transform={`translate(0, ${i * 42})`}>
            <rect width="272" height="28" fill={i % 2 === 0 ? "#eee8dc" : "transparent"} />
            <circle cx="14" cy="14" r="4" fill={sage} />
            <text x="28" y="18" fontSize="8.5" fontWeight="700" letterSpacing="1.4" opacity="0.82">
              {label}
            </text>
          </g>
        ))}
      </g>
      {/* Right miniature artwork proof */}
      <g transform="translate(362, 108)">
        <rect width="136" height="196" fill="#ebe4d7" stroke={ink} strokeOpacity="0.2" strokeDasharray="4 4" />
        <rect x="26" y="30" width="84" height="96" fill={sage} opacity="0.85" />
        <circle cx="68" cy="78" r="22" fill={rust} />
        <line x1="26" y1="150" x2="110" y2="150" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
        <line x1="26" y1="164" x2="88" y2="164" stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
      </g>
      <text x="58" y="344" fill={rust} fontSize="8" fontWeight="700" letterSpacing="2">
        PLACEHOLDER SPECIFICATION · REPLACE WITH ANONYMISED SHEET
      </text>
    </svg>
  );
}

function StudioMockupArt({ swatches }: { swatches: Swatch[] }) {
  const dark = swatches[0]?.hex ?? "#1d2822";
  const mid = swatches[1]?.hex ?? "#4b6556";
  const accent = swatches[2]?.hex ?? "#b56f52";
  const paper = swatches[3]?.hex ?? "#eae2d4";

  return (
    <svg viewBox="0 0 440 400" className="plate-svg" role="img" aria-label="Demo placeholder: studio garment mockup slot">
      <rect width="440" height="400" fill={paper} />
      <rect x="64" y="42" width="312" height="316" fill="#f7f3eb" stroke={dark} strokeOpacity="0.16" />
      <path d="M140 100 L182 78 C196 98 210 106 220 106 C230 106 244 98 258 78 L300 100 L348 134 L318 190 L282 174 L282 322 L158 322 L158 174 L122 190 L92 134 Z" fill={mid} />
      <path d="M182 80 C188 112 204 124 220 124 C236 124 252 112 258 80" fill="none" stroke="#f7f3eb" strokeWidth="2.5" />
      <rect x="190" y="160" width="60" height="68" fill={paper} />
      <circle cx="220" cy="188" r="14" fill={accent} />
      <text x="220" y="216" textAnchor="middle" fill={dark} fontSize="7" fontWeight="700" letterSpacing="1.6">MOCKUP</text>
    </svg>
  );
}

function DetailCropArt({ swatches }: { swatches: Swatch[] }) {
  const dark = swatches[0]?.hex ?? "#1d2822";
  const mid = swatches[1]?.hex ?? "#4b6556";
  const accent = swatches[2]?.hex ?? "#b56f52";
  const paper = swatches[3]?.hex ?? "#ece5d8";

  return (
    <svg viewBox="0 0 440 400" className="plate-svg" role="img" aria-label="Demo placeholder: close-up detail crop">
      <rect width="440" height="400" fill={paper} />
      <circle cx="220" cy="200" r="142" fill={mid} opacity="0.2" />
      <g stroke={dark} strokeWidth="2.5" fill="none" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={96 + i * 22} y1={110} x2={132 + i * 18} y2={290} strokeOpacity="0.32" />
        ))}
      </g>
      <circle cx="220" cy="200" r="76" fill={accent} opacity="0.92" />
      <circle cx="220" cy="200" r="76" fill="none" stroke={dark} strokeWidth="1.5" strokeDasharray="5 5" />
      <text x="220" y="204" textAnchor="middle" fill={paper} fontFamily="Georgia, serif" fontSize="18" letterSpacing="2">
        1:1 CROP
      </text>
    </svg>
  );
}

function PaletteSheetArt({ swatches }: { swatches: Swatch[] }) {
  const safeSwatches =
    swatches.length >= 4
      ? swatches.slice(0, 4)
      : [
          { name: "Forest Ink", hex: "#1d2822" },
          { name: "Sage Moss", hex: "#4b6556" },
          { name: "Terracotta", hex: "#b56f52" },
          { name: "Raw Ecru", hex: "#e9e2d4" },
        ];

  return (
    <svg viewBox="0 0 440 400" className="plate-svg" role="img" aria-label="Demo placeholder: colourway swatch palette">
      <rect width="440" height="400" fill="#efeae0" />
      {safeSwatches.map((sw, idx) => (
        <g key={sw.name} transform={`translate(46, ${48 + idx * 80})`}>
          <rect width="128" height="62" fill={sw.hex} stroke="#1d2822" strokeOpacity="0.16" />
          <text x="150" y="28" fill="#1d2822" fontFamily="Georgia, serif" fontSize="18">{sw.name}</text>
          <text x="150" y="48" fill="#667168" fontSize="10" fontWeight="700" letterSpacing="1.8">{sw.hex.toUpperCase()}</text>
        </g>
      ))}
    </svg>
  );
}

export default function DemoPlate({
  kind,
  swatches = [],
  stamp = "DEMO PLATE",
  footnote = "DEMO PLACEHOLDER — REPLACE WITH YOUR ARTWORK",
  imageSrc,
  imageAlt,
  compact = false,
}: DemoPlateProps) {
  if (imageSrc) {
    return (
      <div className={`demo-plate has-image ${compact ? "is-compact" : ""}`}>
        <Image
          src={withBasePath(imageSrc)}
          alt={imageAlt ?? stamp}
          fill
          sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="demo-plate-img"
        />
      </div>
    );
  }

  let graphic = <PlacementChestArt swatches={swatches} />;
  if (kind === "editorial-back") graphic = <EditorialBackArt swatches={swatches} />;
  else if (kind === "emblem-labels") graphic = <EmblemLabelsArt swatches={swatches} />;
  else if (kind === "repeat-botanical") graphic = <RepeatBotanicalArt swatches={swatches} />;
  else if (kind === "colourway-study") graphic = <ColourwayStudyArt swatches={swatches} />;
  else if (kind === "repeat-geometric") graphic = <RepeatGeometricArt swatches={swatches} />;
  else if (kind === "cad-spec-flat") graphic = <CadSpecFlatArt swatches={swatches} />;
  else if (kind === "spot-separation") graphic = <SpotSeparationArt swatches={swatches} />;
  else if (kind === "production-pack") graphic = <ProductionPackArt swatches={swatches} />;
  else if (kind === "studio-mockup") graphic = <StudioMockupArt swatches={swatches} />;
  else if (kind === "detail-crop") graphic = <DetailCropArt swatches={swatches} />;
  else if (kind === "palette-sheet") graphic = <PaletteSheetArt swatches={swatches} />;

  return (
    <div className={`demo-plate ${compact ? "is-compact" : ""}`}>
      <CropMarks />
      <div className="plate-topbar">
        <span className="plate-stamp">{stamp}</span>
        <span className="plate-badge">DEMO</span>
      </div>
      <div className="plate-canvas">{graphic}</div>
      <div className="plate-bottombar">
        <span>{footnote}</span>
      </div>
    </div>
  );
}
