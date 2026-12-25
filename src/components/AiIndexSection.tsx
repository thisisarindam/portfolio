"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { aiPrototypes } from "@/data/portfolio";

export default function AiIndexSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="ai-technology" className="ai-dark-band">
      <div className="section-shell">
        <div className="ai-dark-header">
          <div>
            <p className="eyebrow ai-dark-eyebrow">
              05 / AI &amp; TECHNOLOGY — SUPPORTING CAPABILITY
            </p>
            <h2>
              Practical tools built
              <br />
              around <em>studio workflows.</em>
            </h2>
          </div>

          <div className="ai-dark-copy">
            <p>
              Alongside my core work as an apparel graphic designer, I use AI
              coding assistants to prototype focused tools for product research,
              visual audits and workflow tracking. My role is understanding the
              real apparel bottleneck, shaping requirements, testing outputs and
              iterating for usefulness.
            </p>
            <p className="ai-dark-clarifier">
              Honest positioning: These are AI-assisted prototypes — not
              enterprise software independently engineered by a developer.
            </p>
          </div>
        </div>

        <div className="ai-index-list">
          {aiPrototypes.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.title}
                className={`ai-index-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="ai-index-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`ai-panel-${item.number}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="ai-index-num">{item.number}</span>
                  <div className="ai-index-heading">
                    <h3>{item.title}</h3>
                    <span className="ai-index-tag">{item.tag}</span>
                  </div>
                  <span className="ai-index-status">{item.status}</span>
                  <span className="ai-index-icon" aria-hidden="true">
                    {isOpen ? <Minus size={16} strokeWidth={1.6} /> : <Plus size={16} strokeWidth={1.6} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`ai-panel-${item.number}`}
                      className="ai-index-panel"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="ai-index-panel-inner">
                        <div>
                          <span className="ai-detail-label">OVERVIEW</span>
                          <p>{item.summary}</p>
                        </div>
                        <div>
                          <span className="ai-detail-label">MY CONTRIBUTION</span>
                          <p>{item.myRole}</p>
                          <small className="ai-detail-note">{item.note}</small>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
