import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StudyPlateShowcase from "@/components/StudyPlateShowcase";
import { getStudyBySlug, portfolioStudies } from "@/data/portfolio";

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
    <div id="top" className="page-shell">
      <SiteHeader />

      <main id="main-content" className="study-detail-page">
        <div className="section-shell study-breadcrumb">
          <Link href={`/#${study.discipline}`} className="btn-glass btn-sm">
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>Back to {study.discipline.replace("-", " ")}</span>
          </Link>
          <span className="pill-label">
            STUDY {study.number} OF 0{portfolioStudies.length}
          </span>
        </div>

        <section className="section-shell study-hero">
          <span className="pill-label">
            {study.number} · {study.categoryLabel}
          </span>
          <h1>{study.title}</h1>
          <p className="study-subtitle">{study.subtitle}</p>

          {study.isPlaceholder && (
            <div className="glass-note-bar study-banner" role="note">
              <span className="note-pill">DEMO PLACEHOLDER</span>
              <p>
                This page demonstrates the layout for a real apparel design case
                study. Replace placeholder visuals and copy anytime inside{" "}
                <code>src/data/portfolio.ts</code>.
              </p>
            </div>
          )}
        </section>

        <StudyPlateShowcase study={study} />

        <nav
          className="section-shell study-pagination"
          aria-label="Previous and next portfolio study"
        >
          <Link href={`/work/${prevStudy.slug}`} className="glass-surface pagination-glass">
            <span className="pagination-label">
              <ArrowLeft size={13} strokeWidth={1.8} /> PREVIOUS STUDY
            </span>
            <strong>
              {prevStudy.number} · {prevStudy.title}
            </strong>
          </Link>

          <Link
            href={`/work/${nextStudy.slug}`}
            className="glass-surface pagination-glass is-next"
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
