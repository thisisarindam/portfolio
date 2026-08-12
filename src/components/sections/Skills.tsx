"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LucideIcon } from "lucide-react";
import { Shirt, Palette, Bot, Code2 } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

interface SkillCard {
  title: string;
  subtitle: string;
  items: string[];
  icon: LucideIcon;
  size: string;
  feature?: string;
}

const cards: SkillCard[] = [
  {
    title: "Garment & Apparel Design",
    subtitle: "From flat sketch to factory floor",
    items: ["Tech Packs", "CAD Mockups", "Menswear Graphics", "Spot Color Separation"],
    icon: Shirt,
    size: "md:col-span-2 md:row-span-2",
    feature: "The foundation. Every garment I design ships with a full tech pack — construction specs, BOM, and production-ready separated artwork.",
  },
  {
    title: "Adobe Creative Suite",
    subtitle: "The daily toolkit",
    items: ["Illustrator", "Photoshop", "CorelDRAW"],
    icon: Palette,
    size: "",
  },
  {
    title: "AI & Automation",
    subtitle: "Scripts that think",
    items: ["Python", "Web Scraping", "Prompt Engineering"],
    icon: Bot,
    size: "",
  },
  {
    title: "Web Development",
    subtitle: "Full-stack with a designer's eye",
    items: ["HTML5", "CSS3", "JavaScript", "Tailwind"],
    icon: Code2,
    size: "md:col-span-2",
    feature: "End-to-end: responsive UI, animation systems, and the backend glue that makes it live.",
  },
];

const accentByIndex = [
  { glow: "#6d5efd" },
  { glow: "#4f7cff" },
  { glow: "#a855f7" },
  { glow: "#6d5efd" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".skill-card");

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 10%",
          scrub: false,
          toggleActions: "play none none reverse",
        },
      })
        .fromTo(
          "h2[data-skill-heading]",
          { opacity: 0, y: 40, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
        )
        .fromTo(
          cards,
          { opacity: 0, rotateY: 14, rotateX: -10, scale: 0.86, y: 60, transformPerspective: 1200 },
          {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "back.out(1.5)",
          },
          "-=0.5"
        );

      // spotlight hover on cards handled via CSS .spotlight for perf
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative px-6 py-28 md:px-16 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[70vw] -translate-x-1/2 rounded-full blur-[140px] opacity-20"
        style={{ background: "radial-gradient(circle, rgba(109,94,253,0.5), transparent 60%)" }} />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.3em] text-white/40">Capabilities</p>
        <h2 data-skill-heading className="text-[clamp(2rem,5.5vw,4.2rem)] font-bold tracking-tight text-gradient">
          A toolkit built to flex.
        </h2>
        <p data-skill-heading className="mt-4 max-w-xl text-base font-extralight text-white/50 md:text-lg">
          Four disciplines, one obsessive standard of craft and precision.
        </p>

        {/* bento grid */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 [perspective:1400px]"
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            const accent = accentByIndex[i % accentByIndex.length];
            return (
              <Magnetic key={card.title} strength={0.08} className={`skill-card ${card.size}`}>
                <div
                  className="spotlight glass group relative h-full overflow-hidden rounded-[24px] p-7 transition-colors duration-500"
                  onMouseMove={(e) => {
                    const el = e.currentTarget;
                    const rect = el.getBoundingClientRect();
                    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
                  }}
                  style={{ minHeight: "220px" }}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-20 blur-2xl"
                    style={{ background: accent.glow }}
                  />
                  <div className="relative z-[2] flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-110"
                        style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
                      >
                        <Icon className="h-6 w-6" style={{ color: accent.glow }} />
                      </div>
                      <span className="text-[11px] font-semibold tracking-widest text-white/20">
                        0{i + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight md:text-2xl">{card.title}</h3>
                      <p className="mt-1 text-[13px] font-extralight text-white/45">{card.subtitle}</p>
                    </div>

                    {card.feature && (
                      <p className="text-sm font-light leading-relaxed text-white/55">{card.feature}</p>
                    )}

                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {card.items.map((it) => (
                        <span
                          key={it}
                          className="rounded-full border px-3 py-1 text-[12px] font-medium text-white/60 transition-colors duration-300 group-hover:text-white"
                          style={{ borderColor: "rgba(255,255,255,0.12)" }}
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Magnetic>
            );
          })}
        </div>
      </div>
    </section>
  );
}
