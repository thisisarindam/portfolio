"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { siteProfile } from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";

export default function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="glass-section contact-glass-section">
      <div className="section-shell">
        <div className="glass-surface contact-glass-card">
          <div className="contact-left">
            <p className="eyebrow">07 / CONTACT</p>
            <h2>
              Have a role or a{" "}
              <span className="heading-muted">collection in mind?</span>
            </h2>
            <p className="contact-location">
              Based in {siteProfile.location}. Open to apparel graphic design
              roles, menswear studios and textile / print design teams.
            </p>
          </div>

          <div className="contact-right">
            <div className="contact-email-box">
              <a className="contact-email-link" href={`mailto:${siteProfile.email}`}>
                {siteProfile.email}
              </a>
              <button
                type="button"
                className="btn-glass btn-sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="contact-btn-row">
              <a
                className="btn-primary"
                href={withBasePath(siteProfile.resumePath)}
                download="Arindam-Maity-Resume-Placeholder.pdf"
              >
                <Download size={15} strokeWidth={1.8} />
                <span>{siteProfile.resumeLabel}</span>
              </a>
            </div>

            {siteProfile.isResumePlaceholder && (
              <p className="resume-note">
                Temporary resume PDF placeholder — ready to be replaced with
                your final approved CV.
              </p>
            )}

            <div className="social-pill-row">
              <a href={siteProfile.linkedin} target="_blank" rel="noreferrer" className="btn-glass btn-sm">
                <span>LinkedIn</span>
                <ArrowUpRight size={13} strokeWidth={1.8} />
              </a>
              <a href={siteProfile.github} target="_blank" rel="noreferrer" className="btn-glass btn-sm">
                <span>GitHub</span>
                <ArrowUpRight size={13} strokeWidth={1.8} />
              </a>
              <a
                href={`mailto:${siteProfile.email}?subject=Resume%20%26%20Portfolio%20Request`}
                className="btn-glass btn-sm"
              >
                <span>Request CV</span>
                <ArrowUpRight size={13} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteProfile.name}</span>
          <span>Apparel Graphics · Textile Prints · Design Development</span>
          <Link href="/#top">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
