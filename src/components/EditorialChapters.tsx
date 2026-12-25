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

/* ── 01. APPAREL GRAPHICS: Frosted Glass Showcase ─────────────────────────── */

export function ApparelSpreadChapter({ section, studies }: ChapterProps) {
  const [viewMode, setViewMode] = useState<"showcase" | "index">("showcase");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const lead = studies[0];
  const companions = studies.slice(1);
  const lightboxItems = toLightboxItems(studies);

  return (
    <section id={section.id} className="glass-section">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}{" "}
              <span className="heading-muted">{section.headingEm}</span>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
            <div className="segmented-control" role="group" aria-label="Apparel display mode">
              <button
                type="button"
                className={viewMode === "showcase" ? "is-active" : ""}
                aria-pressed={viewMode === "showcase"}
                onClick={() => setViewMode("showcase")}
              >
                {viewMode === "showcase" && (
                  <motion.span
                    layoutId="apparelSegPill"
                    className="segmented-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <LayoutGrid size={13} strokeWidth={1.8} />
                <span>Showcase</span>
              </button>
              <button
                type="button"
                className={viewMode === "index" ? "is-active" : ""}
                aria-pressed={viewMode === "index"}
                onClick={() => setViewMode("index")}
              >
                {viewMode === "index" && (
                  <motion.span
                    layoutId="apparelSegPill"
                    className="segmented-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <List size={13} strokeWidth={1.8} />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "showcase" ? (
            <motion.div
              key="showcase"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="apparel-glass-layout"
            >
              {/* Sweeping Hero Glass Panel */}
              {lead && (
                <MotionReveal className="glass-surface glass-feature-card">
                  <div className="glass-feature-media">
                    <button
                      type="button"
                      className="plate-inspect-trigger"
                      onClick={() => setLightboxIdx(0)}
                      aria-label={`Inspect ${lead.title} full screen`}
                    >
                      <DemoPlate
                        kind={lead.coverKind}
                        swatches={lead.swatches}
                        stamp={`STUDY ${lead.number} · PLACEHOLDER`}
                        footnote="DEMO VISUAL — REPLACE WITH YOUR ARTWORK"
                        imageSrc={lead.coverImageSrc}
                        imageAlt={lead.coverImageAlt ?? lead.title}
                      />
                    </button>
                  </div>

                  <div className="glass-feature-info">
                    <span className="pill-label">{lead.categoryLabel}</span>
                    <h3>
                      <Link href={`/work/${lead.slug}`}>{lead.title}</Link>
                    </h3>
                    <p className="feature-summary">{lead.summary}</p>

                    <div className="swatch-row">
                      {lead.swatches.map((sw) => (
                        <span key={sw.name} className="named-swatch" title={sw.hex}>
                          <i style={{ backgroundColor: sw.hex }} aria-hidden="true" />
                          <span>{sw.name}</span>
                        </span>
                      ))}
                    </div>

                    <div className="card-actions">
                      <Link href={`/work/${lead.slug}`} className="btn-primary btn-sm">
                        <span>View study</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </Link>
                      <button
                        type="button"
                        className="btn-glass btn-sm"
                        onClick={() => setLightboxIdx(0)}
                      >
                        <Expand size={13} strokeWidth={1.8} />
                        <span>Inspect</span>
                      </button>
                    </div>
                  </div>
                </MotionReveal>
              )}

              {/* Clean Paired Glass Showcases */}
              <div className="glass-pair-grid">
                {companions.map((study, idx) => (
                  <MotionReveal key={study.slug} delay={idx * 0.06}>
                    <article className="glass-surface glass-study-card">
                      <button
                        type="button"
                        className="plate-inspect-trigger"
                        onClick={() => setLightboxIdx(idx + 1)}
                        aria-label={`Inspect ${study.title} full screen`}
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

                      <div className="glass-card-body">
                        <div className="card-meta-top">
                          <span className="pill-label">{study.categoryLabel}</span>
                          <button
                            type="button"
                            className="icon-circle-btn"
                            onClick={() => setLightboxIdx(idx + 1)}
                            aria-label={`Zoom ${study.title}`}
                          >
                            <Expand size={14} strokeWidth={1.8} />
                          </button>
                        </div>

                        <h3>
                          <Link href={`/work/${study.slug}`}>{study.title}</Link>
                        </h3>
                        <p>{study.summary}</p>

                        <div className="card-meta-bottom">
                          <div className="mini-swatches" aria-label="Study colours">
                            {study.swatches.map((sw) => (
                              <span key={sw.name} title={sw.name} style={{ backgroundColor: sw.hex }} />
                            ))}
                          </div>
                          <Link href={`/work/${study.slug}`} className="card-open-link">
                            <span>Open study</span>
                            <ArrowUpRight size={13} strokeWidth={1.8} />
                          </Link>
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
              className="glass-surface glass-list-panel"
            >
              {studies.map((study) => (
                <Link key={study.slug} href={`/work/${study.slug}`} className="glass-list-row">
                  <span className="list-num">{study.number}</span>
                  <div className="list-main">
                    <h3>{study.title}</h3>
                    <p>{study.subtitle}</p>
                  </div>
                  <span className="list-cat">{study.categoryLabel}</span>
                  <span className="demo-tag">{study.isPlaceholder ? "DEMO" : "LIVE"}</span>
                  <ArrowUpRight size={16} strokeWidth={1.7} className="list-arrow" aria-hidden="true" />
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="glass-note-bar">
          <span className="note-pill">DEMO NOTE</span>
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

/* ── 02. TEXTILE & PRINT: Interactive Glass Swatch Studio ─────────────────── */

const paletteStories = [
  { id: "original", label: "Studio Earth", swatches: null },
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
    <section id={section.id} className="glass-section">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}{" "}
              <span className="heading-muted">{section.headingEm}</span>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
          </div>
        </div>

        <div className="glass-surface glass-swatch-studio">
          <div className="swatch-studio-media">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStudy.slug}-${paletteId}`}
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="plate-inspect-trigger"
                  onClick={() => setLightboxIdx(activeIdx)}
                  aria-label={`Inspect ${activeStudy.title} swatch board`}
                >
                  <DemoPlate
                    kind={activeStudy.coverKind}
                    swatches={liveSwatches}
                    stamp={`SWATCH · ${activeStudy.number} · ${selectedStory.label.toUpperCase()}`}
                    footnote="INTERACTIVE DEMO COLOURWAY — REPLACE WITH YOUR ARTWORK"
                    imageSrc={activeStudy.coverImageSrc}
                    imageAlt={activeStudy.coverImageAlt ?? activeStudy.title}
                  />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="swatch-studio-controls">
            <div>
              <span className="control-eyebrow">SURFACE STUDY</span>
              <div className="glass-tab-list" role="tablist" aria-label="Textile studies">
                {studies.map((study, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={study.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`glass-tab-item ${selected ? "is-active" : ""}`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <span className="tab-num">{study.number}</span>
                      <span className="tab-title">{study.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="control-eyebrow">COLOURWAY PREVIEW</span>
              <div className="glass-pill-group" role="group" aria-label="Demo colourway options">
                {paletteStories.map((story) => {
                  const active = paletteId === story.id;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      className={active ? "is-active" : ""}
                      aria-pressed={active}
                      onClick={() => setPaletteId(story.id)}
                    >
                      {story.label}
                    </button>
                  );
                })}
              </div>

              <div className="swatch-chip-grid">
                {liveSwatches.map((sw) => (
                  <div key={sw.name} className="glass-swatch-chip">
                    <span style={{ backgroundColor: sw.hex }} aria-hidden="true" />
                    <div>
                      <strong>{sw.name}</strong>
                      <small>{sw.hex.toUpperCase()}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="swatch-studio-footer">
              <p>{activeStudy.summary}</p>
              <div className="card-actions">
                <Link href={`/work/${activeStudy.slug}`} className="btn-primary btn-sm">
                  <span>Open print study</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </Link>
                <button
                  type="button"
                  className="btn-glass btn-sm"
                  onClick={() => setLightboxIdx(activeIdx)}
                >
                  <Expand size={13} strokeWidth={1.8} />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-note-bar">
          <span className="note-pill">DEMO NOTE</span>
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

/* ── 03. DESIGN DEVELOPMENT: Glass Technical Dossier ──────────────────────── */

export function DevelopmentDossierChapter({ section, studies }: ChapterProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeStudy = studies[activeIdx] ?? studies[0];
  const lightboxItems = toLightboxItems(studies);

  return (
    <section id={section.id} className="glass-section">
      <div className="section-shell">
        <div className="chapter-head">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>
              {section.headingLead}{" "}
              <span className="heading-muted">{section.headingEm}</span>
            </h2>
          </div>

          <div className="section-heading-right">
            <p className="section-intro">{section.intro}</p>
          </div>
        </div>

        <div className="dossier-glass-grid">
          <div className="dossier-glass-list" role="list" aria-label="Design development sheets">
            {studies.map((study, idx) => {
              const selected = idx === activeIdx;
              return (
                <div
                  key={study.slug}
                  role="listitem"
                  className={`glass-surface dossier-glass-item ${selected ? "is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="dossier-select-btn"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={selected}
                  >
                    <span className="dossier-badge">{study.number}</span>
                    <div className="dossier-item-text">
                      <span className="pill-label">{study.categoryLabel}</span>
                      <h3>{study.title}</h3>
                      <p>{study.summary}</p>
                    </div>
                  </button>
                  <Link href={`/work/${study.slug}`} className="card-open-link dossier-link">
                    <span>Open full sheet</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="glass-surface dossier-viewer-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.slug}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="plate-inspect-trigger"
                  onClick={() => setLightboxIdx(activeIdx)}
                  aria-label={`Inspect ${activeStudy.title} full screen`}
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

                <div className="dossier-viewer-meta">
                  <div>
                    <small>ACTIVE SHEET · {activeStudy.number}</small>
                    <strong>{activeStudy.title}</strong>
                  </div>
                  <Link href={`/work/${activeStudy.slug}`} className="btn-glass btn-sm">
                    <span>Documentation</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="glass-note-bar">
          <span className="note-pill">DEMO NOTE</span>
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
