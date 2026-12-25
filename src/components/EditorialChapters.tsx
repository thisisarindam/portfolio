"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Expand, LayoutGrid, List } from "lucide-react";
import type { DisciplineSection, PortfolioStudy } from "@/data/portfolio";
import DemoPlate from "@/components/artwork/DemoPlate";
import MotionReveal from "@/components/MotionReveal";
import PlateLightbox, { type LightboxPlateItem } from "@/components/PlateLightbox";

interface ChapterProps {
  section: DisciplineSection;
  studies: PortfolioStudy[];
}

function toLightboxItems(studies: PortfolioStudy[]): LightboxPlateItem[] {
  return studies.map((s) => ({
    id: s.slug,
    label: `STUDY ${s.number} · ${s.categoryLabel}`,
    caption: `${s.title} — ${s.summary}`,
    kind: s.coverKind,
    swatches: s.swatches,
    imageSrc: s.coverImageSrc,
    imageAlt: s.coverImageAlt ?? s.title,
    isPlaceholder: s.isPlaceholder,
  }));
}

/* ── 01. APPAREL GRAPHICS: Asymmetrical Magazine Lookbook Spreads ─────────── */

export function ApparelSpreadChapter({ section, studies }: ChapterProps) {
  const [viewMode, setViewMode] = useState<"editorial" | "index">("editorial");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const lead = studies[0];
  const companions = studies.slice(1);
  const lightboxItems = toLightboxItems(studies);

  return (
    <section id={section.id} className="chapter-band">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}
              <br />
              <em>{section.headingEm}</em>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
            <div className="view-toggle" role="group" aria-label="Apparel display mode">
              <button
                type="button"
                className={viewMode === "editorial" ? "is-active" : ""}
                aria-pressed={viewMode === "editorial"}
                onClick={() => setViewMode("editorial")}
              >
                <LayoutGrid size={13} strokeWidth={1.8} />
                <span>Editorial</span>
              </button>
              <button
                type="button"
                className={viewMode === "index" ? "is-active" : ""}
                aria-pressed={viewMode === "index"}
                onClick={() => setViewMode("index")}
              >
                <List size={13} strokeWidth={1.8} />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "editorial" ? (
            <motion.div
              key="editorial"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lookbook-spread"
            >
              {/* Commanding horizontal feature plate */}
              {lead && (
                <MotionReveal className="lookbook-feature">
                  <div className="lookbook-feature-plate">
                    <button
                      type="button"
                      className="plate-inspect-trigger"
                      onClick={() => setLightboxIdx(0)}
                      aria-label={`Inspect ${lead.title} full screen`}
                      data-cursor="INSPECT"
                    >
                      <DemoPlate
                        kind={lead.coverKind}
                        swatches={lead.swatches}
                        stamp={`STUDY ${lead.number} · LEAD PLACEHOLDER`}
                        footnote="DEMO VISUAL — REPLACE WITH YOUR ARTWORK"
                        imageSrc={lead.coverImageSrc}
                        imageAlt={lead.coverImageAlt ?? lead.title}
                      />
                    </button>
                  </div>

                  <div className="lookbook-feature-meta">
                    <p className="project-category">
                      {lead.number} / {lead.categoryLabel}
                    </p>
                    <h3>
                      <Link href={`/work/${lead.slug}`}>{lead.title}</Link>
                    </h3>
                    <p className="lookbook-copy">{lead.summary}</p>

                    <div className="lookbook-swatch-row">
                      {lead.swatches.map((sw) => (
                        <span
                          key={sw.name}
                          className="named-swatch"
                          title={sw.hex}
                        >
                          <i style={{ backgroundColor: sw.hex }} aria-hidden="true" />
                          <span>{sw.name}</span>
                        </span>
                      ))}
                    </div>

                    <div className="lookbook-actions">
                      <Link href={`/work/${lead.slug}`} className="button button-dark">
                        <span>Open study brief</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </Link>
                      <button
                        type="button"
                        className="quiet-inspect-btn"
                        onClick={() => setLightboxIdx(0)}
                      >
                        <Expand size={13} strokeWidth={1.8} />
                        <span>Inspect plate</span>
                      </button>
                    </div>
                  </div>
                </MotionReveal>
              )}

              {/* Staggered asymmetric companion pair */}
              <div className="lookbook-pair">
                {companions.map((study, idx) => (
                  <MotionReveal
                    key={study.slug}
                    delay={idx * 0.08}
                    className={`lookbook-pair-item ${idx === 1 ? "is-offset" : ""}`}
                  >
                    <article>
                      <button
                        type="button"
                        className="plate-inspect-trigger"
                        onClick={() => setLightboxIdx(idx + 1)}
                        aria-label={`Inspect ${study.title} full screen`}
                        data-cursor="INSPECT"
                      >
                        <DemoPlate
                          kind={study.coverKind}
                          swatches={study.swatches}
                          stamp={`STUDY ${study.number} · PLACEHOLDER`}
                          footnote="DEMO VISUAL — REPLACE WITH YOUR ARTWORK"
                          imageSrc={study.coverImageSrc}
                          imageAlt={study.coverImageAlt ?? study.title}
                        />
                      </button>

                      <div className="lookbook-item-info">
                        <div className="project-meta-row">
                          <span className="project-category">
                            {study.number} / {study.categoryLabel}
                          </span>
                          <Link
                            href={`/work/${study.slug}`}
                            className="project-open-cue"
                            data-cursor="OPEN"
                          >
                            Read brief <ArrowUpRight size={13} strokeWidth={1.8} />
                          </Link>
                        </div>
                        <h3>
                          <Link href={`/work/${study.slug}`}>{study.title}</Link>
                        </h3>
                        <p>{study.summary}</p>
                        <div className="lookbook-item-foot">
                          <div className="mini-swatches" aria-label="Study colours">
                            {study.swatches.map((sw) => (
                              <span key={sw.name} title={sw.name} style={{ backgroundColor: sw.hex }} />
                            ))}
                          </div>
                          <span className="project-tags">{study.tags.join(" · ")}</span>
                        </div>
                      </div>
                    </article>
                  </MotionReveal>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="index"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="study-index-list"
            >
              {studies.map((study) => (
                <Link key={study.slug} href={`/work/${study.slug}`} className="study-index-row">
                  <span className="index-num">{study.number}</span>
                  <div className="index-main">
                    <h3>{study.title}</h3>
                    <p>{study.subtitle}</p>
                  </div>
                  <span className="index-category">{study.categoryLabel}</span>
                  <div className="index-status">{study.isPlaceholder ? "DEMO" : "LIVE"}</div>
                  <span className="index-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </span>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="portfolio-note">
          <span>DEMO NOTE</span>
          <p>{section.note}</p>
        </div>
      </div>

      <PlateLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}

/* ── 02. TEXTILE & PRINT: Curated Interactive Fabric Swatch Board ─────────── */

const paletteStories = [
  {
    id: "original",
    label: "Studio Earth",
    swatches: null,
  },
  {
    id: "indigo-clay",
    label: "Slate & Clay",
    swatches: [
      { name: "Indigo Slate", hex: "#2a3b45" },
      { name: "Muted Clay", hex: "#b47359" },
      { name: "Soft Chalk", hex: "#ece8e0" },
      { name: "Deep Charcoal", hex: "#1f272b" },
    ],
  },
  {
    id: "olive-ochre",
    label: "Olive & Ochre",
    swatches: [
      { name: "Moss Olive", hex: "#4a593f" },
      { name: "Warm Ochre", hex: "#b78b4e" },
      { name: "Raw Linen", hex: "#ebe4d6" },
      { name: "Bark Ink", hex: "#2b2f26" },
    ],
  },
];

export function TextileSwatchChapter({ section, studies }: ChapterProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paletteId, setPaletteId] = useState("original");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeStudy = studies[activeIdx] ?? studies[0];
  const selectedStory = paletteStories.find((p) => p.id === paletteId) ?? paletteStories[0];
  const liveSwatches = selectedStory.swatches ?? activeStudy.swatches;

  const lightboxItems = studies.map((s) => ({
    id: s.slug,
    label: `STUDY ${s.number} · ${s.categoryLabel}`,
    caption: `${s.title} (${selectedStory.label} preview) — ${s.summary}`,
    kind: s.coverKind,
    swatches: selectedStory.swatches ?? s.swatches,
    imageSrc: s.coverImageSrc,
    imageAlt: s.coverImageAlt ?? s.title,
    isPlaceholder: s.isPlaceholder,
  }));

  return (
    <section id={section.id} className="chapter-band chapter-band-warm">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}
              <br />
              <em>{section.headingEm}</em>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
          </div>
        </div>

        {/* Interactive curated fabric board */}
        <div className="swatch-board">
          <div className="swatch-board-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStudy.slug}-${paletteId}`}
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="plate-inspect-trigger"
                  onClick={() => setLightboxIdx(activeIdx)}
                  aria-label={`Inspect ${activeStudy.title} swatch board`}
                  data-cursor="INSPECT"
                >
                  <DemoPlate
                    kind={activeStudy.coverKind}
                    swatches={liveSwatches}
                    stamp={`SWATCH BOARD · ${activeStudy.number} · ${selectedStory.label.toUpperCase()}`}
                    footnote="INTERACTIVE DEMO COLOURWAY — REPLACE WITH YOUR ARTWORK"
                    imageSrc={activeStudy.coverImageSrc}
                    imageAlt={activeStudy.coverImageAlt ?? activeStudy.title}
                  />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="swatch-board-sidebar">
            {/* Print selector tabs */}
            <div className="swatch-picker-group">
              <span className="sidebar-label">SELECT SURFACE STUDY</span>
              <div className="swatch-study-tabs" role="tablist" aria-label="Textile studies">
                {studies.map((study, idx) => (
                  <button
                    key={study.slug}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={idx === activeIdx ? "is-active" : ""}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="tab-num">{study.number}</span>
                    <span className="tab-title">{study.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live colourway strike-off preview */}
            <div className="swatch-picker-group">
              <span className="sidebar-label">PREVIEW COLOURWAY DIRECTION</span>
              <div className="palette-pills" role="group" aria-label="Demo colourway options">
                {paletteStories.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    className={paletteId === story.id ? "is-active" : ""}
                    aria-pressed={paletteId === story.id}
                    onClick={() => setPaletteId(story.id)}
                  >
                    {story.label}
                  </button>
                ))}
              </div>
              <div className="live-swatch-chips">
                {liveSwatches.map((sw) => (
                  <div key={sw.name} className="live-swatch-chip">
                    <span style={{ backgroundColor: sw.hex }} aria-hidden="true" />
                    <small>{sw.name}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="swatch-board-summary">
              <p>{activeStudy.summary}</p>
              <div className="lookbook-actions">
                <Link href={`/work/${activeStudy.slug}`} className="button button-dark">
                  <span>Open print study</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </Link>
                <button
                  type="button"
                  className="quiet-inspect-btn"
                  onClick={() => setLightboxIdx(activeIdx)}
                >
                  <Expand size={13} strokeWidth={1.8} />
                  <span>Full view</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet 3-study bottom strip for direct navigation */}
        <div className="swatch-index-strip">
          {studies.map((study, idx) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className={`swatch-strip-item ${idx === activeIdx ? "is-current" : ""}`}
            >
              <span>{study.number}</span>
              <div>
                <strong>{study.title}</strong>
                <small>{study.tags.join(" · ")}</small>
              </div>
              <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="portfolio-note">
          <span>DEMO NOTE</span>
          <p>{section.note}</p>
        </div>
      </div>

      <PlateLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}

/* ── 03. DESIGN DEVELOPMENT: Technical Studio Dossier Ledger ──────────────── */

export function DevelopmentDossierChapter({ section, studies }: ChapterProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeStudy = studies[activeIdx] ?? studies[0];
  const lightboxItems = toLightboxItems(studies);

  return (
    <section id={section.id} className="chapter-band">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}
              <br />
              <em>{section.headingEm}</em>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
          </div>
        </div>

        {/* Editorial studio binder: interactive ledger + live drafting sheet */}
        <div className="dossier-layout">
          <div className="dossier-ledger" role="list" aria-label="Design development sheets">
            {studies.map((study, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={study.slug}
                  role="listitem"
                  className={`dossier-row ${isSelected ? "is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="dossier-row-btn"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isSelected}
                  >
                    <span className="dossier-num">{study.number}</span>
                    <div className="dossier-row-copy">
                      <span className="project-category">{study.categoryLabel}</span>
                      <h3>{study.title}</h3>
                      <p>{study.summary}</p>
                      <span className="dossier-tags">{study.tags.join(" · ")}</span>
                    </div>
                  </button>
                  <Link
                    href={`/work/${study.slug}`}
                    className="dossier-open-link"
                    aria-label={`Open ${study.title} details`}
                    data-cursor="OPEN"
                  >
                    <span>Open sheet</span>
                    <ArrowUpRight size={14} strokeWidth={1.8} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="dossier-preview">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.slug}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="plate-inspect-trigger"
                  onClick={() => setLightboxIdx(activeIdx)}
                  aria-label={`Inspect ${activeStudy.title} full screen`}
                  data-cursor="INSPECT"
                >
                  <DemoPlate
                    kind={activeStudy.coverKind}
                    swatches={activeStudy.swatches}
                    stamp={`TECHNICAL SHEET · ${activeStudy.number}`}
                    footnote="DEMO TEMPLATE — REPLACE WITH ANONYMISED SHEET"
                    imageSrc={activeStudy.coverImageSrc}
                    imageAlt={activeStudy.coverImageAlt ?? activeStudy.title}
                  />
                </button>

                <div className="dossier-preview-meta">
                  <div>
                    <small>ACTIVE SHEET · {activeStudy.number}</small>
                    <strong>{activeStudy.title}</strong>
                  </div>
                  <Link href={`/work/${activeStudy.slug}`} className="text-link">
                    <span>Full documentation</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="portfolio-note">
          <span>DEMO NOTE</span>
          <p>{section.note}</p>
        </div>
      </div>

      <PlateLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
