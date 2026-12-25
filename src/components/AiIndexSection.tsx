"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { aiPrototypes } from "@/data/portfolio";

export default function AiIndexSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="ai-technology" className="obsidian-glass-section">
      <div className="obsidian-ambient" aria-hidden="true" />
      <div className="section-shell obsidian-inner">
        <div className="obsidian-header">
          <div>
            <p className="eyebrow dark-eyebrow">
              05 / AI &amp; TECHNOLOGY — SUPPORTING CAPABILITY
            </p>
            <h2>
              Practical tools built{" "}
              <span className="dark-heading-muted">around studio work.</span>
            </h2>
          </div>

          <div className="obsidian-copy">
            <p>
              Alongside my primary work in apparel graphic design, I use AI
              coding assistants to prototype focused tools for product research,
              visual audits and workflow tracking. My role starts with framing
              the real apparel problem, testing outputs and refining usability.
            </p>
            <p className="obsidian-clarifier">
              Honest positioning: These are AI-assisted workflow prototypes —
              not enterprise software independently engineered by a developer.
            </p>
          </div>
        </div>

        <div className="dark-glass-stack">
          {aiPrototypes.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.title}
                className={`dark-glass-card ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="dark-glass-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`ai-panel-${item.number}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="dark-glass-num">{item.number}</span>
                  <div className="dark-glass-title">
                    <h3>{item.title}</h3>
                    <span>{item.tag}</span>
                  </div>
                  <span className="dark-status-pill">{item.status}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.7}
                    className={`dark-chevron ${isOpen ? "is-rotated" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`ai-panel-${item.number}`}
                      className="dark-glass-panel"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="dark-glass-panel-inner">
                        <div>
                          <span className="dark-detail-label">OVERVIEW</span>
                          <p>{item.summary}</p>
                          {item.githubUrl && (
                            <a
                              href={item.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="dark-repo-link"
                            >
                              <span>View on GitHub</span>
                              <ArrowUpRight size={13} strokeWidth={1.8} />
                            </a>
                          )}
                        </div>
                        <div>
                          <span className="dark-detail-label">MY CONTRIBUTION</span>
                          <p>{item.myRole}</p>
                          <small>{item.note}</small>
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
