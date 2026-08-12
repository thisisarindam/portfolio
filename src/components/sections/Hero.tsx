"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import Magnetic from "@/components/ui/Magnetic";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Animated background aura */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora absolute -left-1/4 top-0 h-[70vh] w-[70vw] rounded-full opacity-40 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(109,94,253,0.5), transparent 65%)" }} />
        <div className="aurora absolute -right-1/4 bottom-0 h-[60vh] w-[60vw] rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(120,130,255,0.45), transparent 65%)", animationDelay: "-8s" }} />
        <div className="aurora absolute left-1/3 top-1/2 h-[50vh] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.12), transparent 60%)", animationDelay: "-16s" }} />
      </div>

      {/* film grain overlay */}
      <div className="film-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.04]" />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.32, 0.72, 0, 1], delay: 0.2 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[13px] font-medium tracking-wide text-white/70"
      >
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#6d5efd]" />
        Available for select freelance work
      </motion.p>

      <h1 className="mx-auto max-w-6xl text-[clamp(2.2rem,8vw,6.5rem)] font-extrabold leading-[1.02] tracking-tight">
        <div className="text-gradient flex flex-col gap-1">
          <AnimatedText text="Garment & Apparel Design." />
          <AnimatedText text="AI Automation." delay={0.4} />
          <AnimatedText text="Web Development." delay={0.6} />
        </div>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1], delay: 1.1 }}
        className="mx-auto mt-8 max-w-2xl text-[15px] font-extralight leading-relaxed text-white/50 md:text-lg"
      >
        Bridging the gap between commercial apparel design, Python-driven retail
        analytics, and digital asset creation.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.32, 0.72, 0, 1], delay: 1.4 }}
        className="mt-12"
      >
        <Magnetic>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-[400ms] accent-glow"
            style={{ background: "rgba(109,94,253,0.85)" }}
          >
            View Projects
            <ArrowDown
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-[-2px]"
            />
          </a>
        </Magnetic>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5"
        >
          <motion.span
            animate={{ y: [0, 4, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-white/80"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
