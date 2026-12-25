import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DemoPlate from "@/components/artwork/DemoPlate";
import {
  getStudyBySlug,
  portfolioStudies,
} from "@/data/portfolio";

interface StudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: StudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) {
    return { title: "Study not found" };
  }
  return {
    title: `${study.title} (${study.isPlaceholder ? "Demo Layout" : "Study"})`,
    description: study.summary,
  };
}

export default async function StudyDetailPage({ params }: StudyPageProps) {
  const { slug } = await params;
  const study = getStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIdx = portfolioStudies.findIndex((s) => s.slug === study.slug);
  const prevStudy =
    portfolioStudies[
      (currentIdx - 1 + portfolioStudies.length) % portfolioStudies.length
    ];
  const nextStudy = portfolioStudies[(currentIdx + 1) % portfolioStudies.length];

  return (
    <div id="top">
      <SiteHeader />

      <main id="main-content" className="study-detail-page">
        {/* Top breadcrumb */}
        <div className="section-shell study-breadcrumb">
          <Link href={`/#${study.discipline}`}>
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>Back to {study.discipline.replace("-", " ")}</span>
          </Link>
          <span className="breadcrumb-index">
            STUDY {study.number} OF 0{portfolioStudies.length}
          </span>
        </div>

        {/* Hero header */}
        <section className="section-shell study-hero">
          <p className="eyebrow">
            {study.number} / {study.categoryLabel}
          </p>
          <h1>{study.title}</h1>
          <p className="study-subtitle">{study.subtitle}</p>

          {study.isPlaceholder && (
            <div className="study-demo-banner" role="note">
              <span>DEMO PLACEHOLDER</span>
              <p>
                This page demonstrates the presentation structure for a real
                apparel design case study. All visuals and brief text below are
                placeholders ready to be swapped with your approved artwork in{" "}
                <code>src/data/portfolio.ts</code>.
              </p>
            </div>
          )}
        </section>

        {/* Lead full-width visual plate */}
        <section className="section-shell study-cover-plate">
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
        </section>

        {/* Editorial brief specification grid */}
        <section className="section-shell study-brief">
          <div className="study-brief-heading">
            <p className="eyebrow">PROJECT DOCUMENTATION</p>
            <h2>
              Design thinking &amp;
              <br />
              <em>production notes.</em>
            </h2>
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

        {/* Multi-plate artwork gallery */}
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

            <div className="plates-grid">
              {study.plates.map((plate) => (
                <figure
                  key={plate.id}
                  className={`plate-slot ${plate.aspect === "wide" ? "is-wide" : ""}`}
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
                  <figcaption>
                    <strong>{plate.label}</strong>
                    <span>{plate.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Previous / Next study navigation */}
        <nav
          className="section-shell study-pagination"
          aria-label="Previous and next portfolio study"
        >
          <Link href={`/work/${prevStudy.slug}`} className="pagination-link">
            <span className="pagination-label">
              <ArrowLeft size={13} strokeWidth={1.8} /> PREVIOUS STUDY
            </span>
            <strong>
              {prevStudy.number} · {prevStudy.title}
            </strong>
          </Link>

          <Link
            href={`/work/${nextStudy.slug}`}
            className="pagination-link is-next"
          >
            <span className="pagination-label">
              NEXT STUDY <ArrowRight size={13} strokeWidth={1.8} />
            </span>
            <strong>
              {nextStudy.number} · {nextStudy.title}
            </strong>
          </Link>
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
