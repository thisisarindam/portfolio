"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import type { DisciplineSection, PortfolioStudy } from "@/data/portfolio";
import DemoPlate from "@/components/artwork/DemoPlate";
import MotionReveal from "@/components/MotionReveal";

interface WorkGalleryProps {
  section: DisciplineSection;
  studies: PortfolioStudy[];
  surface?: "paper" | "warm";
  layoutVariant?: "featured" | "grid" | "technical";
}

export default function WorkGallery({
  section,
  studies,
  surface = "paper",
  layoutVariant = "grid",
}: WorkGalleryProps) {
  const [viewMode, setViewMode] = useState<"gallery" | "index">("gallery");

  return (
    <section
      id={section.id}
      className={`work-band ${surface === "warm" ? "work-band-warm" : ""}`}
    >
      <div className="section-shell">
        <div className="section-heading">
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
            <div className="view-toggle" role="group" aria-label={`Display mode for ${section.headingLead}`}>
              <button
                type="button"
                className={viewMode === "gallery" ? "is-active" : ""}
                aria-pressed={viewMode === "gallery"}
                onClick={() => setViewMode("gallery")}
              >
                <LayoutGrid size={13} strokeWidth={1.8} />
                <span>Gallery</span>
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

        {viewMode === "gallery" ? (
          <div className={`study-grid variant-${layoutVariant}`}>
            {studies.map((study, idx) => (
              <MotionReveal
                key={study.slug}
                delay={idx * 0.06}
                className={layoutVariant === "featured" && idx === 0 ? "study-card-featured" : ""}
              >
                <article className="project-card">
                  <Link href={`/work/${study.slug}`} className="project-card-link">
                    <div className="project-plate-frame">
                      <DemoPlate
                        kind={study.coverKind}
                        swatches={study.swatches}
                        stamp={`STUDY ${study.number} · ${study.isPlaceholder ? "PLACEHOLDER" : "PORTFOLIO"}`}
                        footnote={
                          study.isPlaceholder
                            ? "DEMO VISUAL — REPLACE WITH YOUR ARTWORK"
                            : "ORIGINAL WORK"
                        }
                        imageSrc={study.coverImageSrc}
                        imageAlt={study.coverImageAlt ?? study.title}
                      />
                    </div>

                    <div className="project-info">
                      <div className="project-meta-row">
                        <p className="project-category">
                          {study.number} / {study.categoryLabel}
                        </p>
                        <span className="project-open-cue">
                          View study <ArrowUpRight size={13} strokeWidth={1.8} />
                        </span>
                      </div>

                      <h3>{study.title}</h3>
                      <p className="project-summary">{study.summary}</p>

                      <div className="project-footer-line">
                        <div className="mini-swatches" aria-label="Study colour palette">
                          {study.swatches.map((sw) => (
                            <span
                              key={sw.name}
                              title={sw.name}
                              style={{ backgroundColor: sw.hex }}
                            />
                          ))}
                        </div>
                        <span className="project-tags">{study.tags.join(" · ")}</span>
                      </div>
                    </div>
                  </Link>
                </article>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <div className="study-index-list">
            {studies.map((study) => (
              <Link key={study.slug} href={`/work/${study.slug}`} className="study-index-row">
                <span className="index-num">{study.number}</span>
                <div className="index-main">
                  <h3>{study.title}</h3>
                  <p>{study.subtitle}</p>
                </div>
                <span className="index-category">{study.categoryLabel}</span>
                <div className="index-status">
                  {study.isPlaceholder ? "DEMO" : "LIVE"}
                </div>
                <span className="index-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.6} />
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="portfolio-note">
          <span>DEMO NOTE</span>
          <p>{section.note}</p>
        </div>
      </div>
    </section>
  );
}
