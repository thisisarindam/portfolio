"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "@/components/ui/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    index: "01",
    title: "Garment & Apparel Design",
    tag: "Apparel · Technical Design",
    description:
      "Commercial Menswear graphics, tech packs, and full CAD mockups — flat sketches to spot-color separated production artwork shipped to factory.",
    image:
      "https://images.pexels.com/photos/8532611/pexels-photo-8532611.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    tags: ["Tech Packs", "CAD Mockups", "Flat Sketches", "Separations"],
  },
  {
    index: "02",
    title: "AI Retail Analytics",
    tag: "Python · Automation",
    description:
      "Python web scrapers and data pipelines that turn competitor and retail data into clear, actionable pricing and inventory intelligence.",
    image:
      "https://images.pexels.com/photos/5223887/pexels-photo-5223887.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    tags: ["Python", "Web Scraping", "Data Pipelines", "Retail Intel"],
  },
  {
    index: "03",
    title: "Digital Vector Assets",
    tag: "Graphic · Micro-stock",
    description:
      "Screen-printing stencils, dimensional typography, and micro-stock graphics — the reusable visual language behind modern streetwear.",
    image:
      "https://images.pexels.com/photos/6480785/pexels-photo-6480785.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    tags: ["Screen Printing", "Vector Type", "Micro-stock Glyphs"],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current!;
    const track = trackRef.current!;

    const getScrollAmount = () => track.scrollWidth - window.innerWidth;
    const update = () => {
      const tween = gsap.to(track, { x: -getScrollAmount(), ease: "none" });
      return tween;
    };

    const tween = update();

    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${getScrollAmount()}`,
      pin: true,
      scrub: 1,
      animation: tween,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = Math.min(
          Math.max(Math.floor(self.progress * projects.length), 0),
          projects.length - 1
        );
        // highlight active card via data attribute
        track.querySelectorAll("[data-card-index]").forEach((el) => {
          const idx = Number((el as HTMLElement).dataset.cardIndex);
          el.setAttribute("data-active", String(idx === progress));
        });
        const bar = document.getElementById("projects-progress");
        if (bar) {
          bar.style.transform = `scaleX(${self.progress})`;
        }
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative flex h-screen flex-col justify-center overflow-hidden">
      {/* header */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 flex items-end justify-between px-6 pt-24 md:px-16">
        <div>
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.3em] text-white/40">Selected Work</p>
          <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-bold tracking-tight text-gradient">
            Featured Projects
          </h2>
        </div>
        <p className="hidden text-sm font-extralight text-white/40 md:block">Scroll to explore →</p>
      </div>

      {/* horizontal track */}
      <div className="flex h-full items-center">
        <div ref={trackRef} className="flex will-change-transform gap-6 pl-6 pt-10 md:pl-16">
          {projects.map((p, i) => (
            <div key={p.index} data-card-index={i} data-active={String(i === 0)} className="h-full">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>

      {/* progress bar */}
      <div className="absolute bottom-8 left-6 right-6 z-10 md:left-16 md:right-16">
        <div className="h-px w-full bg-white/10">
          <div className="h-full w-full origin-left bg-white/40" id="projects-progress" />
        </div>
      </div>
    </section>
  );
}
