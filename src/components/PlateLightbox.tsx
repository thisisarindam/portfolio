"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { DemoPlateKind } from "@/data/portfolio";
import DemoPlate from "@/components/artwork/DemoPlate";

export interface LightboxPlateItem {
  id: string;
  label: string;
  caption: string;
  kind: DemoPlateKind;
  swatches: { name: string; hex: string }[];
  imageSrc?: string;
  imageAlt?: string;
  footnote?: string;
  isPlaceholder?: boolean;
}

interface PlateLightboxProps {
  items: LightboxPlateItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function PlateLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: PlateLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % items.length);
      else if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Inspecting ${current.label}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-dialog"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-topbar">
              <div className="lightbox-meta">
                <span className="lightbox-count">
                  0{activeIndex + 1} / 0{items.length}
                </span>
                <span className="lightbox-title">{current.label}</span>
              </div>

              <button
                type="button"
                className="lightbox-close"
                onClick={onClose}
                aria-label="Close plate viewer"
              >
                <span>Close</span>
                <X size={16} strokeWidth={1.7} />
              </button>
            </div>

            <div className="lightbox-stage">
              <DemoPlate
                kind={current.kind}
                swatches={current.swatches}
                stamp={current.label}
                footnote={
                  current.footnote ??
                  (current.isPlaceholder === false
                    ? "ORIGINAL ARTWORK"
                    : "DEMO PLACEHOLDER — REPLACE WITH YOUR ARTWORK")
                }
                imageSrc={current.imageSrc}
                imageAlt={current.imageAlt ?? current.label}
              />
            </div>

            <div className="lightbox-bottombar">
              <div className="lightbox-caption">
                <p>{current.caption}</p>
                <div className="mini-swatches" aria-label="Plate colours">
                  {current.swatches.map((sw) => (
                    <span
                      key={sw.name}
                      title={`${sw.name} (${sw.hex})`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>

              {items.length > 1 && (
                <div className="lightbox-nav">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous plate"
                  >
                    <ArrowLeft size={14} strokeWidth={1.8} />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next plate"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
