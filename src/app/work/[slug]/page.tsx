import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StudyPlateShowcase from "@/components/StudyPlateShowcase";
import { getStudyBySlug, portfolioStudies } from "@/data/portfolio";
import { notFound } from "next/navigation";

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

        {/* Magazine masthead hero */}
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

        {/* Interactive cover plate, story brief & varied plate rhythm with lightbox */}
        <StudyPlateShowcase study={study} />

        {/* Previous / Next study navigation */}
        <nav
          className="section-shell study-pagination"
          aria-label="Previous and next portfolio study"
        >
          <Link href={`/work/${prevStudy.slug}`} className="pagination-link" data-cursor="PREV">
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
            data-cursor="NEXT"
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
