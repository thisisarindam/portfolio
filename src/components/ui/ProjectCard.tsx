"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  index: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  tags: string[];
}

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 220, damping: 18 });
  const scaleX = useTransform(mx, [-0.5, 0.5], [1.08, 1.25]);
  const scaleY = useTransform(my, [-0.5, 0.5], [1.1, 1.05]);

  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
    setSpot({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-full w-[78vw] shrink-0 overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0c] md:w-[46vw] lg:w-[40vw] will-change-transform"
    >
      {/* spotlight tracking cursor */}
      <div
        className="pointer-events-none absolute inset-0 z-30 rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(500px circle at ${spot.x}% ${spot.y}%, rgba(109,94,253,0.28), transparent 55%)`,
        }}
      />

      {/* image container with track ring for spotlight */}
      <div className="relative h-[60%] max-h-[340px] overflow-hidden">
        <motion.div
          className="relative h-full w-full will-change-transform"
          style={{ scaleX: hovered ? 1.12 : 1.02, scaleY: hovered ? 1.12 : 1.02 }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="slow-zoom h-full w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 90vw, 40vw"
              className="object-cover opacity-80 transition-opacity duration-700 group-hover:opacity-60"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PCEtLTogQXJ0aWFuIENoYXJzIC0tPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxYTFhMWMiLz48L3N2Zz4="
            />
          </div>
          {/* dim overlay */}
          <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${hovered ? "opacity-60" : "opacity-0"}`} />
        </motion.div>
        <span className="absolute left-5 top-5 z-20 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold tracking-widest text-white/70 backdrop-blur-md">
          {project.index}
        </span>
      </div>

      {/* content */}
      <div className="relative z-20 flex flex-col gap-3 p-6 pb-7" style={{ transform: "translateZ(40px)" }}>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#6d5efd]">
            {project.tag}
          </span>
          <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
        </div>
        <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{project.title}</h3>
        <p className="text-sm font-light leading-relaxed text-white/50">{project.description}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-white/50">
              {t}
            </span>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
