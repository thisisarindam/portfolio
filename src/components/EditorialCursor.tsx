"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Subtle desktop-only cursor cue ("VIEW" / "INSPECT" / "OPEN")
 * over elements carrying a data-cursor attribute.
 * Hidden on touch devices via CSS and disabled when reduced motion is preferred.
 */
export default function EditorialCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const cueEl = target?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(cueEl?.dataset.cursor ?? null);
    };

    const onLeave = () => setLabel(null);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="editorial-cursor"
      style={{ x, y }}
      animate={{
        opacity: label ? 1 : 0,
        scale: label ? 1 : 0.72,
      }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <span>{label ?? ""}</span>
    </motion.div>
  );
}
