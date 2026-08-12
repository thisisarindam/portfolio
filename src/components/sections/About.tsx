"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const stats = [
  { value: "3+", label: "Years in apparel design" },
  { value: "120+", label: "Garments built" },
  { value: "40+", label: "Automation pipelines" },
  { value: "∞", label: "Curiosity" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const line3 = useRef<HTMLSpanElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const textEl = textRef.current!;
      const bgEl = bgRef.current!;
      const statsEl = statsRef.current!;

      const lines = [line1.current!, line2.current!, line3.current!];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=220%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        lines,
        { yPercent: 110, opacity: 0, rotate: 3 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
        }
      )
        .fromTo(
          textEl.querySelector(".lead"),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          bgEl,
          { scale: 1, opacity: 0.5 },
          { scale: 1.18, opacity: 1, duration: 2 },
          "-=1.2"
        )
        .fromTo(
          statsEl.children,
          { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.8, ease: "back.out(1.4)" },
          "-=1.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
      {/* dynamic background shifts with scroll */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[80vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] opacity-60"
          style={{ background: "radial-gradient(circle, rgba(109,94,253,0.35), transparent 60%)" }} />
      </div>

      <div ref={textRef} className="relative z-10 flex h-full flex-col items-start justify-center px-6 md:px-16 lg:px-28">
        <p className="lead mb-6 text-[13px] font-medium uppercase tracking-[0.3em] text-white/40">
          About
        </p>

        <div className="max-w-5xl">
          <h2 className="text-[clamp(1.8rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-tight">
            <div className="overflow-hidden">
              <span ref={line1} className="block text-gradient will-change-transform">
                Mid-level designer &amp; engineer,
              </span>
            </div>
            <div className="overflow-hidden">
              <span ref={line2} className="block text-gradient will-change-transform">
                obsessed with the craft
              </span>
            </div>
            <div className="overflow-hidden">
              <span ref={line3} className="block text-white/40 will-change-transform">
                from flat sketch to shipped product.
              </span>
            </div>
          </h2>

          <p className="lead mt-8 max-w-2xl text-base font-extralight leading-relaxed text-white/55 md:text-lg">
            Three years building garments and apparel graphics — tech packs, CAD
            mockups, and spot-color separated artwork for commercial Menswear.
            Then I fell down the rabbit hole: Python web scraping, retail
            analytics, and now full-stack web development. Same rigor, drawn on
            the same grid lines, shipped at blink speed.
          </p>
        </div>

        <div ref={statsRef} className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/10 pl-5">
              <p className="text-4xl font-extrabold text-gradient md:text-5xl">{s.value}</p>
              <p className="mt-2 text-[13px] font-light text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
