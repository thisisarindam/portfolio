"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import type { PortfolioStudy } from "@/data/portfolio";
import DemoPlate from "@/components/artwork/DemoPlate";
import PlateLightbox, { type LightboxPlateItem } from "@/components/PlateLightbox";

interface StudyPlateShowcaseProps {
  study: PortfolioStudy;
}

export default function StudyPlateShowcase({ study }: StudyPlateShowcaseProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxItems: LightboxPlateItem[] = [
    {
      id: `${study.slug}-cover`,
      label: `COVER PLATE · ${study.number}`,
      caption: `${study.title} — ${study.subtitle}`,
      kind: study.coverKind,
      swatches: study.swatches,
      imageSrc: study.coverImageSrc,
      imageAlt: study.coverImageAlt ?? study.title,
      isPlaceholder: study.isPlaceholder,
    },
    ...study.plates.map((plate) => ({
      id: plate.id,
      label: plate.label,
      caption: plate.caption,
      kind: plate.kind,
      swatches: study.swatches,
      imageSrc: plate.imageSrc,
      imageAlt: plate.imageAlt ?? plate.label,
      isPlaceholder: !plate.imageSrc && study.isPlaceholder,
    })),
  ];

  return (
    <>
      {/* Lead cover plate */}
      <section className="section-shell study-cover-plate">
        <button
          type="button"
          className="plate-inspect-trigger"
          onClick={() => setLightboxIdx(0)}
          aria-label={`Inspect cover plate for ${study.title}`}
          data-cursor="INSPECT"
        >
          <DemoPlate
            kind={study.coverKind}
            swatches={study.swatches}
            stamp={`COVER PLATE · ${study.number}`}
            footnote={
              study.isPlaceholder
                ? "DEMO VISUAL — REPLACE WITH YOUR ARTWORK"
                : "ORIGINAL PORTFOLIO ARTWORK"
            }
            imageSrc={study.coverImageSrc}
            imageAlt={study.coverImageAlt ?? study.title}
          />
        </button>

        <div className="study-cover-meta">
          <div className="study-swatch-bar">
            {study.swatches.map((sw) => (
              <div key={sw.name} className="study-swatch-item">
                <span
                  className="swatch-chip"
                  style={{ backgroundColor: sw.hex }}
                  aria-hidden="true"
                />
                <div>
                  <strong>{sw.name}</strong>
                  <small>{sw.hex.toUpperCase()}</small>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="quiet-inspect-btn"
            onClick={() => setLightboxIdx(0)}
          >
            <Expand size={13} strokeWidth={1.8} />
            <span>Open full-screen viewer</span>
          </button>
        </div>
      </section>

      {/* Story-first editorial brief section */}
      <section className="section-shell study-brief">
        <div className="study-brief-heading">
          <p className="eyebrow">PROJECT DOCUMENTATION</p>
          <h2>
            Design thinking &amp;
            <br />
            <em>production notes.</em>
          </h2>
          <p className="study-brief-hint">
            Click any plate below to open the exhibition viewer and step through
            all sheets with your keyboard arrows.
          </p>
        </div>

        <dl className="study-spec-grid">
          <div>
            <dt>Design objective</dt>
            <dd>{study.objective}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{study.category}</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>{study.contribution}</dd>
          </div>
          <div>
            <dt>Design development</dt>
            <dd>{study.development}</dd>
          </div>
          <div>
            <dt>Software used</dt>
            <dd className="software-list">
              {study.software.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Final application / production considerations</dt>
            <dd>{study.production}</dd>
          </div>
        </dl>
      </section>

      {/* Magazine-rhythm multi-plate gallery */}
      <section className="study-plates-band">
        <div className="section-shell">
          <div className="plates-heading">
            <p className="eyebrow">PRESENTATION PLATES</p>
            <h2>
              Artwork, mockups &amp;
              <br />
              <em>development sheets.</em>
            </h2>
          </div>

          <div className="plates-editorial-flow">
            {study.plates.map((plate, idx) => (
              <figure
                key={plate.id}
                className={`plate-slot ${plate.aspect === "wide" ? "is-wide" : "is-pair"} ${
                  idx === 2 ? "is-offset-pair" : ""
                }`}
              >
                <button
                  type="button"
                  className="plate-inspect-trigger"
                  onClick={() => setLightboxIdx(idx + 1)}
                  aria-label={`Inspect ${plate.label}`}
                  data-cursor="INSPECT"
                >
                  <DemoPlate
                    kind={plate.kind}
                    swatches={study.swatches}
                    stamp={plate.label}
                    footnote={
                      plate.imageSrc
                        ? "ORIGINAL ARTWORK"
                        : "DEMO SLOT — DROP IMAGE IN PUBLIC/ARTWORK/"
                    }
                    imageSrc={plate.imageSrc}
                    imageAlt={plate.imageAlt ?? plate.label}
                  />
                </button>
                <figcaption>
                  <strong>{plate.label}</strong>
                  <span>{plate.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <PlateLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
