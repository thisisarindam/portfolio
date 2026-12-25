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
    <footer id="contact" className="contact-section">
      <div className="section-shell contact-inner">
        <div>
          <p className="eyebrow">07 / CONTACT</p>
          <h2>
            Have a role or
            <br />a collection in <em>mind?</em>
          </h2>
          <p className="contact-location">
            Based in {siteProfile.location}. Open to apparel graphic design roles,
            menswear studios and textile/print design teams.
          </p>
        </div>

        <div className="contact-details">
          <p>
            No form that disappears into a void — reach me directly by email,
            connect on LinkedIn, or download the resume placeholder below.
          </p>

          <div className="contact-email-row">
            <a className="contact-email" href={`mailto:${siteProfile.email}`}>
              {siteProfile.email} <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="copy-email-btn"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>

          <div className="contact-actions">
            <a
              className="button button-dark"
              href={withBasePath(siteProfile.resumePath)}
              download="Arindam-Maity-Resume-Placeholder.pdf"
            >
              <Download size={15} strokeWidth={1.8} />
              <span>{siteProfile.resumeLabel}</span>
            </a>
          </div>

          {siteProfile.isResumePlaceholder && (
            <p className="resume-note">
              Temporary resume PDF placeholder — ready to be replaced with your
              final approved CV.
            </p>
          )}

          <div className="social-links">
            <a href={siteProfile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={13} strokeWidth={1.8} />
            </a>
            <a href={siteProfile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={13} strokeWidth={1.8} />
            </a>
            <a href={`mailto:${siteProfile.email}?subject=Resume%20%26%20Portfolio%20Request`}>
              Request latest CV <ArrowUpRight size={13} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      <div className="section-shell footer-bottom">
        <span>© {new Date().getFullYear()} {siteProfile.name.toUpperCase()}</span>
        <span>APPAREL GRAPHICS · TEXTILE PRINTS · DESIGN DEVELOPMENT</span>
        <Link href="/#top">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}
